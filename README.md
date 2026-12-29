# CampusHub — All Resources in One Place

A complete, responsive, full-stack college student resource platform built with **HTML, Tailwind CSS, JavaScript, Node.js, Express.js, and SQLite**.

## Features

- **Modern White Theme** with blue (`#2563EB`) and purple (`#7C3AED`) accents, custom logo, smooth animations, and responsive mobile/tablet/laptop layout.
- **Pages:** `index.html` (Home), `notes.html` (Study Notes), `pyq.html` (PYQs), `practicals.html` (Practicals & Assignments), `programming.html` (C, C++, Java, Python & Web Dev), `dashboard.html` (Protected Student Dashboard), `auth.html` (Sign In & Register), `about.html`, `contact.html`.
- **Real Authentication:** `bcryptjs` (cost 12) password hashing + signed `HttpOnly`, `SameSite=Lax` JWT cookies.
- **Real SQLite Database:** Built-in `node:sqlite` (`data/campushub.db`) storing users, resources, bookmarks, download logs, study checklist tasks, and contact messages.
- **Secure File Uploads & Downloads:** `multer` 2.x with extension allowlist, 15 MB limit, randomized UUID filenames, path-traversal protection, and download counter tracking.

## How to Run Locally

Requires **Node.js 22.5+**.

```bash
npm install
cp .env.example .env
npm run build:css
npm start
```

*(On Windows PowerShell if script execution is restricted, use `npm.cmd` instead of `npm`.)*

Open **http://localhost:3000**.

## How to Deploy Online

Deploy to a platform supporting persistent Node.js services & disks (Render, Railway, Fly.io, or a VPS with PM2 + Nginx):

1. Push the project to GitHub.
2. **Build command:** `npm install && npm run build:css`
3. **Start command:** `npm start`
4. **Env vars:** `NODE_ENV=production`, `JWT_SECRET=<32+ random chars>`, `DB_PATH=/var/data/campushub.db`
5. Attach a **Persistent Disk** mounted at `/var/data` (and consider S3 / Cloudflare R2 for uploaded files at scale).
