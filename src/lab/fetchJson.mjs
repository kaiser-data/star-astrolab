// Download JSON without waiting forever on a connection that went silent.
//
// The limit is on silence, not on total time: a slow phone that keeps receiving
// data is never cut off. A retry asks for a connection of its own, because files
// on one connection freeze together: `credentials: 'omit'` keeps the browser from
// reusing the old one, and `cache: 'reload'` from waiting for the frozen copy.

const OWN_CONNECTION = { cache: 'reload', credentials: 'omit' };

export async function fetchJson(url, { idleMs = 8000, attempts = 3, fresh = false, onRetry = () => {} } = {}) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      return await download(url, fresh || attempt > 1 ? OWN_CONNECTION : {}, idleMs);
    } catch (err) {
      // 4xx: the file is missing, and asking again will not help.
      if (attempt >= attempts || err.status < 500) throw err;
      onRetry(attempt + 1);
    }
  }
}

async function download(url, options, idleMs) {
  const controller = new AbortController();
  let timer;
  const stillAlive = () => {
    clearTimeout(timer);
    timer = setTimeout(() => controller.abort(new Error('the download stopped')), idleMs);
  };
  stillAlive();
  try {
    const r = await fetch(url, { ...options, signal: controller.signal });
    if (!r.ok) throw Object.assign(new Error(`HTTP ${r.status}`), { status: r.status });
    const chunks = [];
    const reader = r.body.getReader();
    for (;;) {
      stillAlive();
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value);
    }
    return JSON.parse(await new Blob(chunks).text());
  } finally {
    clearTimeout(timer);
  }
}
