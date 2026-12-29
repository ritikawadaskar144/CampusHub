require('dotenv').config();
const { PORT } = require('./config');
const { getDb, closeDb } = require('./db');
const { seedDatabase } = require('./seed');
const { createApp } = require('./app');

getDb();
seedDatabase();

const app = createApp();
const server = app.listen(PORT, '127.0.0.1', () => {
  console.log(`\n  CampusHub — All Resources in One Place`);
  console.log(`  Server running at: http://localhost:${PORT}`);
  console.log(`  API health check:  http://localhost:${PORT}/api/health\n`);
});

function shutdown() {
  console.log('\nShutting down CampusHub gracefully...');
  server.close(() => {
    closeDb();
    process.exit(0);
  });
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
