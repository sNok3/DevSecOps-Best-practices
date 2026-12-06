<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia;
use Tests\TestCase;

class LandingTest extends TestCase
{
    use RefreshDatabase;

    public function test_guest_sees_the_landing_page(): void
    {
        $this->get('/')->assertOk()->assertInertia(fn (AssertableInertia $page) => $page->component('Landing'));
    }

    public function test_signed_in_user_is_sent_to_notes(): void
    {
        $this->actingAs(User::factory()->create())->get('/')->assertRedirect('/notes');
    }
}
