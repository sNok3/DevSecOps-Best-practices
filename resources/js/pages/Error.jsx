import { Link } from '@inertiajs/react';

const messages = {
    403: 'You are not allowed to do this.',
    404: 'This page does not exist.',
    429: 'Too many requests. Please wait a moment.',
    500: 'Something went wrong on our side.',
    503: 'The vault is down for maintenance.',
};

export default function Error({ status, requestId }) {
    return (
        <main className="grid min-h-screen place-items-center px-4">
            <div className="text-center">
                <p className="text-sm font-semibold text-brand-600 dark:text-brand-400">Error</p>
                <h1 className="mt-2 text-5xl! font-bold">{status}</h1>
                <p className="mt-4 text-lg">{messages[status] ?? 'Error'}</p>
                {/* Only a reference for support; details stay in the server log under this id. */}
                <p className="muted mt-2 text-sm">Reference: <code>{requestId}</code></p>
                <Link href="/" className="btn mt-8">Back to the vault</Link>
            </div>
        </main>
    );
}
