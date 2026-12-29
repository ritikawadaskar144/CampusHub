window.CampusAPI = (function () {
  async function request(path, options = {}) {
    const isForm = options.body instanceof FormData;
    const headers = isForm ? { ...(options.headers || {}) } : { 'Content-Type': 'application/json', ...(options.headers || {}) };
    const fetchOpts = { credentials: 'include', ...options, headers };
    if (options.body && !isForm && typeof options.body !== 'string') {
      fetchOpts.body = JSON.stringify(options.body);
    }

    const res = await fetch(path, fetchOpts);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = new Error(data.error || `Request failed (${res.status})`);
      err.status = res.status;
      err.data = data;
      throw err;
    }
    return data;
  }

  return {
    get: (path) => request(path, { method: 'GET' }),
    post: (path, body) => request(path, { method: 'POST', body }),
    patch: (path, body) => request(path, { method: 'PATCH', body }),
    del: (path) => request(path, { method: 'DELETE' }),
    upload: (path, formData) => request(path, { method: 'POST', body: formData })
  };
})();
