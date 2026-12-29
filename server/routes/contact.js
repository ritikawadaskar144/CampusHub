const express = require('express');
const crypto = require('node:crypto');
const rateLimit = require('express-rate-limit');
const { getDb } = require('../db');

const router = express.Router();
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 12,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many messages sent recently. Please try again later.' }
});

router.post('/', contactLimiter, (req, res) => {
  const name = String(req.body.name || '').trim();
  const email = String(req.body.email || '').trim().toLowerCase();
  const subject = String(req.body.subject || '').trim();
  const message = String(req.body.message || '').trim();

  if (name.length < 2) return res.status(400).json({ error: 'Please enter your name.' });
  if (!EMAIL_RE.test(email)) return res.status(400).json({ error: 'Please enter a valid email address.' });
  if (subject.length < 3) return res.status(400).json({ error: 'Please enter a subject.' });
  if (message.length < 15) return res.status(400).json({ error: 'Message should be at least 15 characters long.' });

  const db = getDb();
  const id = crypto.randomUUID();
  db.prepare(`
    INSERT INTO contact_messages (id, name, email, subject, message)
    VALUES (?, ?, ?, ?, ?)
  `).run(id, name.slice(0, 100), email.slice(0, 160), subject.slice(0, 200), message.slice(0, 2500));

  return res.status(201).json({ ok: true, id, message: 'Your message has been saved. Thank you for reaching out!' });
});

module.exports = router;
