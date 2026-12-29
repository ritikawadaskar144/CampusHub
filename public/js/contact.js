document.addEventListener('DOMContentLoaded', () => {
  const { showToast, escapeHtml } = window.CampusUI;

  const form = document.getElementById('contact-form');
  const box = document.getElementById('contact-box');
  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Sending...';
    try {
      const payload = {
        name: document.getElementById('ct-name').value.trim(),
        email: document.getElementById('ct-email').value.trim(),
        subject: document.getElementById('ct-subject').value.trim(),
        message: document.getElementById('ct-message').value.trim()
      };
      await window.CampusAPI.post('/api/contact', payload);
      box.innerHTML = `
        <div class="text-center py-8 px-4">
          <div class="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 grid place-items-center mx-auto mb-4">
            <svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <h3 class="font-display font-bold text-xl text-slate-900 mb-2">Message Saved!</h3>
          <p class="text-sm text-slate-600 max-w-md mx-auto mb-6">Thanks, <strong>${escapeHtml(payload.name)}</strong>! Your inquiry has been stored in the CampusHub SQLite database.</p>
          <a href="contact.html" class="btn-secondary">Send Another Message</a>
        </div>
      `;
      showToast('Message sent successfully!', 'success');
    } catch (err) {
      showToast(err.message, 'error');
      btn.disabled = false;
      btn.textContent = 'Send Message';
    }
  });

  document.querySelectorAll('[data-faq-trigger]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const content = trigger.nextElementSibling;
      const icon = trigger.querySelector('svg');
      const open = !content.classList.contains('hidden');
      content.classList.toggle('hidden', open);
      icon?.classList.toggle('rotate-180', !open);
      trigger.setAttribute('aria-expanded', String(!open));
    });
  });
});
