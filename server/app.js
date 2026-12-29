const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const path = require('node:path');
const { PUBLIC_DIR, ALLOWED_ORIGIN } = require('./config');

const authRoutes = require('./routes/auth');
const { router: resourceRoutes } = require('./routes/resources');
const bookmarkRoutes = require('./routes/bookmarks');
const taskRoutes = require('./routes/tasks');
const contactRoutes = require('./routes/contact');

function createApp() {
  const app = express();

  app.set('trust proxy', 1);

  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
          fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
          imgSrc: ["'self'", 'data:'],
          connectSrc: ["'self'"]
        }
      },
      crossOriginEmbedderPolicy: false
    })
  );

  if (ALLOWED_ORIGIN) {
    const origins = ALLOWED_ORIGIN.split(',').map((o) => o.trim()).filter(Boolean);
    app.use(
      cors({
        origin: origins,
        credentials: true
      })
    );
  }

  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true, limit: '1mb' }));
  app.use(cookieParser());

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'campushub-api', timestamp: new Date().toISOString() });
  });

  app.use('/api/auth', authRoutes);
  app.use('/api/resources', resourceRoutes);
  app.use('/api/bookmarks', bookmarkRoutes);
  app.use('/api/tasks', taskRoutes);
  app.use('/api/contact', contactRoutes);

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  app.use(express.static(PUBLIC_DIR, { extensions: ['html'] }));

  app.get('*', (_req, res) => {
    res.status(404).sendFile(path.join(PUBLIC_DIR, 'index.html'));
  });

  app.use((err, _req, res, _next) => {
    console.error('[Server Error]', err);
    res.status(500).json({ error: 'An unexpected server error occurred.' });
  });

  return app;
}

module.exports = { createApp };
