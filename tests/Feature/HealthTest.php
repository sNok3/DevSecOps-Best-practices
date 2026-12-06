<?php

namespace Tests\Feature;

use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class HealthTest extends TestCase
{
    public function test_up_reports_app_and_database_ok(): void
    {
        $this->get('/up', ['Accept' => '*/*'])
            ->assertOk()
            ->assertJson(['status' => 'ok', 'app' => 'ok', 'db' => 'ok'])
            ->assertHeader('Cache-Control', 'no-store, private')
            ->assertCookieMissing(config('session.cookie'));
    }

    public function test_up_returns_503_without_details_when_the_database_is_down(): void
    {
        config(['database.connections.sqlite.database' => '/nonexistent/dir/db.sqlite']);
        DB::purge('sqlite');

        $response = $this->get('/up', ['Accept' => '*/*'])->assertStatus(503)->assertJson(['status' => 'fail', 'app' => 'ok', 'db' => 'fail']);

        $this->assertStringNotContainsString('nonexistent', $response->getContent());
    }

    public function test_browsers_get_a_status_page(): void
    {
        $this->get('/up', ['Accept' => 'text/html,application/xhtml+xml,*/*;q=0.8'])
            ->assertOk()
            ->assertHeader('Content-Type', 'text/html; charset=utf-8')
            ->assertSee('All systems up')
            ->assertSee('Database');
    }
}
