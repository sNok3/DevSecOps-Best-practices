import { router } from '@inertiajs/react';
import Layout from '../../components/Layout';

const levelBadge = {
    warning: 'bg-amber-50 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
    error: 'bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300',
    critical: 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-200',
};

export default function SecurityLog({ events, date, dates }) {
    return (
        <Layout title="Security log">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h1>Security log</h1>
                    <p className="muted mt-1 text-sm">{date}, newest first (last 200 events).</p>
                </div>
                <label className="text-sm">
                    <span className="mr-2">Day</span>
                    <select className="input w-auto" value={date} onChange={(e) => router.get('/admin/security-log', { date: e.target.value })}>
                        {dates.map((d) => <option key={d} value={d}>{d}</option>)}
                    </select>
                </label>
            </div>
            <div className="table-wrap">
                <table className="table text-xs">
                    <thead><tr><th scope="col">Time</th><th scope="col">Level</th><th scope="col">Event</th><th scope="col">Outcome</th><th scope="col">User</th><th scope="col">IP</th><th scope="col">Request</th><th scope="col">Details</th></tr></thead>
                    <tbody>
                        {events.length === 0 && <tr><td colSpan={8} className="muted py-10 text-center">No events on this day.</td></tr>}
                        {events.map((e, i) => {
                            const level = (e.level_name ?? '').toLowerCase();
                            return (
                                <tr key={i} className={`lvl-${level}`}>
                                    <td className="whitespace-nowrap">{e.datetime}</td>
                                    <td><span className={`badge ${levelBadge[level] ?? 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}>{e.level_name}</span></td>
                                    <td className="font-medium whitespace-nowrap">{e.message}</td>
                                    <td>{e.context?.outcome}</td>
                                    <td>{e.context?.user_id ?? '-'}</td>
                                    <td className="whitespace-nowrap">{e.context?.ip}</td>
                                    <td><code>{(e.context?.request_id ?? '').slice(0, 8)}</code></td>
                                    <td className="break-all"><code>{JSON.stringify(e.context?.data ?? {})}</code></td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </Layout>
    );
}
