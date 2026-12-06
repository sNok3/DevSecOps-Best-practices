<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\PasswordChangeRequest;
use App\Support\SecurityLog;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Inertia\Inertia;

class PasswordController extends Controller
{
    public function edit()
    {
        return Inertia::render('Account/Password');
    }

    public function update(PasswordChangeRequest $request)
    {
        $user = $request->user();
        $user->forceFill([
            'password' => $request->validated('password'),
            'remember_token' => Str::random(60),
        ])->save();

        // Every other session of this user ends now (an attacker logged in elsewhere is thrown out),
        // and this one gets a new id.
        $revoked = DB::table(config('session.table'))
            ->where('user_id', $user->id)
            ->where('id', '!=', $request->session()->getId())
            ->delete();
        $request->session()->regenerate(true);

        SecurityLog::event('auth.password.changed', SecurityLog::AUTH, [
            'target_user_id' => $user->id,
            'other_sessions_revoked' => $revoked,
        ], 'notice');

        return redirect()->route('notes.index')->with('status', 'Password changed. Other sessions were logged out.');
    }
}
