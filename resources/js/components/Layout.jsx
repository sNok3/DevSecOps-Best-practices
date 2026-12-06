import { Link, router, usePage } from '@inertiajs/react';

export function Brand() {
    return (
        <Link href="/" className="flex items-center gap-2 rounded-md font-semibold tracking-tight">
            <span className="grid size-8 place-items-center rounded-lg bg-brand-600 text-white shadow-sm" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4">
                    <rect x="4" y="11" width="16" height="10" rx="2" />
                    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                </svg>
            </span>
            DevSecOps Vault
        </Link>
    );
}

function NavLink({ href, children }) {
    const active = usePage().url.startsWith(href);
    return (
        <Link href={href} aria-current={active ? 'page' : undefined}
            className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${active
                ? 'bg-brand-50 text-brand-700 dark:bg-brand-950 dark:text-brand-300'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white'}`}>
            {children}
        </Link>
    );
}

export default function Layout({ title, children }) {
    const { auth, flash, errors } = usePage().props;
    const user = auth.user;

    return (
        <div className="min-h-screen">
            <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:shadow">
                Skip to content
            </a>
            <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
                <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
                    <Brand />
                    <nav aria-label="Main" className="flex flex-wrap items-center gap-1">
                        {user ? (
                            <>
                                <NavLink href="/notes">Notes</NavLink>
                                <NavLink href="/files">Files</NavLink>
                                {user.isAdmin && <NavLink href="/admin/users">Users</NavLink>}
                                {user.isAdmin && <NavLink href="/admin/security-log">Security log</NavLink>}
                                <NavLink href="/account/password">Password</NavLink>
                                <button type="button" className="btn btn-secondary btn-sm ml-2" onClick={() => router.post('/logout')}>
                                    Log out <span className="muted font-normal">({user.name})</span>
                                </button>
                            </>
                        ) : (
                            <>
                                <NavLink href="/login">Log in</NavLink>
                                <Link href="/register" className="btn btn-sm ml-1">Register</Link>
                            </>
                        )}
                    </nav>
                </div>
            </header>
            <main id="main" className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
                {title && <title>{`${title} · DevSecOps Vault`}</title>}
                {flash.status && (
                    <p role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-200">
                        {flash.status}
                    </p>
                )}
                {errors.user && (
                    <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200">
                        {errors.user}
                    </p>
                )}
                {children}
            </main>
        </div>
    );
}
