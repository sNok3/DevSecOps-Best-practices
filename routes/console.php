<?php

use App\Models\User;
use App\Support\ConfigValidator;
use App\Support\SecurityLog;
use Illuminate\Support\Facades\Artisan;

Artisan::command('vault:key', function () {
    // Printed, never written: you put it in .env or your secret store yourself.
    $this->line('VAULT_FILE_KEY=base64:'.base64_encode(random_bytes(32)));
})->purpose('Generate a new 256-bit key for file encryption');

Artisan::command('vault:check-config', function () {
    $problems = ConfigValidator::problems(ConfigValidator::fromApp());
    foreach ($problems as $problem) {
        $this->error($problem);
    }
    if ($problems === []) {
        $this->info('Configuration OK.');
    }

    return $problems === [] ? 0 : 1;
})->purpose('Validate security-relevant configuration (exit 1 when insecure)');

Artisan::command('user:role {email} {role}', function (string $email, string $role) {
    // Server-only on purpose: the web app has no role editor (MC-03, MC-10). Who ran it is in auditd (key exec).
    if (! in_array($role, [User::ROLE_USER, User::ROLE_ADMIN], true)) {
        $this->error('Role must be "user" or "admin".');

        return 1;
    }
    $user = User::where('email', mb_strtolower($email))->first();
    if (! $user) {
        $this->error('No user with that e-mail.');

        return 1;
    }
    if ($user->role === $role) {
        $this->info("{$user->email} is already {$role}.");

        return 0;
    }
    if ($user->isAdmin() && User::where('role', User::ROLE_ADMIN)->where('is_active', true)->whereKeyNot($user->id)->doesntExist()) {
        SecurityLog::event('admin.user.role_change_refused', SecurityLog::ADMIN, ['outcome' => 'failure', 'target_user_id' => $user->id, 'reason' => 'last_active_admin', 'via' => 'cli'], 'warning');
        $this->error('Refused: this is the last active admin.');

        return 1;
    }

    $from = $user->role;
    $user->role = $role;
    $user->save();
    // Promotion to admin is the change an attacker wants, so it is a warning; a demotion is a notice.
    SecurityLog::event('admin.user.role_changed', SecurityLog::ADMIN, ['target_user_id' => $user->id, 'from' => $from, 'to' => $role, 'via' => 'cli'], $role === User::ROLE_ADMIN ? 'warning' : 'notice');
    $this->info("{$user->email}: {$from} -> {$role}");

    return 0;
})->purpose('Change a user\'s role (user|admin); logged as admin.user.role_changed');
