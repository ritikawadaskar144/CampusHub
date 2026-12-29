const express = require('express');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { getDb } = require('../db');
const { optionalAuth, requireAuth } = require('../middleware/auth');
const { upload, resolveSafeUploadPath } = require('../middleware/upload');

const router = express.Router();

const VALID_CATEGORIES = new Set(['notes', 'pyq', 'practicals', 'programming']);

function formatResource(row, bookmarkedSet = new Set(), currentUserId = null) {
  let tags = [];
  let previewPoints = [];
  try { tags = JSON.parse(row.tags || '[]'); } catch { tags = []; }
  try { previewPoints = JSON.parse(row.preview_points || '[]'); } catch { previewPoints = []; }

  return {
    id: row.id,
    ownerId: row.owner_id,
    isOwner: Boolean(currentUserId && row.owner_id === currentUserId),
    authorName: row.author_name,
    category: row.category,
    subType: row.sub_type,
    title: row.title,
    description: row.description,
    subject: row.subject,
    branch: row.branch,
    semester: row.semester,
    year: row.year,
    language: row.language,
    tags,
    previewPoints,
    codeSnippet: row.code_snippet || null,
    fileName: row.file_orig_name,
    fileSize: row.file_size,
    downloads: row.downloads,
    featured: Boolean(row.featured),
    bookmarked: bookmarkedSet.has(row.id),
    createdAt: row.created_at
  };
}

function getBookmarkedSet(db, user) {
  if (!user) return new Set();
  const rows = db.prepare('SELECT resource_id FROM bookmarks WHERE user_id = ?').all(user.id);
  return new Set(rows.map((r) => r.resource_id));
}

router.get('/stats', (_req, res) => {
  const db = getDb();
  const counts = db.prepare('SELECT category, COUNT(*) AS cnt FROM resources GROUP BY category').all();
  const totals = db.prepare('SELECT COUNT(*) AS total_resources, COALESCE(SUM(downloads), 0) AS total_downloads FROM resources').get();
  const students = db.prepare('SELECT COUNT(*) AS total_students FROM users').get();

  const map = { notes: 0, pyq: 0, practicals: 0, programming: 0 };
  for (const row of counts) map[row.category] = row.cnt;

  return res.json({
    ...map,
    totalResources: totals.total_resources,
    totalDownloads: totals.total_downloads,
    totalStudents: students.total_students
  });
});

router.get('/my-uploads', requireAuth, (req, res) => {
  const db = getDb();
  const bookmarkedSet = getBookmarkedSet(db, req.user);
  const rows = db.prepare('SELECT * FROM resources WHERE owner_id = ? ORDER BY created_at DESC').all(req.user.id);
  return res.json({ resources: rows.map((r) => formatResource(r, bookmarkedSet, req.user.id)) });
});

router.get('/my-downloads', requireAuth, (req, res) => {
  const db = getDb();
  const rows = db.prepare(`
    SELECT dl.id AS log_id, dl.downloaded_at, r.id AS resource_id, r.title, r.category, r.subject, r.file_orig_name
    FROM download_logs dl
    JOIN resources r ON r.id = dl.resource_id
    WHERE dl.user_id = ?
    ORDER BY dl.downloaded_at DESC
    LIMIT 30
  `).all(req.user.id);
  return res.json({ downloads: rows });
});

router.get('/', optionalAuth, (req, res) => {
  const db = getDb();
  const { category, branch, semester, subject, year, language, subType, q, featured, sort = 'popular', limit = '100' } = req.query;

  const clauses = [];
  const params = [];

  if (category && VALID_CATEGORIES.has(category)) {
    clauses.push('category = ?');
    params.push(category);
  }
  if (branch) {
    clauses.push('branch = ?');
    params.push(String(branch));
  }
  if (semester) {
    clauses.push('semester = ?');
    params.push(Number(semester));
  }
  if (subject) {
    clauses.push('subject = ?');
    params.push(String(subject));
  }
  if (year) {
    clauses.push('year = ?');
    params.push(Number(year));
  }
  if (language) {
    clauses.push('LOWER(language) = LOWER(?)');
    params.push(String(language));
  }
  if (subType) {
    clauses.push('LOWER(sub_type) = LOWER(?)');
    params.push(String(subType));
  }
  if (featured === '1' || featured === 'true') {
    clauses.push('featured = 1');
  }
  if (q && String(q).trim()) {
    const like = `%${String(q).trim()}%`;
    clauses.push("(title LIKE ? OR subject LIKE ? OR description LIKE ? OR tags LIKE ? OR COALESCE(language, '') LIKE ? OR author_name LIKE ?)");
    params.push(like, like, like, like, like, like);
  }

  let orderBy = 'downloads DESC, created_at DESC';
  if (sort === 'newest') orderBy = 'created_at DESC, COALESCE(year, 0) DESC';
  else if (sort === 'year') orderBy = 'COALESCE(year, 0) DESC, downloads DESC';
  else if (sort === 'title') orderBy = 'title ASC';

  const maxRows = Math.min(100, Math.max(1, Number(limit) || 100));
  const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
  const rows = db.prepare(`SELECT * FROM resources ${where} ORDER BY ${orderBy} LIMIT ?`).all(...params, maxRows);

  const bookmarkedSet = getBookmarkedSet(db, req.user);
  return res.json({
    resources: rows.map((r) => formatResource(r, bookmarkedSet, req.user?.id))
  });
});

router.get('/:id', optionalAuth, (req, res) => {
  const db = getDb();
  const row = db.prepare('SELECT * FROM resources WHERE id = ?').get(req.params.id);
  if (!row) return res.status(404).json({ error: 'Resource not found.' });
  const bookmarkedSet = getBookmarkedSet(db, req.user);
  return res.json({ resource: formatResource(row, bookmarkedSet, req.user?.id) });
});

router.post('/', requireAuth, (req, res) => {
  upload.single('file')(req, res, (uploadErr) => {
    if (uploadErr) {
      return res.status(400).json({ error: uploadErr.message || 'File upload failed.' });
    }

    try {
      const category = String(req.body.category || 'notes').trim();
      const title = String(req.body.title || '').trim();
      const description = String(req.body.description || '').trim();
      const subject = String(req.body.subject || '').trim();
      const branch = String(req.body.branch || req.user.branch || 'CSE').trim();
      const semester = Math.min(8, Math.max(1, Number(req.body.semester) || req.user.semester || 1));
      const year = req.body.year ? Number(req.body.year) : new Date().getFullYear();
      const subType = String(req.body.subType || '').trim().slice(0, 40);
      const language = String(req.body.language || '').trim().slice(0, 30) || null;
      const codeSnippet = String(req.body.codeSnippet || '').trim().slice(0, 8000) || null;

      if (!VALID_CATEGORIES.has(category)) {
        if (req.file) fs.unlink(req.file.path, () => {});
        return res.status(400).json({ error: 'Invalid resource category.' });
      }
      if (title.length < 4 || title.length > 180) {
        if (req.file) fs.unlink(req.file.path, () => {});
        return res.status(400).json({ error: 'Title must be between 4 and 180 characters.' });
      }
      if (description.length < 10) {
        if (req.file) fs.unlink(req.file.path, () => {});
        return res.status(400).json({ error: 'Please provide a description (at least 10 characters).' });
      }
      if (!subject) {
        if (req.file) fs.unlink(req.file.path, () => {});
        return res.status(400).json({ error: 'Subject is required.' });
      }
      if (!req.file) {
        return res.status(400).json({ error: 'Please attach a study file to upload.' });
      }

      const rawTags = String(req.body.tags || '');
      const tags = rawTags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
        .slice(0, 6);
      if (!tags.length) tags.push(branch, subject);

      const previewPoints = [
        `Uploaded by ${req.user.full_name} (${branch}, Semester ${semester}).`,
        description
      ];

      const id = crypto.randomUUID();
      const safeOrigName = path.basename(req.file.originalname).replace(/[^\w.\- ()]/g, '_');

      const db = getDb();
      db.prepare(`
        INSERT INTO resources (
          id, owner_id, author_name, category, sub_type, title, description,
          subject, branch, semester, year, language, tags, preview_points,
          code_snippet, file_disk_name, file_orig_name, file_mime, file_size
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        id,
        req.user.id,
        req.user.full_name,
        category,
        subType,
        title,
        description,
        subject,
        branch,
        semester,
        Number.isFinite(year) ? year : new Date().getFullYear(),
        language,
        JSON.stringify(tags),
        JSON.stringify(previewPoints),
        codeSnippet,
        req.file.filename,
        safeOrigName,
        req.file.mimetype || 'application/octet-stream',
        req.file.size
      );

      const row = db.prepare('SELECT * FROM resources WHERE id = ?').get(id);
      return res.status(201).json({ resource: formatResource(row, new Set(), req.user.id) });
    } catch (err) {
      if (req.file) fs.unlink(req.file.path, () => {});
      console.error('[Upload Resource Error]', err);
      return res.status(500).json({ error: 'Could not save uploaded resource.' });
    }
  });
});

router.get('/:id/download', optionalAuth, (req, res) => {
  const db = getDb();
  const row = db.prepare('SELECT * FROM resources WHERE id = ?').get(req.params.id);
  if (!row) return res.status(404).json({ error: 'Resource not found.' });

  const filePath = resolveSafeUploadPath(row.file_disk_name);
  if (!filePath || !fs.existsSync(filePath)) {
    return res.status(404).json({ error: 'File is no longer available on the server.' });
  }

  db.prepare('UPDATE resources SET downloads = downloads + 1 WHERE id = ?').run(row.id);
  if (req.user) {
    db.prepare('INSERT INTO download_logs (id, user_id, resource_id) VALUES (?, ?, ?)').run(
      crypto.randomUUID(),
      req.user.id,
      row.id
    );
  }

  return res.download(filePath, row.file_orig_name);
});

router.delete('/:id', requireAuth, (req, res) => {
  const db = getDb();
  const row = db.prepare('SELECT * FROM resources WHERE id = ?').get(req.params.id);
  if (!row) return res.status(404).json({ error: 'Resource not found.' });
  if (row.owner_id !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'You can only delete resources you uploaded.' });
  }

  db.prepare('DELETE FROM resources WHERE id = ?').run(row.id);

  if (!String(row.file_disk_name).startsWith('seed/')) {
    const filePath = resolveSafeUploadPath(row.file_disk_name);
    if (filePath && fs.existsSync(filePath)) {
      fs.unlink(filePath, () => {});
    }
  }

  return res.json({ ok: true });
});

module.exports = { router, formatResource };
