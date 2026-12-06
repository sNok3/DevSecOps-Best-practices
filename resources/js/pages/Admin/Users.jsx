import { router } from '@inertiajs/react';
import Layout from '../../components/Layout';

export default function Users({ users }) {
    return (
        <Layout title="Users">
            <div>
                <h1>Users</h1>
                <p className="muted mt-1 text-sm">Admins manage accounts; they cannot read other users' notes or files.</p>
            </div>
            <div className="table-wrap">
                <table className="table">
                    <thead><tr><th scope="col">ID</th><th scope="col">Name</th><th scope="col">E-mail</th><th scope="col">Role</th><th scope="col">Status</th><th scope="col"><span className="sr-only">Actions</span></th></tr></thead>
                    <tbody>
                        {users.map((u) => (
                            <tr key={u.id}>
                                <td className="muted">{u.id}</td>
                                <td className="font-medium">{u.name}</td>
                                <td>{u.email}</td>
                                <td><span className="badge bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">{u.role}</span></td>
                                <td>
                                    <span className={`badge ${u.active
                                        ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                                        : 'bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300'}`}>
                                        {u.active ? 'active' : 'disabled'}
                                    </span>
                                </td>
                                <td className="text-right">
                                    <button type="button" className={`btn btn-sm ${u.active ? 'btn-secondary' : ''}`} onClick={() => router.patch(`/admin/users/${u.id}/toggle`)}>
                                        {u.active ? 'Disable' : 'Enable'}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Layout>
    );
}
