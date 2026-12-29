window.CampusUI = (function () {
  const ICONS = {
    logo: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l9 4.5-9 4.5-9-4.5L12 3z"/><path d="M5 10.5v5c0 1.8 3.1 3.5 7 3.5s7-1.7 7-3.5v-5"/></svg>`,
    book: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
    upload: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>`,
    download: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
    eye: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
    bookmark: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`,
    bookmarkFill: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`,
    user: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    menu: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
    close: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    trash: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>`,
    copy: `<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    check: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    alert: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`
  };

  const NAV_ITEMS = [
    { href: 'index.html', label: 'Home', key: 'home' },
    { href: 'notes.html', label: 'Notes', key: 'notes' },
    { href: 'pyq.html', label: 'PYQs', key: 'pyq' },
    { href: 'practicals.html', label: 'Practicals', key: 'practicals' },
    { href: 'programming.html', label: 'Programming', key: 'programming' },
    { href: 'dashboard.html', label: 'Dashboard', key: 'dashboard' },
    { href: 'about.html', label: 'About', key: 'about' },
    { href: 'contact.html', label: 'Contact', key: 'contact' }
  ];

  const SUBJECTS = [
    'DSA', 'Operating Systems', 'DBMS', 'Computer Networks', 'Mathematics',
    'Digital Electronics', 'C Programming', 'OOP / Java', 'Machine Learning',
    'Web Development', 'Compiler Design', 'Software Engineering', 'Other'
  ];

  let currentUser = null;
  let authReadyPromise = null;

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function formatBytes(bytes) {
    if (!bytes) return '—';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function getCategoryBadge(category) {
    const map = {
      notes: { label: 'Study Notes', cls: 'bg-blue-50 text-blue-700 border-blue-100' },
      pyq: { label: 'PYQ Paper', cls: 'bg-purple-50 text-purple-700 border-purple-100' },
      practicals: { label: 'Practical', cls: 'bg-emerald-50 text-emerald-700 border-emerald-100' },
      programming: { label: 'Programming', cls: 'bg-indigo-50 text-indigo-700 border-indigo-100' }
    };
    return map[category] || map.notes;
  }

  function showToast(message, type = 'info') {
    const wrap = document.getElementById('toast-container');
    if (!wrap) return;
    const borderCls = type === 'success' ? 'border-l-emerald-400' : type === 'error' ? 'border-l-rose-400' : 'border-l-blue-400';
    const icon = type === 'success' ? ICONS.check : ICONS.alert;

    const el = document.createElement('div');
    el.className = `toast-item pointer-events-auto flex items-start gap-2.5 rounded-xl bg-slate-900 text-slate-50 px-4 py-3 text-sm shadow-xl border-l-4 ${borderCls}`;
    el.innerHTML = `${icon}<span>${escapeHtml(message)}</span>`;
    wrap.appendChild(el);
    requestAnimationFrame(() => el.classList.add('is-visible'));
    setTimeout(() => {
      el.classList.remove('is-visible');
      setTimeout(() => el.remove(), 250);
    }, 3400);
  }

  function renderHeader() {
    const header = document.getElementById('site-header');
    if (!header) return;
    const activeKey = document.body.dataset.page || 'home';
    const firstName = currentUser ? currentUser.full_name.split(/\s+/)[0] : '';

    header.className = 'sticky top-0 z-40 glass-nav border-b border-slate-200/80';
    header.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
        <a href="index.html" class="flex items-center gap-2.5 shrink-0 group">
          <span class="w-9 h-9 rounded-xl brand-gradient text-white grid place-items-center shadow-brand transition-transform group-hover:scale-105">${ICONS.logo}</span>
          <div class="leading-tight">
            <span class="font-display font-extrabold text-lg text-slate-900 tracking-tight">Campus<span class="brand-text-gradient">Hub</span></span>
            <span class="hidden xl:block text-[10px] font-medium text-slate-400 -mt-0.5">All Resources in One Place</span>
          </div>
        </a>

        <nav class="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          ${NAV_ITEMS.map((item) => `<a href="${item.href}" class="nav-link ${item.key === activeKey ? 'nav-link-active' : ''}">${item.label}</a>`).join('')}
        </nav>

        <div class="hidden lg:flex items-center gap-2.5 shrink-0">
          <button type="button" class="btn-soft !py-2 !px-3.5 !text-xs" data-open-upload>${ICONS.upload}<span>Upload</span></button>
          ${
            currentUser
              ? `<a href="dashboard.html" class="inline-flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:border-blue-200 hover:bg-blue-50/60 transition-colors">
                  <span class="w-6 h-6 rounded-lg brand-gradient text-white text-xs font-bold grid place-items-center">${escapeHtml(firstName[0]?.toUpperCase() || 'S')}</span>
                  <span class="text-xs font-semibold text-slate-800">${escapeHtml(firstName)}</span>
                </a>
                <button type="button" id="header-logout-btn" class="text-xs font-semibold text-slate-500 hover:text-rose-600 px-2 py-1.5 rounded-lg hover:bg-rose-50 transition-colors">Logout</button>`
              : `<a href="auth.html" class="btn-primary !py-2 !px-4 !text-xs">${ICONS.user}<span>Sign In</span></a>`
          }
        </div>

        <button type="button" id="mobile-nav-toggle" class="lg:hidden w-10 h-10 rounded-xl border border-slate-200 grid place-items-center text-slate-700 hover:bg-slate-50" aria-label="Toggle menu" aria-expanded="false">${ICONS.menu}</button>
      </div>

      <div id="mobile-nav-panel" class="hidden lg:hidden border-t border-slate-200 bg-white px-4 py-4 shadow-lg">
        <nav class="flex flex-col gap-1 mb-4">
          ${NAV_ITEMS.map((item) => `<a href="${item.href}" class="nav-link !py-2.5 ${item.key === activeKey ? 'nav-link-active' : ''}">${item.label}</a>`).join('')}
        </nav>
        <div class="grid grid-cols-2 gap-2 pt-3 border-t border-slate-100">
          <button type="button" class="btn-soft !py-2.5" data-open-upload>${ICONS.upload}<span>Upload</span></button>
          ${
            currentUser
              ? `<button type="button" id="mobile-logout-btn" class="btn-secondary !py-2.5 text-rose-600">Logout (${escapeHtml(firstName)})</button>`
              : `<a href="auth.html" class="btn-primary !py-2.5">${ICONS.user}<span>Sign In</span></a>`
          }
        </div>
      </div>
    `;

    const toggle = document.getElementById('mobile-nav-toggle');
    const panel = document.getElementById('mobile-nav-panel');
    toggle?.addEventListener('click', () => {
      const hidden = panel.classList.toggle('hidden');
      toggle.setAttribute('aria-expanded', String(!hidden));
      toggle.innerHTML = hidden ? ICONS.menu : ICONS.close;
    });

    const handleLogout = async () => {
      try {
        await window.CampusAPI.post('/api/auth/logout');
        currentUser = null;
        renderHeader();
        window.dispatchEvent(new CustomEvent('campushub:auth-changed', { detail: null }));
        showToast('Signed out successfully.', 'info');
        if (document.body.dataset.page === 'dashboard') window.location.href = 'auth.html';
      } catch (err) {
        showToast(err.message, 'error');
      }
    };

    document.getElementById('header-logout-btn')?.addEventListener('click', handleLogout);
    document.getElementById('mobile-logout-btn')?.addEventListener('click', handleLogout);
  }

  function renderFooter() {
    const footer = document.getElementById('site-footer');
    if (!footer) return;
    const year = new Date().getFullYear();

    footer.className = 'bg-slate-50 border-t border-slate-200 mt-16';
    footer.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-slate-200">
          <div>
            <a href="index.html" class="inline-flex items-center gap-2.5">
              <span class="w-9 h-9 rounded-xl brand-gradient text-white grid place-items-center shadow-brand">${ICONS.logo}</span>
              <span class="font-display font-extrabold text-lg text-slate-900">Campus<span class="brand-text-gradient">Hub</span></span>
            </a>
            <p class="mt-3 text-sm text-slate-500 leading-relaxed max-w-xs">All Resources in One Place — study notes, PYQs, practical files, assignments, and programming guides powered by Node.js, Express, and SQLite.</p>
            <div class="flex items-center gap-2.5 mt-5">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub" class="w-9 h-9 rounded-xl bg-white border border-slate-200 text-slate-600 grid place-items-center hover:text-white hover:border-transparent hover:bg-gradient-to-br hover:from-blue-600 hover:to-purple-600 transition-all"><svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .5A12 12 0 0 0 8.2 23.9c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z"/></svg></a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" class="w-9 h-9 rounded-xl bg-white border border-slate-200 text-slate-600 grid place-items-center hover:text-white hover:border-transparent hover:bg-gradient-to-br hover:from-blue-600 hover:to-purple-600 transition-all"><svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z"/></svg></a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" class="w-9 h-9 rounded-xl bg-white border border-slate-200 text-slate-600 grid place-items-center hover:text-white hover:border-transparent hover:bg-gradient-to-br hover:from-blue-600 hover:to-purple-600 transition-all"><svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".7" fill="currentColor"/></svg></a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" class="w-9 h-9 rounded-xl bg-white border border-slate-200 text-slate-600 grid place-items-center hover:text-white hover:border-transparent hover:bg-gradient-to-br hover:from-blue-600 hover:to-purple-600 transition-all"><svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg></a>
            </div>
          </div>

          <div>
            <h4 class="font-display font-bold text-sm text-slate-900 mb-4">Academic Library</h4>
            <ul class="space-y-2.5 text-sm text-slate-600">
              <li><a href="notes.html" class="hover:text-blue-600 transition-colors">Study Notes</a></li>
              <li><a href="pyq.html" class="hover:text-blue-600 transition-colors">Previous Year Papers</a></li>
              <li><a href="practicals.html" class="hover:text-blue-600 transition-colors">Practicals &amp; Assignments</a></li>
              <li><a href="programming.html" class="hover:text-blue-600 transition-colors">Programming Resources</a></li>
            </ul>
          </div>

          <div>
            <h4 class="font-display font-bold text-sm text-slate-900 mb-4">Programming Tracks</h4>
            <ul class="space-y-2.5 text-sm text-slate-600">
              <li><a href="programming.html?lang=C" class="hover:text-blue-600 transition-colors">C Programming</a></li>
              <li><a href="programming.html?lang=C%2B%2B" class="hover:text-blue-600 transition-colors">C++ &amp; STL</a></li>
              <li><a href="programming.html?lang=Java" class="hover:text-blue-600 transition-colors">Java &amp; OOP</a></li>
              <li><a href="programming.html?lang=Python" class="hover:text-blue-600 transition-colors">Python &amp; ML</a></li>
              <li><a href="programming.html?lang=Web%20Development" class="hover:text-blue-600 transition-colors">Web Development</a></li>
            </ul>
          </div>

          <div>
            <h4 class="font-display font-bold text-sm text-slate-900 mb-4">Student Portal</h4>
            <ul class="space-y-2.5 text-sm text-slate-600">
              <li><a href="dashboard.html" class="hover:text-blue-600 transition-colors">Student Dashboard</a></li>
              <li><a href="auth.html" class="hover:text-blue-600 transition-colors">Login / Register</a></li>
              <li><a href="about.html" class="hover:text-blue-600 transition-colors">About CampusHub</a></li>
              <li><a href="contact.html" class="hover:text-blue-600 transition-colors">Contact Us</a></li>
            </ul>
          </div>
        </div>

        <div class="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-500">
          <span>&copy; ${year} CampusHub &mdash; All Resources in One Place.</span>
          <span>Powered by Node.js, Express.js, SQLite &amp; Tailwind CSS.</span>
        </div>
      </div>
    `;
  }

  function ensureOverlays() {
    if (!document.getElementById('toast-container')) {
      const tc = document.createElement('div');
      tc.id = 'toast-container';
      tc.className = 'fixed right-5 bottom-5 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100%-2.5rem)] pointer-events-none';
      tc.setAttribute('aria-live', 'polite');
      document.body.appendChild(tc);
    }

    if (!document.getElementById('upload-modal')) {
      const modal = document.createElement('div');
      modal.id = 'upload-modal';
      modal.className = 'modal-backdrop fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.innerHTML = `
        <div class="modal-panel bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-xl max-h-[90vh] flex flex-col overflow-hidden">
          <div class="px-6 py-4 border-b border-slate-200 flex items-start justify-between gap-3">
            <div>
              <h2 class="font-display font-bold text-lg text-slate-900">Upload Academic Resource</h2>
              <p class="text-xs text-slate-500 mt-0.5">Saved securely to SQLite &amp; disk storage on CampusHub.</p>
            </div>
            <button type="button" data-close-modal="upload-modal" class="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700" aria-label="Close">${ICONS.close}</button>
          </div>
          <form id="upload-form" class="flex flex-col flex-1 overflow-hidden">
            <div class="px-6 py-5 overflow-y-auto space-y-4">
              <div id="upload-auth-warning" class="hidden rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900">
                Please <a href="auth.html" class="font-bold underline">sign in or create a free account</a> to upload files.
              </div>
              <div>
                <label class="field-label" for="up-title">Resource Title *</label>
                <input id="up-title" name="title" type="text" class="field-input" placeholder="e.g., Compiler Design Unit 1–3 Notes" required>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="field-label" for="up-category">Category *</label>
                  <select id="up-category" name="category" class="field-input">
                    <option value="notes">Study Notes</option>
                    <option value="pyq">PYQ Paper</option>
                    <option value="practicals">Practical / Assignment</option>
                    <option value="programming">Programming Resource</option>
                  </select>
                </div>
                <div>
                  <label class="field-label" for="up-subject">Subject *</label>
                  <select id="up-subject" name="subject" class="field-input">
                    ${SUBJECTS.map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join('')}
                  </select>
                </div>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label class="field-label" for="up-branch">Branch</label>
                  <select id="up-branch" name="branch" class="field-input">
                    <option>CSE</option><option>IT</option><option>ECE</option><option>ME</option><option>CE</option><option>EE</option><option>Common</option>
                  </select>
                </div>
                <div>
                  <label class="field-label" for="up-semester">Semester</label>
                  <select id="up-semester" name="semester" class="field-input">
                    ${[1,2,3,4,5,6,7,8].map((s) => `<option value="${s}">Sem ${s}</option>`).join('')}
                  </select>
                </div>
                <div>
                  <label class="field-label" for="up-year">Year</label>
                  <input id="up-year" name="year" type="number" min="2015" max="2035" value="2026" class="field-input">
                </div>
              </div>
              <div id="up-subtype-wrap" class="hidden">
                <label class="field-label" for="up-subtype">Sub-type (Mid-Sem, End-Sem, Lab Manual, Assignment)</label>
                <input id="up-subtype" name="subType" type="text" class="field-input" placeholder="End-Sem">
              </div>
              <div id="up-lang-wrap" class="hidden">
                <label class="field-label" for="up-language">Language / Track</label>
                <select id="up-language" name="language" class="field-input">
                  <option value="C">C</option><option value="C++">C++</option><option value="Java">Java</option><option value="Python">Python</option><option value="Web Development">Web Development</option>
                </select>
              </div>
              <div>
                <label class="field-label" for="up-description">Description / Topics Covered *</label>
                <textarea id="up-description" name="description" rows="3" class="field-input" placeholder="Summarize units, questions, or programs included..." required></textarea>
              </div>
              <div>
                <label class="field-label" for="up-tags">Tags (comma-separated)</label>
                <input id="up-tags" name="tags" type="text" class="field-input" placeholder="e.g., Trees, Graphs, Mid-Sem">
              </div>
              <div>
                <label class="field-label" for="up-file">Attach File * (Max 15 MB)</label>
                <input id="up-file" name="file" type="file" required accept=".pdf,.doc,.docx,.ppt,.pptx,.txt,.md,.csv,.zip,.c,.cpp,.cc,.h,.java,.py,.js,.html,.css,.sql" class="block w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 border border-dashed border-slate-300 rounded-xl p-2.5 bg-slate-50">
              </div>
            </div>
            <div class="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2.5">
              <button type="button" data-close-modal="upload-modal" class="btn-secondary !py-2">Cancel</button>
              <button type="submit" id="upload-submit-btn" class="btn-primary !py-2">${ICONS.upload}<span>Upload Resource</span></button>
            </div>
          </form>
        </div>
      `;
      document.body.appendChild(modal);
      bindUploadForm(modal);
    }

    if (!document.getElementById('preview-modal')) {
      const pmodal = document.createElement('div');
      pmodal.id = 'preview-modal';
      pmodal.className = 'modal-backdrop fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4';
      pmodal.setAttribute('role', 'dialog');
      pmodal.setAttribute('aria-modal', 'true');
      pmodal.innerHTML = `
        <div class="modal-panel bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
          <div class="px-6 py-4 border-b border-slate-200 flex items-start justify-between gap-4">
            <div>
              <h2 id="preview-title" class="font-display font-bold text-lg text-slate-900">Resource Preview</h2>
              <p id="preview-subtitle" class="text-xs text-slate-500 mt-0.5"></p>
            </div>
            <button type="button" data-close-modal="preview-modal" class="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700" aria-label="Close">${ICONS.close}</button>
          </div>
          <div id="preview-body" class="px-6 py-5 overflow-y-auto space-y-4"></div>
          <div id="preview-footer" class="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2.5"></div>
        </div>
      `;
      document.body.appendChild(pmodal);
    }
  }

  function bindUploadForm(modal) {
    const form = modal.querySelector('#upload-form');
    const catEl = modal.querySelector('#up-category');
    const langWrap = modal.querySelector('#up-lang-wrap');
    const subWrap = modal.querySelector('#up-subtype-wrap');
    const submitBtn = modal.querySelector('#upload-submit-btn');

    const syncFields = () => {
      langWrap.classList.toggle('hidden', catEl.value !== 'programming');
      subWrap.classList.toggle('hidden', catEl.value !== 'pyq' && catEl.value !== 'practicals');
    };
    catEl.addEventListener('change', syncFields);
    syncFields();

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!currentUser) {
        showToast('Please sign in first to upload study resources.', 'error');
        window.location.href = 'auth.html?next=' + encodeURIComponent(window.location.pathname);
        return;
      }
      const fileInput = modal.querySelector('#up-file');
      if (!fileInput.files?.[0]) {
        showToast('Please attach a file before uploading.', 'error');
        return;
      }
      submitBtn.disabled = true;
      submitBtn.textContent = 'Uploading...';
      try {
        const fd = new FormData(form);
        const { resource } = await window.CampusAPI.upload('/api/resources', fd);
        form.reset();
        syncFields();
        closeModal('upload-modal');
        showToast(`Uploaded "${resource.title}" successfully!`, 'success');
        window.dispatchEvent(new CustomEvent('campushub:resources-changed'));
      } catch (err) {
        showToast(err.message, 'error');
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `${ICONS.upload}<span>Upload Resource</span>`;
      }
    });
  }

  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    if (id === 'upload-modal') {
      modal.querySelector('#upload-auth-warning')?.classList.toggle('hidden', Boolean(currentUser));
    }
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove('is-open');
    if (!document.querySelector('.modal-backdrop.is-open')) document.body.style.overflow = '';
  }

  function renderResourceCard(r, opts = {}) {
    const badge = getCategoryBadge(r.category);
    const tags = (r.tags || []).slice(0, 3);
    return `
      <article class="resource-card" data-card-id="${escapeHtml(r.id)}">
        <div class="flex items-start justify-between gap-2 mb-3">
          <div class="flex flex-wrap gap-1.5">
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${badge.cls}">${escapeHtml(badge.label)}</span>
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-600">${escapeHtml(r.branch)} &middot; Sem ${escapeHtml(r.semester)}</span>
            ${r.subType ? `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-100">${escapeHtml(r.subType)}</span>` : ''}
            ${r.language ? `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-purple-50 text-purple-700 border border-purple-100">${escapeHtml(r.language)}</span>` : ''}
          </div>
          <button type="button" data-bookmark-id="${escapeHtml(r.id)}" aria-label="${r.bookmarked ? 'Remove bookmark' : 'Save bookmark'}" class="w-8 h-8 rounded-lg grid place-items-center shrink-0 transition-colors ${r.bookmarked ? 'bg-purple-50 text-purple-600 border border-purple-200' : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700'}">
            ${r.bookmarked ? ICONS.bookmarkFill : ICONS.bookmark}
          </button>
        </div>

        <h3 class="font-display font-bold text-base text-slate-900 leading-snug mb-2">${escapeHtml(r.title)}</h3>
        <p class="text-sm text-slate-600 leading-relaxed line-clamp-2 mb-3">${escapeHtml(r.description)}</p>
        ${tags.length ? `<div class="flex flex-wrap gap-1.5 mb-4">${tags.map((t) => `<span class="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-[11px] text-slate-500">#${escapeHtml(t)}</span>`).join('')}</div>` : ''}

        <div class="mt-auto pt-3 border-t border-slate-100 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 mb-3.5">
          <span class="inline-flex items-center gap-1">${ICONS.book}<span>${escapeHtml(r.subject)}</span></span>
          <span class="inline-flex items-center gap-1">${ICONS.download}<span data-dl-count="${escapeHtml(r.id)}">${Number(r.downloads || 0).toLocaleString()}</span></span>
          <span>${escapeHtml(r.year || '')}</span>
          <span class="ml-auto text-[11px] text-slate-400">${escapeHtml(formatBytes(r.fileSize))}</span>
        </div>

        <div class="grid grid-cols-2 gap-2">
          <button type="button" data-preview-id="${escapeHtml(r.id)}" class="btn-secondary !py-2 !px-3 !text-xs">${ICONS.eye}<span>Preview</span></button>
          <a href="/api/resources/${encodeURIComponent(r.id)}/download" data-download-id="${escapeHtml(r.id)}" class="btn-primary !py-2 !px-3 !text-xs">${ICONS.download}<span>Download</span></a>
        </div>
        ${
          opts.allowDelete && r.isOwner
            ? `<button type="button" data-delete-id="${escapeHtml(r.id)}" class="mt-2 w-full inline-flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 transition-colors">${ICONS.trash}<span>Delete Upload</span></button>`
            : ''
        }
      </article>
    `;
  }

  async function openPreview(id) {
    try {
      const { resource: r } = await window.CampusAPI.get(`/api/resources/${encodeURIComponent(id)}`);
      const badge = getCategoryBadge(r.category);
      document.getElementById('preview-title').textContent = r.title;
      document.getElementById('preview-subtitle').textContent = `${r.subject} · ${r.branch} · Sem ${r.semester} · By ${r.authorName}`;

      const body = document.getElementById('preview-body');
      body.innerHTML = `
        <div class="flex flex-wrap gap-1.5">
          <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold border ${badge.cls}">${escapeHtml(badge.label)}</span>
          ${r.subType ? `<span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-100">${escapeHtml(r.subType)}</span>` : ''}
          ${r.language ? `<span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-100">${escapeHtml(r.language)}</span>` : ''}
          <span class="px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600">${escapeHtml(r.fileName)} (${escapeHtml(formatBytes(r.fileSize))})</span>
        </div>
        <p class="text-sm text-slate-700 leading-relaxed">${escapeHtml(r.description)}</p>
        ${
          r.previewPoints?.length
            ? `<div class="rounded-xl bg-slate-50 border border-slate-200 p-4">
                <h4 class="font-display font-bold text-sm text-slate-900 mb-2">${r.category === 'pyq' ? 'Sample Questions' : 'Key Highlights'}</h4>
                <ul class="list-disc pl-5 space-y-1.5 text-sm text-slate-600">${r.previewPoints.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}</ul>
              </div>`
            : ''
        }
        ${
          r.codeSnippet
            ? `<div class="rounded-xl overflow-hidden border border-slate-800">
                <div class="bg-slate-800 text-slate-300 px-4 py-2 flex items-center justify-between text-xs font-mono">
                  <span>${escapeHtml((r.language || 'code').toUpperCase())}</span>
                  <button type="button" id="preview-copy-code" class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-white transition-colors">${ICONS.copy}<span>Copy</span></button>
                </div>
                <pre class="bg-slate-900 text-slate-100 p-4 text-xs font-mono leading-relaxed overflow-x-auto"><code>${escapeHtml(r.codeSnippet)}</code></pre>
              </div>`
            : ''
        }
      `;

      document.getElementById('preview-copy-code')?.addEventListener('click', () => {
        navigator.clipboard?.writeText(r.codeSnippet)
          .then(() => showToast('Code copied to clipboard!', 'success'))
          .catch(() => showToast('Could not copy automatically.', 'error'));
      });

      document.getElementById('preview-footer').innerHTML = `
        <button type="button" data-bookmark-id="${escapeHtml(r.id)}" data-in-modal="1" class="btn-secondary !py-2">
          ${r.bookmarked ? ICONS.bookmarkFill : ICONS.bookmark}
          <span>${r.bookmarked ? 'Saved' : 'Save Bookmark'}</span>
        </button>
        <a href="/api/resources/${encodeURIComponent(r.id)}/download" data-download-id="${escapeHtml(r.id)}" class="btn-primary !py-2">${ICONS.download}<span>Download File</span></a>
      `;
      openModal('preview-modal');
    } catch (err) {
      showToast(err.message, 'error');
    }
  }

  function bindGlobalEvents() {
    document.addEventListener('click', async (e) => {
      if (e.target.closest('[data-open-upload]')) {
        e.preventDefault();
        openModal('upload-modal');
        return;
      }
      const closeBtn = e.target.closest('[data-close-modal]');
      if (closeBtn) {
        closeModal(closeBtn.dataset.closeModal);
        return;
      }
      if (e.target.classList.contains('modal-backdrop')) {
        closeModal(e.target.id);
        return;
      }
      const prevBtn = e.target.closest('[data-preview-id]');
      if (prevBtn) {
        openPreview(prevBtn.dataset.previewId);
        return;
      }
      const dlLink = e.target.closest('[data-download-id]');
      if (dlLink) {
        const id = dlLink.dataset.downloadId;
        showToast('Starting file download...', 'success');
        setTimeout(() => {
          document.querySelectorAll(`[data-dl-count="${id}"]`).forEach((el) => {
            const cur = Number(el.textContent.replace(/,/g, '')) || 0;
            el.textContent = (cur + 1).toLocaleString();
          });
        }, 400);
        return;
      }
      const bmBtn = e.target.closest('[data-bookmark-id]');
      if (bmBtn) {
        if (!currentUser) {
          showToast('Please sign in to save bookmarks to your dashboard.', 'info');
          return;
        }
        const id = bmBtn.dataset.bookmarkId;
        try {
          const { bookmarked } = await window.CampusAPI.post(`/api/bookmarks/${encodeURIComponent(id)}/toggle`);
          showToast(bookmarked ? 'Saved to Dashboard bookmarks!' : 'Removed from bookmarks.', 'info');
          document.querySelectorAll(`[data-bookmark-id="${id}"]`).forEach((b) => {
            if (b.dataset.inModal) {
              b.innerHTML = `${bookmarked ? ICONS.bookmarkFill : ICONS.bookmark}<span>${bookmarked ? 'Saved' : 'Save Bookmark'}</span>`;
            } else {
              b.innerHTML = bookmarked ? ICONS.bookmarkFill : ICONS.bookmark;
              b.className = `w-8 h-8 rounded-lg grid place-items-center shrink-0 transition-colors ${bookmarked ? 'bg-purple-50 text-purple-600 border border-purple-200' : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700'}`;
            }
          });
          window.dispatchEvent(new CustomEvent('campushub:bookmarks-changed'));
        } catch (err) {
          showToast(err.message, 'error');
        }
        return;
      }
      const delBtn = e.target.closest('[data-delete-id]');
      if (delBtn) {
        const id = delBtn.dataset.deleteId;
        if (!confirm('Delete this uploaded resource permanently?')) return;
        try {
          await window.CampusAPI.del(`/api/resources/${encodeURIComponent(id)}`);
          showToast('Resource deleted.', 'info');
          window.dispatchEvent(new CustomEvent('campushub:resources-changed'));
        } catch (err) {
          showToast(err.message, 'error');
        }
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop.is-open').forEach((m) => closeModal(m.id));
      }
    });
  }

  async function refreshUser() {
    try {
      const { user } = await window.CampusAPI.get('/api/auth/me');
      currentUser = user;
    } catch {
      currentUser = null;
    }
    renderHeader();
    return currentUser;
  }

  function init() {
    renderHeader();
    renderFooter();
    ensureOverlays();
    bindGlobalEvents();
    authReadyPromise = refreshUser();
  }

  return {
    ICONS, SUBJECTS, escapeHtml, formatBytes, showToast, openModal, closeModal,
    openPreview, renderResourceCard, refreshUser,
    getUser: () => currentUser,
    whenReady: () => authReadyPromise || Promise.resolve(currentUser),
    init
  };
})();

document.addEventListener('DOMContentLoaded', () => {
  window.CampusUI.init();
});
