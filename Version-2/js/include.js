(async () => {
  for (const el of document.querySelectorAll('[data-include]')) {
    try {
      const url = el.dataset.include;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status} — ${url}`);
      el.outerHTML = await res.text();
    } catch (e) {
      console.error('[include.js]', e.message);
    }
  }
  document.dispatchEvent(new Event('includes:loaded'));
})();