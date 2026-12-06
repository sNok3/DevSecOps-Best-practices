import { Link, router } from '@inertiajs/react';
import Layout from '../../components/Layout';

export default function Show({ note }) {
    return (
        <Layout title={note.title}>
            <div className="max-w-3xl space-y-6">
                <Link href="/notes" className="muted text-sm hover:underline">&larr; All notes</Link>
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <h1 className="break-words">{note.title}</h1>
                    <div className="flex gap-2">
                        <Link className="btn btn-secondary" href={`/notes/${note.id}/edit`}>Edit</Link>
                        <button type="button" className="btn btn-danger" onClick={() => router.delete(`/notes/${note.id}`)}>Delete note</button>
                    </div>
                </div>
                {/* Rendered as text: a note containing <script> is displayed, never executed (no dangerouslySetInnerHTML anywhere). */}
                <pre className="card font-sans text-sm leading-relaxed break-words whitespace-pre-wrap">{note.body}</pre>
            </div>
        </Layout>
    );
}
