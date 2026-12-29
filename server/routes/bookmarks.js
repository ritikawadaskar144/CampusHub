const express = require('express');
const { getDb } = require('../db');
const { requireAuth } = require('../middleware/auth');
const { formatResource } = require('./resources');

const router = express.Router();

router.get('/', requireAuth, (req, res) => {
  const db = getDb();
  const rows = db.prepare(`
    SELECT r.*
    FROM bookmarks b
    JOIN resources r ON r.id = b.resource_id
    WHERE b.user_id = ?
    ORDER BY b.created_at DESC
  `).all(req.user.id);

  const bookmarkedSet = new Set(rows.map((r) => r.id));
  return res.json({
    resources: rows.map((r) => formatResource(r, bookmarkedSet, req.user.id))
  });
});

router.post('/:resourceId/toggle', requireAuth, (req, res) => {
  const db = getDb();
  const exists = db.prepare('SELECT id FROM resources WHERE id = ?').get(req.params.resourceId);
  if (!exists) return res.status(404).json({ error: 'Resource not found.' });

  const current = db.prepare('SELECT 1 FROM bookmarks WHERE user_id = ? AND resource_id = ?')
    .get(req.user.id, req.params.resourceId);

  if (current) {
    db.prepare('DELETE FROM bookmarks WHERE user_id = ? AND resource_id = ?')
      .run(req.user.id, req.params.resourceId);
    return res.json({ bookmarked: false });
  }

  db.prepare('INSERT INTO bookmarks (user_id, resource_id) VALUES (?, ?)')
    .run(req.user.id, req.params.resourceId);
  return res.json({ bookmarked: true });
});

module.exports = router;
