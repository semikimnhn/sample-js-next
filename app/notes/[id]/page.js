import { notFound } from 'next/navigation';
import { marked } from 'marked';
import { getNote } from '@/lib/notes';

export const dynamic = 'force-dynamic';

export default async function NotePage({ params }) {
  const { id } = await params;
  const note = await getNote(id);
  if (!note) notFound();
  const html = marked.parse(note.body);
  return (
    <main>
      <p><a href="/">&larr; Back</a></p>
      <article>
        <h2>{note.title}</h2>
        <small style={{ color: '#666' }}>{new Date(note.createdAt).toLocaleString()}</small>
        <div dangerouslySetInnerHTML={{ __html: html }} />
      </article>
    </main>
  );
}
