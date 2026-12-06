<?php

namespace App\Http\Requests;

use App\Support\SecurityLog;
use Illuminate\Contracts\Validation\Validator;
use Illuminate\Validation\Rules\Password;

class PasswordChangeRequest extends SecureFormRequest
{
    public function rules(): array
    {
        return [
            // Re-authentication: a hijacked session alone cannot take over the account.
            'current_password' => ['required', 'string', 'max:128', 'current_password:web'],
            'password' => ['required', 'string', 'confirmed', 'different:current_password', Password::min(12)->max(128)->uncompromised()],
        ];
    }

    protected function failedValidation(Validator $validator): void
    {
        // A wrong current password is an explicit event (guessing with a stolen session), on top of input.rejected.
        if (isset($validator->failed()['current_password'])) {
            SecurityLog::event('auth.password.change_failed', SecurityLog::AUTH, [
                'outcome' => 'failure',
                'reason' => 'wrong_current_password',
            ], 'warning');
        }

        parent::failedValidation($validator);
    }
}
