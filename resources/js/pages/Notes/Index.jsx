import { Link } from '@inertiajs/react';
import Layout from '../../components/Layout';
import { formatDate } from '../../utils';

export default function Index({ notes }) {
    return (
        <Layout title="Notes">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1>My notes</h1>
                    <p className="muted mt-1 text-sm">Title and text are stored encrypted in the database.</p>
                </div>
                <Link className="btn" href="/notes/create">New note</Link>
            </div>
            {notes.length === 0 ? (
                <div className="card py-12 text-center">
                    <p className="font-medium">No notes yet</p>
                    <p className="muted mt-1 text-sm">Write your first note. Other users, admins included, cannot open it in the app.</p>
                    <Link className="btn mt-5" href="/notes/create">Create a note</Link>
                </div>
            ) : (
                <ul className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
                    {notes.map((note) => (
                        <li key={note.id}>
                            <Link href={`/notes/${note.id}`} className="flex items-center justify-between gap-4 px-5 py-4 transition hover:bg-slate-50 dark:hover:bg-slate-800/60">
                                <span className="truncate font-medium">{note.title}</span>
                                <small className="muted shrink-0 text-xs">{formatDate(note.updatedAt)}</small>
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </Layout>
    );
}
