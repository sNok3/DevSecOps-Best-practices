<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Throwable;

/** GET /up: app + database status. JSON for monitoring tools, a status page for browsers. Never shows error details. */
class HealthController extends Controller
{
    public function __invoke(Request $request)
    {
        $start = hrtime(true);
        try {
            DB::select('select 1');
            $db = 'ok';
        } catch (Throwable $e) {
            // Details only in the app log; the response stays generic.
            Log::error('health.db_unreachable', ['error' => $e->getMessage()]);
            $db = 'fail';
        }
        $ok = $db === 'ok';

        $data = ['status' => $ok ? 'ok' : 'fail', 'app' => 'ok', 'db' => $db, 'db_ms' => round((hrtime(true) - $start) / 1e6, 1)];
        $headers = ['Cache-Control' => 'no-store'];

        // curl and monitors send */* and get JSON; a browser asks for text/html first.
        return $request->prefers(['application/json', 'text/html']) === 'text/html'
            ? response()->view('health', $data, $ok ? 200 : 503, $headers)
            : response()->json($data, $ok ? 200 : 503, $headers);
    }
}
