<?php

namespace Tests\Feature;

use App\Models\Note;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

/** Password change: re-authentication, session revocation and audit events. */
class PasswordChangeTest extends TestCase
{
    use RefreshDatabase;

    private const NEW = 'a brand new long passphrase';

    public function test_password_change_requires_the_current_password(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)->from('/account/password')->put('/account/password', [
            'current_password' => 'wrong-password', 'password' => self::NEW, 'password_confirmation' => self::NEW,
        ])->assertSessionHasErrors('current_password');

        $this->assertTrue(Hash::check('password', $user->fresh()->password));
        $event = $this->eventsNamed('auth.password.change_failed')[0];
        $this->assertSame($user->id, $event['context']['user_id']);
        $this->assertSame('failure', $event['context']['outcome']);
        $this->assertStringNotContainsString('wrong-password', json_encode($this->securityEvents()));
    }

    public function test_password_change_succeeds_logs_and_revokes_other_sessions(): void
    {
        $user = User::factory()->create();
        DB::table('sessions')->insert(['id' => 'other-device', 'user_id' => $user->id, 'payload' => '', 'last_activity' => time()]);

        $this->actingAs($user)->put('/account/password', [
            'current_password' => 'password', 'password' => self::NEW, 'password_confirmation' => self::NEW,
        ])->assertRedirect('/notes');

        $this->assertTrue(Hash::check(self::NEW, $user->fresh()->password));
        $this->assertSame(0, DB::table('sessions')->where('id', 'other-device')->count());
        $event = $this->eventsNamed('auth.password.changed')[0];
        $this->assertSame($user->id, $event['context']['user_id']);
        $this->assertSame(1, $event['context']['data']['other_sessions_revoked']);
        $this->assertStringNotContainsString(self::NEW, json_encode($this->securityEvents()));
    }

    public function test_new_password_must_differ_and_be_long(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)->put('/account/password', [
            'current_password' => 'password', 'password' => 'short', 'password_confirmation' => 'short',
        ])->assertSessionHasErrors('password');

        $this->assertTrue(Hash::check('password', $user->fresh()->password));
    }

    public function test_guest_cannot_change_a_password(): void
    {
        $this->put('/account/password', ['current_password' => 'x', 'password' => self::NEW, 'password_confirmation' => self::NEW])
            ->assertRedirect('/login');
    }

    public function test_reading_a_note_is_logged(): void
    {
        $user = User::factory()->create();
        $note = Note::forceCreate(['user_id' => $user->id, 'title' => 't', 'body' => 'secret body']);

        $this->actingAs($user)->get("/notes/{$note->id}")->assertOk();

        $event = $this->eventsNamed('data.note.viewed')[0];
        $this->assertSame($note->id, $event['context']['data']['note_id']);
        $this->assertSame($user->id, $event['context']['user_id']);
        $this->assertNotEmpty($event['context']['ip']);
    }
}
