// ==UserScript==
// @name         autoclear-date
// @match        https://apps.eclaimlink.ae/eAuth/List.aspx*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(() => {
  const start = Date.now();
  let touched = false;
  const t = setInterval(() => {
    const el = document.getElementById('From');
    if (!el) return;
    if (!el.dataset.eaBound) {
      el.dataset.eaBound = '1';
      ['mousedown', 'keydown', 'change'].forEach(ev =>
        el.addEventListener(ev, () => (touched = true), { once: true }));
    }
    if (touched || Date.now() - start > 8000) return clearInterval(t);
    if (el.value) el.value = '';
  }, 50);
})();
