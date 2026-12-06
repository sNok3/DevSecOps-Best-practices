import { useForm } from '@inertiajs/react';
import Field from '../../components/Field';
import Layout from '../../components/Layout';

export default function Password() {
    const form = useForm({ current_password: '', password: '', password_confirmation: '' });
    const set = (key) => (e) => form.setData(key, e.target.value);

    const submit = (e) => {
        e.preventDefault();
        form.put('/account/password', { onFinish: () => form.reset() });
    };

    // The server validates everything again (PasswordChangeRequest).
    return (
        <Layout title="Change password">
            <h1>Change password</h1>
            <form onSubmit={submit} className="card">
                <Field label="Current password" error={form.errors.current_password}>
                    <input type="password" value={form.data.current_password} maxLength={128} required autoComplete="current-password" onChange={set('current_password')} />
                </Field>
                <Field label="New password (at least 12 characters, a passphrase is fine)" error={form.errors.password}>
                    <input type="password" value={form.data.password} minLength={12} maxLength={128} required autoComplete="new-password" onChange={set('password')} />
                </Field>
                <Field label="Repeat new password">
                    <input type="password" value={form.data.password_confirmation} maxLength={128} required autoComplete="new-password" onChange={set('password_confirmation')} />
                </Field>
                <button type="submit" disabled={form.processing}>Change password</button>
            </form>
        </Layout>
    );
}
