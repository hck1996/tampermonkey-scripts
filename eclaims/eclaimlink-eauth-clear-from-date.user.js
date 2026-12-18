// ==UserScript==
// @name         eClaimLink: Auto-clear From Date
// @namespace    https://github.com/hck1996/tampermonkey-scripts
// @version      1.0.0
// @description  On eAuth List.aspx, clears the From date field at page start. Stops as soon as you touch the field.
// @author       hck1996
// @homepageURL  https://github.com/hck1996/tampermonkey-scripts
// @match        https://apps.eclaimlink.ae/eAuth/List.aspx*
// @run-at       document-start
// @noframes
// @grant        none
// @updateURL    https://raw.githubusercontent.com/hck1996/tampermonkey-scripts/main/eclaims/eclaimlink-eauth-clear-from-date.user.js
// @downloadURL  https://raw.githubusercontent.com/hck1996/tampermonkey-scripts/main/eclaims/eclaimlink-eauth-clear-from-date.user.js
// ==/UserScript==

(() => {
  'use strict';
  const start = Date.now();
  let touched = false;

  const t = setInterval(() => {
    if (touched || Date.now() - start > 8000) return clearInterval(t);
    const el = document.getElementById('From');
    if (!el) return;
    if (!el.dataset.eaBound) {
      el.dataset.eaBound = '1';
      ['mousedown', 'keydown', 'change'].forEach(ev =>
        el.addEventListener(ev, () => (touched = true), { once: true }));
    }
    if (el.value) el.value = '';
  }, 50);
})();
