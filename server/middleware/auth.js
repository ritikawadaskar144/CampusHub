const jwt = require('jsonwebtoken');
const { JWT_SECRET, COOKIE_NAME, IS_PROD } = require('../config');
const { getDb } = require('../db');

const PUBLIC_USER_COLS = 'id, full_name, email, branch, semester, bio, role, created_at';

function signSession(res, user) {
  const token = jwt.sign(
    { sub: user.id, role: user.role },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: IS_PROD,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/'
  });
}

function clearSession(res) {
  res.clearCookie(COOKIE_NAME, {
    httpOnly: true,
    sameSite: 'lax',
    secure: IS_PROD,
    path: '/'
  });
}

function loadUserFromRequest(req) {
  const token = req.cookies?.[COOKIE_NAME];
  if (!token) return null;
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const db = getDb();
    return db.prepare(`SELECT ${PUBLIC_USER_COLS} FROM users WHERE id = ?`).get(decoded.sub) || null;
  } catch {
    return null;
  }
}

function optionalAuth(req, _res, next) {
  req.user = loadUserFromRequest(req);
  next();
}

function requireAuth(req, res, next) {
  const user = loadUserFromRequest(req);
  if (!user) {
    return res.status(401).json({ error: 'Please sign in to perform this action.' });
  }
  req.user = user;
  next();
}

module.exports = {
  PUBLIC_USER_COLS,
  signSession,
  clearSession,
  optionalAuth,
  requireAuth
};
