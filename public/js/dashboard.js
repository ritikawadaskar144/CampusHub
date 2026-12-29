document.addEventListener('DOMContentLoaded', async () => {
  const { renderResourceCard, escapeHtml, showToast, openModal, closeModal, ICONS } = window.CampusUI;
  const gateEl = document.getElementById('dash-auth-gate');
  const contentEl = document.getElementById('dash-content');

  const user = await window.CampusUI.whenReady();
  if (!user) {
    gateEl.classList.remove('hidden');
    contentEl.classList.add('hidden');
    return;
  }

  gateEl.classList.add('hidden');
  contentEl.classList.remove('hidden');

  function renderProfile(u) {
    const initials = u.full_name.split(/\s+/).map((p) => p[0]).join('').slice(0, 2).toUpperCase();
    document.getElementById('dash-avatar').textContent = initials || 'ST';
    document.getElementById('dash-name').textContent = u.full_name;
    document.getElementById('dash-email').textContent = u.email;
    document.getElementById('dash-meta').textContent = `${u.branch} · Semester ${u.semester}${u.bio ? ` · ${u.bio}` : ''}`;
  }

  async function loadAll() {
    try {
      const [bmRes, upRes, dlRes, taskRes] = await Promise.all([
        window.CampusAPI.get('/api/bookmarks'),
        window.CampusAPI.get('/api/resources/my-uploads'),
        window.CampusAPI.get('/api/resources/my-downloads'),
        window.CampusAPI.get('/api/tasks')
      ]);

      const bookmarks = bmRes.resources || [];
      const uploads = upRes.resources || [];
      const downloads = dlRes.downloads || [];
      const tasks = taskRes.tasks || [];
      const done = tasks.filter((t) => t.done).length;
      const pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0;

      document.getElementById('stat-bm').textContent = bookmarks.length;
      document.getElementById('stat-up').textContent = uploads.length;
      document.getElementById('stat-dl').textContent = downloads.length;
      document.getElementById('stat-prog').textContent = `${pct}%`;

      document.getElementById('dash-bookmarks-grid').innerHTML = bookmarks.length
        ? bookmarks.map((r) => renderResourceCard(r)).join('')
        : `<div class="col-span-full rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 py-12 text-center">
            <h3 class="font-display font-bold text-slate-900 mb-1">No saved resources yet</h3>
            <p class="text-sm text-slate-500 mb-4">Click the bookmark icon on any note, PYQ, or programming file to save it here.</p>
            <a href="notes.html" class="btn-primary">Browse Study Notes</a>
          </div>`;

      document.getElementById('dash-uploads-grid').innerHTML = uploads.length
        ? uploads.map((r) => renderResourceCard(r, { allowDelete: true })).join('')
        : `<div class="col-span-full rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 py-12 text-center">
            <h3 class="font-display font-bold text-slate-900 mb-1">No uploads yet</h3>
            <p class="text-sm text-slate-500 mb-4">Share your class notes, PYQs, or lab files with the campus community.</p>
            <button type="button" data-open-upload class="btn-primary">${ICONS.upload}<span>Upload Your First File</span></button>
          </div>`;

      document.getElementById('dash-downloads-body').innerHTML = downloads.length
        ? downloads.map((d) => `
            <tr class="border-b border-slate-100 last:border-0">
              <td class="py-3.5 px-4 font-semibold text-slate-900">${escapeHtml(d.title)}</td>
              <td class="py-3.5 px-4"><span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700">${escapeHtml(d.category)}</span></td>
              <td class="py-3.5 px-4 text-slate-600">${escapeHtml(d.subject)}</td>
              <td class="py-3.5 px-4 text-slate-500 text-xs">${escapeHtml(new Date(d.downloaded_at + 'Z').toLocaleString())}</td>
            </tr>`).join('')
        : `<tr><td colspan="4" class="py-10 text-center text-sm text-slate-500">No downloads recorded yet.</td></tr>`;

      document.getElementById('task-progress-fill').style.width = `${pct}%`;
      document.getElementById('task-progress-label').textContent = `${done} of ${tasks.length} completed (${pct}%)`;
      document.getElementById('task-list').innerHTML = tasks.length
        ? tasks.map((t) => `
            <li class="flex items-center justify-between gap-3 rounded-xl border border-slate-200 px-4 py-3 ${t.done ? 'bg-slate-50 opacity-75' : 'bg-white'}">
              <label class="flex items-center gap-3 cursor-pointer flex-1 text-sm">
                <input type="checkbox" data-task-toggle="${escapeHtml(t.id)}" ${t.done ? 'checked' : ''} class="w-4 h-4 accent-blue-600 rounded">
                <span class="${t.done ? 'line-through text-slate-400' : 'text-slate-800'}">${escapeHtml(t.text)}</span>
              </label>
              <button type="button" data-task-delete="${escapeHtml(t.id)}" aria-label="Delete task" class="p-1.5 rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600">${ICONS.trash}</button>
            </li>`).join('')
        : `<p class="text-sm text-slate-500 text-center py-6">Your checklist is empty. Add a study goal above!</p>`;
    } catch (err) {
      showToast(err.message, 'error');
    }
  }

  const tabBtns = document.querySelectorAll('[data-dash-tab]');
  const tabPanels = document.querySelectorAll('[data-dash-panel]');
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.dashTab;
      tabBtns.forEach((b) => {
        const active = b.dataset.dashTab === target;
        b.className = active
          ? 'px-4 py-2.5 text-sm font-semibold border-b-2 border-blue-600 text-blue-700'
          : 'px-4 py-2.5 text-sm font-medium border-b-2 border-transparent text-slate-500 hover:text-blue-600';
      });
      tabPanels.forEach((p) => p.classList.toggle('hidden', p.dataset.dashPanel !== target));
    });
  });

  document.getElementById('task-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const input = document.getElementById('task-input');
    const text = input.value.trim();
    if (!text) return;
    try {
      await window.CampusAPI.post('/api/tasks', { text });
      input.value = '';
      showToast('Task added to your checklist!', 'success');
      loadAll();
    } catch (err) {
      showToast(err.message, 'error');
    }
  });

  document.getElementById('task-list')?.addEventListener('change', async (e) => {
    const id = e.target.dataset.taskToggle;
    if (!id) return;
    try {
      await window.CampusAPI.patch(`/api/tasks/${encodeURIComponent(id)}`, { done: e.target.checked });
      loadAll();
    } catch (err) {
      showToast(err.message, 'error');
    }
  });

  document.getElementById('task-list')?.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-task-delete]');
    if (!btn) return;
    try {
      await window.CampusAPI.del(`/api/tasks/${encodeURIComponent(btn.dataset.taskDelete)}`);
      loadAll();
    } catch (err) {
      showToast(err.message, 'error');
    }
  });

  document.getElementById('edit-profile-btn')?.addEventListener('click', () => {
    const u = window.CampusUI.getUser() || user;
    document.getElementById('prof-name').value = u.full_name;
    document.getElementById('prof-branch').value = u.branch;
    document.getElementById('prof-sem').value = String(u.semester);
    document.getElementById('prof-bio').value = u.bio || '';
    openModal('profile-modal');
  });

  document.getElementById('profile-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const { user: updated } = await window.CampusAPI.patch('/api/auth/profile', {
        fullName: document.getElementById('prof-name').value.trim(),
        branch: document.getElementById('prof-branch').value,
        semester: Number(document.getElementById('prof-sem').value),
        bio: document.getElementById('prof-bio').value.trim()
      });
      await window.CampusUI.refreshUser();
      renderProfile(updated);
      closeModal('profile-modal');
      showToast('Profile updated!', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    }
  });

  renderProfile(user);
  loadAll();
  window.addEventListener('campushub:resources-changed', loadAll);
  window.addEventListener('campushub:bookmarks-changed', loadAll);
});
