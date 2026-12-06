import { Link } from '@inertiajs/react';
import Layout from '../components/Layout';

// Every claim here matches the code: server-side encryption at rest (not end-to-end), see FileCrypto, the
// 'encrypted' casts on Note/VaultFile, SecurityLog, SecurityHeaders and the password rules in the form requests.
const features = [
    {
        title: 'Encrypted notes',
        text: 'Note titles and bodies are encrypted with AES-256 before they are written to the database. A stolen database dump shows ciphertext, not your notes.',
        icon: <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4" />,
    },
    {
        title: 'Encrypted file vault',
        text: 'Uploads are encrypted at rest with AES-256-GCM under their own key, separate from the app key. Tampered files fail the integrity check and are never served.',
        icon: <path d="M4 7a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM12 11v4M10 13h4" />,
    },
    {
        title: 'Audit and security logging',
        text: 'Logins, failed attempts, lockouts, data changes, refused access and integrity failures are written to a structured security log that admins can review.',
        icon: <path d="M9 5h10M9 12h10M9 19h10M5 5h.01M5 12h.01M5 19h.01" />,
    },
    {
        title: 'Hardened by default',
        text: 'Strict nonce-based Content Security Policy, HSTS, rate-limited login and uploads, Argon2id password hashing and a check against known breached passwords.',
        icon: <path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6zM9 12l2 2 4-4" />,
    },
];

export default function Landing() {
    return (
        <Layout title="Secure notes and file vault">
            <section aria-labelledby="hero-title" className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-brand-950 px-6 py-16 text-white shadow-lg sm:px-12 sm:py-24">
                <div className="max-w-2xl">
                    <p className="badge bg-white/10 text-brand-100 ring-1 ring-white/20">Encrypted at rest</p>
                    <h1 id="hero-title" className="mt-5 text-4xl! font-bold sm:text-5xl!">Your private notes and files, locked down.</h1>
                    <p className="mt-5 text-lg text-brand-100">
                        DevSecOps Vault keeps notes and documents encrypted on the server, separates every user's data,
                        and logs every security-relevant event. Built as a showcase of secure-by-default web development.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <Link href="/register" className="btn bg-white px-5 py-2.5 text-brand-700 hover:bg-brand-50">Create a free account</Link>
                        <Link href="/login" className="btn bg-white/10 px-5 py-2.5 ring-1 ring-white/30 ring-inset hover:bg-white/20">Log in</Link>
                    </div>
                </div>
            </section>

            <section aria-labelledby="features-title" className="py-10">
                <h2 id="features-title" className="text-center text-2xl font-semibold tracking-tight">Security you do not have to configure</h2>
                <ul className="mt-8 grid gap-5 sm:grid-cols-2">
                    {features.map((f) => (
                        <li key={f.title} className="card">
                            <span className="grid size-10 place-items-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-300" aria-hidden="true">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-5">{f.icon}</svg>
                            </span>
                            <h3 className="mt-4 font-semibold">{f.title}</h3>
                            <p className="muted mt-2 text-sm leading-relaxed">{f.text}</p>
                        </li>
                    ))}
                </ul>
            </section>

            <section aria-labelledby="cta-title" className="card flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                <div>
                    <h2 id="cta-title" className="text-xl font-semibold">Ready to lock things down?</h2>
                    <p className="muted mt-1 text-sm">Registration takes a name, an e-mail and a strong passphrase.</p>
                </div>
                <div className="flex gap-3">
                    <Link href="/login" className="btn btn-secondary">Log in</Link>
                    <Link href="/register" className="btn">Get started</Link>
                </div>
            </section>
        </Layout>
    );
}
