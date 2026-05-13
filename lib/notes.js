import { promises as fs } from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const DATA_DIR = path.join(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'notes.json');

const SEED = [
  {
    id: 'welcome',
    title: 'Welcome to Notes',
    body: `# Welcome\n\nThis is a **markdown** notes app running on _AppPaaS_.\n\n- Create notes from the home page\n- Markdown renders server-side\n- Data persists in \`./data/notes.json\`\n`,
    createdAt: '2026-05-01T09:00:00.000Z',
  },
  {
    id: 'railpack',
    title: 'Railpack Detection',
    body: `# Railpack\n\nThis sample has **no Dockerfile**, **no Procfile**, and **no railpack.json**.\n\nThe platform detects Next.js from \`package.json\` and builds via the Node template.\n\n## Why\n\n> Convention over configuration keeps samples honest.\n`,
    createdAt: '2026-05-02T10:30:00.000Z',
  },
  {
    id: 'markdown-cheatsheet',
    title: 'Markdown Cheatsheet',
    body: `# Cheatsheet\n\n## Headings\n\nUse \`#\`, \`##\`, \`###\`.\n\n## Code\n\n\`\`\`js\nconsole.log('hello');\n\`\`\`\n\n## Lists\n\n1. First\n2. Second\n3. Third\n`,
    createdAt: '2026-05-03T14:15:00.000Z',
  },
];

async function ensureStore() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(DATA_FILE, JSON.stringify(SEED, null, 2), 'utf8');
  }
}

export async function listNotes() {
  await ensureStore();
  const raw = await fs.readFile(DATA_FILE, 'utf8');
  const notes = JSON.parse(raw);
  return notes.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getNote(id) {
  const notes = await listNotes();
  return notes.find((n) => n.id === id) || null;
}

export async function createNote({ title, body }) {
  await ensureStore();
  const raw = await fs.readFile(DATA_FILE, 'utf8');
  const notes = JSON.parse(raw);
  const note = {
    id: crypto.randomBytes(6).toString('hex'),
    title: (title || 'Untitled').slice(0, 120),
    body: body || '',
    createdAt: new Date().toISOString(),
  };
  notes.push(note);
  await fs.writeFile(DATA_FILE, JSON.stringify(notes, null, 2), 'utf8');
  return note;
}
