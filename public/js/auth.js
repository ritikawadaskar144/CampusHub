document.addEventListener('DOMContentLoaded', async () => {
  const { showToast, escapeHtml } = window.CampusUI;
  const tabLogin = document.getElementById('tab-login');
  const tabRegister = document.getElementById('tab-register');
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');
  const errBox = document.getElementById('auth-error');

  function setError(msg) {
    errBox.textContent = msg || '';
    errBox.classList.toggle('hidden', !msg);
  }

  function setMode(mode) {
    const isLogin = mode === 'login';
    tabLogin.className = isLogin
      ? 'py-2.5 rounded-xl text-sm font-semibold bg-white text-blue-700 shadow-sm'
      : 'py-2.5 rounded-xl text-sm font-semibold text-slate-500 hover:text-slate-700';
    tabRegister.className = !isLogin
      ? 'py-2.5 rounded-xl text-sm font-semibold bg-white text-blue-700 shadow-sm'
      : 'py-2.5 rounded-xl text-sm font-semibold text-slate-500 hover:text-slate-700';
    loginForm.classList.toggle('hidden', !isLogin);
    registerForm.classList.toggle('hidden', isLogin);
    setError('');
  }

  tabLogin?.addEventListener('click', () => setMode('login'));
  tabRegister?.addEventListener('click', () => setMode('register'));

  document.querySelectorAll('[data-toggle-pw]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const inp = document.getElementById(btn.dataset.togglePw);
      if (!inp) return;
      const showing = inp.type === 'text';
      inp.type = showing ? 'password' : 'text';
      btn.textContent = showing ? 'Show' : 'Hide';
    });
  });

  const params = new URLSearchParams(window.location.search);
  const nextRaw = params.get('next') || 'dashboard.html';
  const safeNext = nextRaw.startsWith('/') && !nextRaw.startsWith('//') ? nextRaw : 'dashboard.html';

  const existing = await window.CampusUI.whenReady();
  if (existing) {
    const signedBox = document.getElementById('already-signed-in');
    if (signedBox) {
      signedBox.innerHTML = `Signed in as <strong>${escapeHtml(existing.full_name)}</strong> (${escapeHtml(existing.email)}). <a href="dashboard.html" class="underline font-semibold">Go to Dashboard &rarr;</a>`;
      signedBox.classList.remove('hidden');
    }
  }

  loginForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    setError('');
    const btn = loginForm.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Signing in...';
    try {
      await window.CampusAPI.post('/api/auth/login', {
        email: document.getElementById('login-email').value.trim(),
        password: document.getElementById('login-password').value
      });
      await window.CampusUI.refreshUser();
      showToast('Welcome back to CampusHub!', 'success');
      window.location.href = safeNext;
    } catch (err) {
      setError(err.message);
    } finally {
      btn.disabled = false;
      btn.textContent = 'Sign In';
    }
  });

  registerForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    setError('');
    const password = document.getElementById('reg-password').value;
    const confirmPw = document.getElementById('reg-confirm').value;
    if (password.length < 8) return setError('Password must be at least 8 characters long.');
    if (password !== confirmPw) return setError('Passwords do not match.');

    const btn = registerForm.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Creating account...';
    try {
      await window.CampusAPI.post('/api/auth/register', {
        fullName: document.getElementById('reg-name').value.trim(),
        email: document.getElementById('reg-email').value.trim(),
        branch: document.getElementById('reg-branch').value,
        semester: Number(document.getElementById('reg-sem').value),
        password
      });
      await window.CampusUI.refreshUser();
      showToast('Account created! Welcome to CampusHub.', 'success');
      window.location.href = safeNext;
    } catch (err) {
      setError(err.message);
    } finally {
      btn.disabled = false;
      btn.textContent = 'Create Student Account';
    }
  });

  if (location.hash === '#register') setMode('register');
});
