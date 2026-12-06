import { router, useForm, usePage } from '@inertiajs/react';
import Field from '../../components/Field';
import Layout from '../../components/Layout';
import { formatDate } from '../../utils';

export default function Index({ files }) {
    const { limits } = usePage().props;
    const form = useForm({ file: null });

    const submit = (e) => {
        e.preventDefault();
        form.post('/files', { forceFormData: true, onSuccess: () => form.reset() });
    };

    return (
        <Layout title="Files">
            <div>
                <h1>My files</h1>
                <p className="muted mt-1 text-sm">Files are encrypted on the server before they are written to storage.</p>
            </div>
            <form onSubmit={submit} className="card flex flex-col gap-4 sm:flex-row sm:items-end">
                <div className="flex-1">
                    <Field label={`File (${limits.types.join(', ').toUpperCase()}, max ${Math.floor(limits.maxUploadKb / 1024)} MB)`} error={form.errors.file}>
                        <input type="file" accept={limits.types.map((t) => `.${t}`).join(',')} required
                            onChange={(e) => form.setData('file', e.target.files[0] ?? null)} />
                    </Field>
                </div>
                <button type="submit" className="btn" disabled={form.processing}>Upload encrypted</button>
            </form>
            <div className="table-wrap">
                <table className="table">
                    <thead><tr><th scope="col">Name</th><th scope="col">Size</th><th scope="col">Uploaded</th><th scope="col"><span className="sr-only">Actions</span></th></tr></thead>
                    <tbody>
                        {files.length === 0 && <tr><td colSpan={4} className="muted py-10 text-center">No files yet. Upload one above.</td></tr>}
                        {files.map((file) => (
                            <tr key={file.id}>
                                {/* A normal link, not an Inertia visit: the server answers with an attachment download. */}
                                <td><a href={`/files/${file.id}`} className="font-medium text-brand-600 hover:underline dark:text-brand-400">{file.name}</a></td>
                                <td className="muted whitespace-nowrap">{(file.size / 1024).toFixed(1)} KB</td>
                                <td className="muted whitespace-nowrap">{formatDate(file.createdAt)}</td>
                                <td className="text-right"><button type="button" className="btn btn-danger btn-sm" onClick={() => router.delete(`/files/${file.id}`)}>Delete</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Layout>
    );
}
