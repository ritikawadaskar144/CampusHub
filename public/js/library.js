document.addEventListener('DOMContentLoaded', () => {
  const category = document.body.dataset.libraryCategory;
  if (!category) return;

  const { renderResourceCard, escapeHtml, SUBJECTS, ICONS } = window.CampusUI;
  const grid = document.getElementById('library-grid');
  const countEl = document.getElementById('results-count');
  const searchEl = document.getElementById('filter-search');
  const branchEl = document.getElementById('filter-branch');
  const semEl = document.getElementById('filter-semester');
  const extraEl = document.getElementById('filter-extra');
  const sortEl = document.getElementById('filter-sort');
  const resetBtn = document.getElementById('filter-reset');
  const pillsWrap = document.getElementById('quick-pills');
  let activePill = 'All';

  function initFilters() {
    if (extraEl) {
      if (category === 'notes') {
        extraEl.innerHTML = `<option value="">All Subjects</option>` + SUBJECTS.filter((s) => s !== 'Other').map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join('');
      } else if (category === 'pyq') {
        extraEl.innerHTML = `<option value="">All Years</option><option value="2026">2026</option><option value="2025">2025</option><option value="2024">2024</option><option value="2023">2023</option>`;
      } else if (category === 'practicals') {
        extraEl.innerHTML = `<option value="">All Types</option><option value="Lab Manual">Lab Manuals</option><option value="Assignment">Assignments</option>`;
      } else if (category === 'programming') {
        extraEl.innerHTML = `<option value="">All Languages</option><option value="C">C</option><option value="C++">C++</option><option value="Java">Java</option><option value="Python">Python</option><option value="Web Development">Web Development</option>`;
      }
    }

    if (pillsWrap) {
      const pillSets = {
        notes: ['All', 'DSA', 'Operating Systems', 'DBMS', 'Computer Networks', 'Mathematics', 'Digital Electronics'],
        pyq: ['All', 'End-Sem', 'Mid-Sem', '2025', '2024', '2023'],
        practicals: ['All', 'Lab Manual', 'Assignment'],
        programming: ['All', 'C', 'C++', 'Java', 'Python', 'Web Development']
      };
      const items = pillSets[category] || ['All'];
      pillsWrap.innerHTML = items.map((label, i) => `<button type="button" data-pill="${escapeHtml(label)}" class="pill-btn ${i === 0 ? 'pill-btn-active' : ''}">${escapeHtml(label)}</button>`).join('');
    }

    const params = new URLSearchParams(window.location.search);
    if (params.get('q') && searchEl) searchEl.value = params.get('q');
    if (params.get('branch') && branchEl) branchEl.value = params.get('branch');
    if (params.get('sem') && semEl) semEl.value = params.get('sem');
    if (params.get('subject') && extraEl && category === 'notes') extraEl.value = params.get('subject');
    if (params.get('year') && extraEl && category === 'pyq') extraEl.value = params.get('year');
    if (params.get('lang') && extraEl && category === 'programming') {
      extraEl.value = params.get('lang');
      activePill = params.get('lang');
      syncPillStyles();
    }
  }

  function syncPillStyles() {
    pillsWrap?.querySelectorAll('.pill-btn').forEach((btn) => {
      btn.classList.toggle('pill-btn-active', btn.dataset.pill === activePill);
    });
  }

  async function loadResources() {
    const qs = new URLSearchParams({ category });
    if (searchEl?.value.trim()) qs.set('q', searchEl.value.trim());
    if (branchEl?.value) qs.set('branch', branchEl.value);
    if (semEl?.value) qs.set('semester', semEl.value);
    if (sortEl?.value) qs.set('sort', sortEl.value);

    const extra = extraEl?.value || '';
    if (extra) {
      if (category === 'notes') qs.set('subject', extra);
      if (category === 'pyq') qs.set('year', extra);
      if (category === 'practicals') qs.set('subType', extra);
      if (category === 'programming') qs.set('language', extra);
    }
    if (activePill && activePill !== 'All') {
      if (category === 'notes') qs.set('subject', activePill);
      if (category === 'pyq') {
        if (/^\d{4}$/.test(activePill)) qs.set('year', activePill);
        else qs.set('subType', activePill);
      }
      if (category === 'practicals') qs.set('subType', activePill);
      if (category === 'programming') qs.set('language', activePill);
    }

    try {
      const { resources } = await window.CampusAPI.get(`/api/resources?${qs.toString()}`);
      if (countEl) countEl.innerHTML = `Showing <strong class="text-slate-900">${resources.length}</strong> resource${resources.length === 1 ? '' : 's'}`;
      if (!resources.length) {
        grid.innerHTML = `
          <div class="col-span-full rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 py-14 px-6 text-center">
            <h3 class="font-display font-bold text-lg text-slate-900 mb-1">No matching resources found</h3>
            <p class="text-sm text-slate-500 max-w-md mx-auto mb-5">Try adjusting your filters or upload a helpful resource for your classmates.</p>
            <div class="flex items-center justify-center gap-2.5 flex-wrap">
              <button type="button" id="empty-reset-btn" class="btn-secondary">Reset Filters</button>
              <button type="button" data-open-upload class="btn-primary">${ICONS.upload}<span>Upload Resource</span></button>
            </div>
          </div>`;
        document.getElementById('empty-reset-btn')?.addEventListener('click', resetAll);
        return;
      }
      grid.innerHTML = resources.map((r) => renderResourceCard(r, { allowDelete: true })).join('');
    } catch (err) {
      grid.innerHTML = `<div class="col-span-full text-center text-sm text-rose-600 py-10">${escapeHtml(err.message)}</div>`;
    }
  }

  function resetAll() {
    if (searchEl) searchEl.value = '';
    if (branchEl) branchEl.value = '';
    if (semEl) semEl.value = '';
    if (extraEl) extraEl.value = '';
    if (sortEl) sortEl.value = 'popular';
    activePill = 'All';
    syncPillStyles();
    loadResources();
  }

  initFilters();
  loadResources();

  let timer;
  searchEl?.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(loadResources, 200); });
  [branchEl, semEl, extraEl, sortEl].forEach((el) => el?.addEventListener('change', loadResources));
  resetBtn?.addEventListener('click', resetAll);
  pillsWrap?.addEventListener('click', (e) => {
    const btn = e.target.closest('.pill-btn');
    if (!btn) return;
    activePill = btn.dataset.pill;
    if (extraEl && activePill === 'All') extraEl.value = '';
    syncPillStyles();
    loadResources();
  });

  window.addEventListener('campushub:resources-changed', loadResources);
  window.addEventListener('campushub:auth-changed', loadResources);
});
