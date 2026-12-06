@php($nonce = \Illuminate\Support\Facades\Vite::cspNonce())
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="refresh" content="30">
<title>{{ $status === 'ok' ? 'Up' : 'Down' }} · DevSecOps Vault</title>
<style nonce="{{ $nonce }}">
    body { font-family: system-ui, sans-serif; background: #f5f6f8; color: #1f2328; display: grid; place-items: center; min-height: 100vh; margin: 0; }
    main { background: #fff; border-radius: 12px; padding: 2rem 2.5rem; box-shadow: 0 1px 3px rgba(0,0,0,.1); min-width: 18rem; }
    h1 { margin: 0 0 1.25rem; font-size: 1.4rem; }
    dl { display: grid; grid-template-columns: auto auto; gap: .6rem 2rem; margin: 0; }
    dt { color: #57606a; }
    dd { margin: 0; font-weight: 600; text-align: right; }
    .ok { color: #1a7f37; } .fail { color: #cf222e; }
    p { color: #57606a; font-size: .85rem; margin: 1.25rem 0 0; }
</style>
</head>
<body>
<main>
    <h1 class="{{ $status }}">{{ $status === 'ok' ? '● All systems up' : '● Problem detected' }}</h1>
    <dl>
        <dt>Application</dt><dd class="{{ $app }}">{{ $app === 'ok' ? 'Up' : 'Down' }}</dd>
        <dt>Database</dt><dd class="{{ $db }}">{{ $db === 'ok' ? 'Up' : 'Down' }}</dd>
        <dt>Database response</dt><dd>{{ $db_ms }} ms</dd>
    </dl>
    <p>Checked {{ now()->utc()->format('Y-m-d H:i:s') }} UTC · refreshes every 30 s</p>
</main>
</body>
</html>
