# js-next-notes

Markdown notes app: Next.js 15 (App Router, JS) + Node 22.

- `GET /` list + create form
- `GET /notes/:id` view rendered markdown
- `GET /healthz` JSON health
- Data persisted to `./data/notes.json` (seeded at first run)

Run: `npm install && npm run build && npm start` (honors `PORT`).

No Dockerfile / Procfile / railpack.json — AppPaaS detects Next.js automatically.
