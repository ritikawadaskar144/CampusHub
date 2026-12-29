const express = require('express');
const crypto = require('node:crypto');
const bcrypt = require('bcryptjs');
const rateLimit = require('express-rate-limit');
const { getDb } = require('../db');
const { PUBLIC_USER_COLS, signSession, clearSession, optionalAuth, requireAuth } = require('../middleware/auth');

const router = express.Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many authentication attempts. Please wait a few minutes and try again.' }
});

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const VALID_BRANCHES = new Set(['CSE', 'IT', 'ECE', 'ME', 'CE', 'EE', 'Common']);

router.post('/register', authLimiter, async (req, res) => {
  try {
    const fullName = String(req.body.fullName || '').trim();
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');
    const branch = VALID_BRANCHES.has(req.body.branch) ? req.body.branch : 'CSE';
    const semester = Math.min(8, Math.max(1, Number(req.body.semester) || 1));

    if (fullName.length < 2 || fullName.length > 80) {
      return res.status(400).json({ error: 'Full name must be between 2 and 80 characters.' });
    }
    if (!EMAIL_RE.test(email) || email.length > 160) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }
    if (password.length < 8) {
      return res.status(400).json({ error: 'Password must be at least 8 characters long.' });
    }

    const db = getDb();
    const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
    if (existing) {
      return res.status(409).json({ error: 'An account with this email already exists.' });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const id = crypto.randomUUID();

    db.prepare(`
      INSERT INTO users (id, full_name, email, password_hash, branch, semester)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(id, fullName, email, passwordHash, branch, semester);

    const insertTask = db.prepare('INSERT INTO study_tasks (id, user_id, text, done) VALUES (?, ?, ?, 0)');
    insertTask.run(crypto.randomUUID(), id, 'Bookmark your core semester subjects from Study Notes');
    insertTask.run(crypto.randomUUID(), id, 'Download 1 previous year question paper to practice');

    const user = db.prepare(`SELECT ${PUBLIC_USER_COLS} FROM users WHERE id = ?`).get(id);
    signSession(res, user);
    return res.status(201).json({ user });
  } catch (err) {
    console.error('[Register Error]', err);
    return res.status(500).json({ error: 'Unable to create account right now.' });
  }
});

router.post('/login', authLimiter, async (req, res) => {
  try {
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');

    if (!EMAIL_RE.test(email) || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const db = getDb();
    const row = db.prepare(`SELECT ${PUBLIC_USER_COLS}, password_hash FROM users WHERE email = ?`).get(email);
    const isMatch = row ? await bcrypt.compare(password, row.password_hash) : false;

    if (!row || !isMatch) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const { password_hash, ...user } = row;
    signSession(res, user);
    return res.json({ user });
  } catch (err) {
    console.error('[Login Error]', err);
    return res.status(500).json({ error: 'Unable to sign in right now.' });
  }
});

router.post('/logout', (_req, res) => {
  clearSession(res);
  return res.json({ ok: true });
});

router.get('/me', optionalAuth, (req, res) => {
  return res.json({ user: req.user || null });
});

router.patch('/profile', requireAuth, (req, res) => {
  try {
    const fullName = String(req.body.fullName || req.user.full_name).trim();
    const branch = VALID_BRANCHES.has(req.body.branch) ? req.body.branch : req.user.branch;
    const semester = Math.min(8, Math.max(1, Number(req.body.semester) || req.user.semester));
    const bio = String(req.body.bio ?? req.user.bio).trim().slice(0, 240);

    if (fullName.length < 2 || fullName.length > 80) {
      return res.status(400).json({ error: 'Full name must be between 2 and 80 characters.' });
    }

    const db = getDb();
    db.prepare(`
      UPDATE users SET full_name = ?, branch = ?, semester = ?, bio = ?
      WHERE id = ?
    `).run(fullName, branch, semester, bio, req.user.id);

    const updated = db.prepare(`SELECT ${PUBLIC_USER_COLS} FROM users WHERE id = ?`).get(req.user.id);
    return res.json({ user: updated });
  } catch (err) {
    console.error('[Profile Error]', err);
    return res.status(500).json({ error: 'Failed to update profile.' });
  }
});

module.exports = router;
