<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UserRoleCommandTest extends TestCase
{
    use RefreshDatabase;

    public function test_promotion_changes_the_role_and_is_logged_as_warning(): void
    {
        $user = User::factory()->create(['email' => 'alice@example.org']);

        $this->artisan('user:role', ['email' => 'Alice@Example.org', 'role' => 'admin'])->assertExitCode(0);

        $this->assertTrue($user->fresh()->isAdmin());
        $event = $this->eventsNamed('admin.user.role_changed')[0];
        $this->assertSame('WARNING', $event['level_name']);
        $this->assertSame(['target_user_id' => $user->id, 'from' => 'user', 'to' => 'admin', 'via' => 'cli'], $event['context']['data']);
    }

    public function test_invalid_role_and_unknown_user_are_rejected(): void
    {
        $user = User::factory()->create();

        $this->artisan('user:role', ['email' => $user->email, 'role' => 'root'])->assertExitCode(1);
        $this->artisan('user:role', ['email' => 'nobody@example.org', 'role' => 'admin'])->assertExitCode(1);

        $this->assertFalse($user->fresh()->isAdmin());
        $this->assertSame([], $this->eventsNamed('admin.user.role_changed'));
    }

    public function test_last_active_admin_cannot_be_demoted(): void
    {
        $admin = User::factory()->create();
        $admin->forceFill(['role' => User::ROLE_ADMIN])->save();

        $this->artisan('user:role', ['email' => $admin->email, 'role' => 'user'])->assertExitCode(1);

        $this->assertTrue($admin->fresh()->isAdmin());
        $this->assertCount(1, $this->eventsNamed('admin.user.role_change_refused'));
    }

    public function test_demotion_works_when_another_admin_remains(): void
    {
        [$a, $b] = User::factory()->count(2)->create()->each(fn (User $u) => $u->forceFill(['role' => User::ROLE_ADMIN])->save());

        $this->artisan('user:role', ['email' => $a->email, 'role' => 'user'])->assertExitCode(0);

        $this->assertFalse($a->fresh()->isAdmin());
        $this->assertSame('NOTICE', $this->eventsNamed('admin.user.role_changed')[0]['level_name']);
    }
}
