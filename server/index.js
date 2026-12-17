import express from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const dataDir = path.join(root, 'data');
fs.mkdirSync(dataDir, { recursive: true });

const DB_PATH = process.env.DB_PATH || path.join(dataDir, 'app.sqlite');
const db = new DatabaseSync(DB_PATH);

// 初始化表结构 + 示例数据（仅首次，重复执行无副作用）
db.exec(fs.readFileSync(path.join(root, 'db', 'schema.sql'), 'utf8'));
const seeded = db.prepare('select count(*) as c from tickets').get();
if (seeded.c === 0) {
  db.exec(fs.readFileSync(path.join(root, 'db', 'seed.sql'), 'utf8'));
}

const app = express();
app.use(express.json());

const PRIORITIES = new Set(['low', 'normal', 'high']);
const NEXT = { open: 'processing', processing: 'closed', closed: 'open' };

/** GET /api/tickets?status=&q=&page=&size= */
app.get('/api/tickets', (req, res) => {
  const status = String(req.query.status ?? '');
  const q = String(req.query.q ?? '').trim();
  const page = Math.max(1, Number(req.query.page) || 1);
  const size = Math.min(50, Math.max(1, Number(req.query.size) || 10));

  const where = [];
  const args = [];
  if (status) {
    where.push('status = ?');
    args.push(status);
  }
  if (q) {
    where.push('title like ?');
    args.push(`%${q}%`);
  }
  const clause = where.length ? `where ${where.join(' and ')}` : '';

  const { total } = db.prepare(`select count(*) as total from tickets ${clause}`).get(...args);
  const rows = db
    .prepare(`select * from tickets ${clause} order by id desc limit ? offset ?`)
    .all(...args, size, (page - 1) * size);

  res.json({ rows, total, page, size });
});

/** POST /api/tickets  { title, detail?, priority? } */
app.post('/api/tickets', (req, res) => {
  const title = String(req.body?.title ?? '').trim();
  const detail = String(req.body?.detail ?? '');
  const priority = String(req.body?.priority ?? 'normal');

  if (!title) return res.status(400).json({ error: 'title 不能为空' });
  if (title.length > 80) return res.status(400).json({ error: 'title 不能超过 80 字' });
  if (!PRIORITIES.has(priority)) return res.status(400).json({ error: 'priority 只能是 low / normal / high' });

  const info = db.prepare('insert into tickets (title, detail, priority) values (?, ?, ?)').run(title, detail, priority);
  const row = db.prepare('select * from tickets where id = ?').get(info.lastInsertRowid);
  res.status(201).json(row);
});

/** PATCH /api/tickets/:id/status  open → processing → closed → open */
app.patch('/api/tickets/:id/status', (req, res) => {
  const id = Number(req.params.id);
  const row = db.prepare('select * from tickets where id = ?').get(id);
  if (!row) return res.status(404).json({ error: '工单不存在' });

  const next = NEXT[row.status];
  db.prepare("update tickets set status = ?, updated_at = datetime('now') where id = ?").run(next, id);
  res.json(db.prepare('select * from tickets where id = ?').get(id));
});

/** GET /api/stats */
app.get('/api/stats', (_req, res) => {
  const counts = db.prepare('select status, count(*) as n from tickets group by status').all();
  const map = Object.fromEntries(counts.map((r) => [r.status, r.n]));
  const highOpen = db
    .prepare("select count(*) as n from tickets where priority = 'high' and status != 'closed'")
    .get().n;
  const total = counts.reduce((sum, r) => sum + r.n, 0);

  res.json({
    open: map.open ?? 0,
    processing: map.processing ?? 0,
    closed: map.closed ?? 0,
    highOpen,
    total,
  });
});

app.use((err, _req, res, _next) => {
  console.error('[express]', err);
  res.status(500).json({ error: err.message });
});

const PORT = Number(process.env.PORT || 3001);
app.listen(PORT, () => {
  console.log(`API ready → http://127.0.0.1:${PORT}/api/tickets  (db: ${DB_PATH})`);
});
