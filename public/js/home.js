document.addEventListener('DOMContentLoaded', () => {
  const { renderResourceCard, escapeHtml, openPreview } = window.CampusUI;

  async function loadStats() {
    try {
      const s = await window.CampusAPI.get('/api/resources/stats');
      const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
      set('stat-notes', `${s.notes}+`);
      set('stat-pyq', `${s.pyq}+`);
      set('stat-practicals', `${s.practicals}+`);
      set('stat-programming', `${s.programming}+`);
      set('stat-downloads', `${Number(s.totalDownloads || 0).toLocaleString()}+`);
    } catch {}
  }

  async function loadFeatured() {
    const grid = document.getElementById('featured-grid');
    if (!grid) return;
    try {
      const { resources } = await window.CampusAPI.get('/api/resources?featured=1&limit=6');
      grid.innerHTML = resources.length
        ? resources.map((r) => renderResourceCard(r)).join('')
        : `<p class="col-span-full text-center text-sm text-slate-500 py-8">No featured resources yet.</p>`;
    } catch (err) {
      grid.innerHTML = `<p class="col-span-full text-center text-sm text-rose-600 py-8">${escapeHtml(err.message)}</p>`;
    }
  }

  const form = document.getElementById('hero-search-form');
  const input = document.getElementById('hero-search-input');
  const dropdown = document.getElementById('hero-search-dropdown');
  let timer = null;

  input?.addEventListener('input', () => {
    clearTimeout(timer);
    const q = input.value.trim();
    if (!q) {
      dropdown.classList.add('hidden');
      dropdown.innerHTML = '';
      return;
    }
    timer = setTimeout(async () => {
      try {
        const { resources } = await window.CampusAPI.get(`/api/resources?q=${encodeURIComponent(q)}&limit=6`);
        if (!resources.length) {
          dropdown.innerHTML = `<div class="px-4 py-3 text-sm text-slate-500">No resources found for "${escapeHtml(q)}".</div>`;
        } else {
          dropdown.innerHTML =
            resources.map((r) => `
              <button type="button" data-search-preview="${escapeHtml(r.id)}" class="w-full text-left px-4 py-3 flex items-center justify-between gap-3 border-b border-slate-100 hover:bg-blue-50 transition-colors">
                <div class="min-w-0">
                  <div class="text-sm font-semibold text-slate-900 truncate">${escapeHtml(r.title)}</div>
                  <div class="text-xs text-slate-500">${escapeHtml(r.subject)} &middot; ${escapeHtml(r.branch)} &middot; Sem ${escapeHtml(r.semester)}</div>
                </div>
                <span class="shrink-0 text-[11px] font-semibold uppercase px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">${escapeHtml(r.category)}</span>
              </button>`).join('') +
            `<a href="notes.html?q=${encodeURIComponent(q)}" class="block px-4 py-2.5 text-xs font-semibold text-blue-700 bg-slate-50 hover:bg-blue-50">Search all study notes for "${escapeHtml(q)}" &rarr;</a>`;
        }
        dropdown.classList.remove('hidden');
      } catch {
        dropdown.classList.add('hidden');
      }
    }, 200);
  });

  dropdown?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-search-preview]');
    if (btn) {
      openPreview(btn.dataset.searchPreview);
      dropdown.classList.add('hidden');
    }
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('#hero-search-wrap')) dropdown?.classList.add('hidden');
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = input.value.trim();
    window.location.href = q ? `notes.html?q=${encodeURIComponent(q)}` : 'notes.html';
  });

  loadStats();
  loadFeatured();
  window.addEventListener('campushub:resources-changed', () => { loadStats(); loadFeatured(); });
  window.addEventListener('campushub:auth-changed', loadFeatured);
});
