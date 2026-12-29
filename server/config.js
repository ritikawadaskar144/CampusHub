const path = require('node:path');
const crypto = require('node:crypto');
const fs = require('node:fs');

const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT_DIR, 'data');
const UPLOADS_DIR = path.join(ROOT_DIR, 'uploads');
const SEED_UPLOADS_DIR = path.join(UPLOADS_DIR, 'seed');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

// Ensure required runtime directories exist
[DATA_DIR, UPLOADS_DIR, SEED_UPLOADS_DIR].forEach((dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

const NODE_ENV = process.env.NODE_ENV || 'development';
const IS_PROD = NODE_ENV === 'production';
const PORT = Number(process.env.PORT) || 3000;
const DB_PATH = path.resolve(ROOT_DIR, process.env.DB_PATH || './data/campushub.db');

let JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET || JWT_SECRET.length < 32) {
  if (IS_PROD) {
    throw new Error('FATAL: JWT_SECRET environment variable (32+ chars) is required in production.');
  }
  JWT_SECRET = crypto.randomBytes(48).toString('hex');
  console.warn('[CampusHub] Notice: Using an ephemeral dev JWT_SECRET for this session. Set JWT_SECRET in .env to persist sessions across restarts.');
}

const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || '';

module.exports = {
  ROOT_DIR,
  DATA_DIR,
  UPLOADS_DIR,
  SEED_UPLOADS_DIR,
  PUBLIC_DIR,
  NODE_ENV,
  IS_PROD,
  PORT,
  DB_PATH,
  JWT_SECRET,
  ALLOWED_ORIGIN,
  COOKIE_NAME: 'campushub_session'
};
