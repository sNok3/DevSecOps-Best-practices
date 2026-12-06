import { Link, useForm } from '@inertiajs/react';
import Field from '../../components/Field';
import Layout from '../../components/Layout';

export default function Register() {
    const form = useForm({ name: '', email: '', password: '', password_confirmation: '' });
    const set = (key) => (e) => form.setData(key, e.target.value);

    const submit = (e) => {
        e.preventDefault();
        form.post('/register', { onFinish: () => form.reset('password', 'password_confirmation') });
    };

    // The client-side limits only help the user; the server validates everything again (RegisterRequest).
    return (
        <Layout title="Register">
            <div className="mx-auto max-w-md space-y-6 pt-6">
                <div className="text-center">
                    <h1>Create an account</h1>
                    <p className="muted mt-2 text-sm">Your notes and files are encrypted at rest.</p>
                </div>
                <form onSubmit={submit} className="card space-y-5">
                    <Field label="Name" error={form.errors.name}>
                        <input value={form.data.name} maxLength={60} required autoComplete="name" onChange={set('name')} />
                    </Field>
                    <Field label="E-mail" error={form.errors.email}>
                        <input type="email" value={form.data.email} maxLength={254} required autoComplete="email" onChange={set('email')} />
                    </Field>
                    <Field label="Password (at least 12 characters, a passphrase is fine)" error={form.errors.password}>
                        <input type="password" value={form.data.password} minLength={12} maxLength={128} required autoComplete="new-password" onChange={set('password')} />
                    </Field>
                    <Field label="Repeat password">
                        <input type="password" value={form.data.password_confirmation} maxLength={128} required autoComplete="new-password" onChange={set('password_confirmation')} />
                    </Field>
                    <button type="submit" className="btn w-full" disabled={form.processing}>Register</button>
                </form>
                <p className="muted text-center text-sm">
                    Already have an account? <Link href="/login" className="font-semibold text-brand-600 hover:underline dark:text-brand-400">Log in</Link>
                </p>
            </div>
        </Layout>
    );
}
