const path = require('node:path');
const crypto = require('node:crypto');
const multer = require('multer');
const { UPLOADS_DIR } = require('../config');

const ALLOWED_EXTENSIONS = new Set([
  '.pdf', '.doc', '.docx', '.ppt', '.pptx',
  '.txt', '.md', '.csv', '.zip',
  '.c', '.cpp', '.cc', '.h', '.java', '.py', '.js', '.html', '.css', '.sql'
]);

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOADS_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase();
    const safeExt = ALLOWED_EXTENSIONS.has(ext) ? ext : '.txt';
    cb(null, `${crypto.randomUUID()}${safeExt}`);
  }
});

const upload = multer({
  storage,
  limits: {
    fileSize: 15 * 1024 * 1024
  },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase();
    if (!ALLOWED_EXTENSIONS.has(ext)) {
      return cb(new Error('Unsupported file type. Allowed: PDF, DOC/DOCX, PPT/PPTX, TXT, MD, CSV, ZIP, and source code files.'));
    }
    cb(null, true);
  }
});

function resolveSafeUploadPath(diskName) {
  const cleanName = String(diskName || '').replace(/\\/g, '/');
  if (cleanName.includes('..') || path.isAbsolute(cleanName)) {
    return null;
  }
  const fullPath = path.resolve(UPLOADS_DIR, cleanName);
  const rootPrefix = UPLOADS_DIR.endsWith(path.sep) ? UPLOADS_DIR : UPLOADS_DIR + path.sep;
  if (!fullPath.startsWith(rootPrefix)) {
    return null;
  }
  return fullPath;
}

module.exports = { upload, resolveSafeUploadPath, ALLOWED_EXTENSIONS };
