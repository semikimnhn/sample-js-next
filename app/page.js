import { listNotes, createNote } from '@/lib/notes';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export const dynamic = 'force-dynamic';

async function addNote(formData) {
  'use server';
  const title = formData.get('title');
  const body = formData.get('body');
  const note = await createNote({ title, body });
  revalidatePath('/');
  redirect(`/notes/${note.id}`);
}

export default async function HomePage() {
  const notes = await listNotes();
  return (
    <main>
      <section style={{ marginBottom: '2rem' }}>
        <h2>New note</h2>
        <form action={addNote} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <input name="title" placeholder="Title" required style={{ padding: '0.5rem' }} />
          <textarea name="body" placeholder="Markdown body" rows={6} required style={{ padding: '0.5rem', fontFamily: 'monospace' }} />
          <button type="submit" style={{ padding: '0.5rem', cursor: 'pointer' }}>Create</button>
        </form>
      </section>
      <section>
        <h2>All notes ({notes.length})</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {notes.map((n) => (
            <li key={n.id} style={{ padding: '0.5rem 0', borderBottom: '1px solid #eee' }}>
              <a href={`/notes/${n.id}`}>{n.title}</a>
              <small style={{ marginLeft: '0.5rem', color: '#666' }}>{new Date(n.createdAt).toLocaleString()}</small>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
