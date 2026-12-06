import { Link, useForm } from '@inertiajs/react';
import Field from '../../components/Field';
import Layout from '../../components/Layout';

export default function Login() {
    const form = useForm({ email: '', password: '' });

    const submit = (e) => {
        e.preventDefault();
        form.post('/login', { onFinish: () => form.reset('password') });
    };

    return (
        <Layout title="Log in">
            <div className="mx-auto max-w-md space-y-6 pt-6">
                <div className="text-center">
                    <h1>Welcome back</h1>
                    <p className="muted mt-2 text-sm">Log in to open your vault.</p>
                </div>
                <form onSubmit={submit} className="card space-y-5">
                    <Field label="E-mail" error={form.errors.email}>
                        <input type="email" value={form.data.email} maxLength={254} required autoFocus autoComplete="username"
                            onChange={(e) => form.setData('email', e.target.value)} />
                    </Field>
                    <Field label="Password" error={form.errors.password}>
                        <input type="password" value={form.data.password} maxLength={128} required autoComplete="current-password"
                            onChange={(e) => form.setData('password', e.target.value)} />
                    </Field>
                    <button type="submit" className="btn w-full" disabled={form.processing}>Log in</button>
                </form>
                <p className="muted text-center text-sm">
                    No account yet? <Link href="/register" className="font-semibold text-brand-600 hover:underline dark:text-brand-400">Create one</Link>
                </p>
            </div>
        </Layout>
    );
}
