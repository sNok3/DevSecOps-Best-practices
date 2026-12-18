<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Support\SecurityLog;
use Illuminate\Http\Request;
use Inertia\Inertia;

/** Read-only view of the security log for admins (monitoring), one day at a time. The files stay the source of truth. */
class SecurityLogController extends Controller
{
    private const MAX_LINES = 200;

    public function index(Request $request)
    {
        // Strict Y-m-d only: the date becomes part of a file path, so nothing else may reach it.
        $date = $request->validate(['date' => ['nullable', 'date_format:Y-m-d']])['date'] ?? now()->format('Y-m-d');

        SecurityLog::event('admin.security_log.viewed', SecurityLog::ADMIN, ['date' => $date]);

        $path = storage_path('logs/security-'.$date.'.log');
        $lines = is_readable($path) ? array_slice(file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES), -self::MAX_LINES) : [];
        $events = array_reverse(array_values(array_filter(array_map(
            fn (string $line) => json_decode($line, true),
            $lines,
        ), 'is_array')));

        $dates = array_map(fn (string $file) => substr(basename($file), 9, 10), glob(storage_path('logs/security-*.log')) ?: []);
        rsort($dates);

        return Inertia::render('Admin/SecurityLog', ['events' => $events, 'date' => $date, 'dates' => $dates]);
    }
}
