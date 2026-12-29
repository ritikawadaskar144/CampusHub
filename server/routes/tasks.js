const express = require('express');
const crypto = require('node:crypto');
const { getDb } = require('../db');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

router.get('/', requireAuth, (req, res) => {
  const db = getDb();
  const tasks = db.prepare(`
    SELECT id, text, done, created_at FROM study_tasks
    WHERE user_id = ? ORDER BY created_at DESC
  `).all(req.user.id);
  return res.json({
    tasks: tasks.map((t) => ({ id: t.id, text: t.text, done: Boolean(t.done), createdAt: t.created_at }))
  });
});

router.post('/', requireAuth, (req, res) => {
  const text = String(req.body.text || '').trim();
  if (!text || text.length > 200) {
    return res.status(400).json({ error: 'Task text must be between 1 and 200 characters.' });
  }
  const db = getDb();
  const id = crypto.randomUUID();
  db.prepare('INSERT INTO study_tasks (id, user_id, text, done) VALUES (?, ?, ?, 0)')
    .run(id, req.user.id, text);
  return res.status(201).json({ task: { id, text, done: false } });
});

router.patch('/:id', requireAuth, (req, res) => {
  const db = getDb();
  const existing = db.prepare('SELECT id, done FROM study_tasks WHERE id = ? AND user_id = ?')
    .get(req.params.id, req.user.id);
  if (!existing) return res.status(404).json({ error: 'Task not found.' });

  const nextDone = req.body.done ? 1 : 0;
  db.prepare('UPDATE study_tasks SET done = ? WHERE id = ? AND user_id = ?')
    .run(nextDone, req.params.id, req.user.id);
  return res.json({ task: { id: req.params.id, done: Boolean(nextDone) } });
});

router.delete('/:id', requireAuth, (req, res) => {
  const db = getDb();
  db.prepare('DELETE FROM study_tasks WHERE id = ? AND user_id = ?')
    .run(req.params.id, req.user.id);
  return res.json({ ok: true });
});

module.exports = router;
