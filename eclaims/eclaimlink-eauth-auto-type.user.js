// ==UserScript==
// @name         eClaimLink: Auto-set Authorization Type
// @namespace    https://github.com/hck1996/tampermonkey-scripts
// @version      1.0.0
// @description  On eAuth PR.aspx, automatically sets the Type dropdown to 2.
// @author       hck1996
// @homepageURL  https://github.com/hck1996/tampermonkey-scripts
// @match        https://apps.eclaimlink.ae/eAuth/PR.aspx*
// @run-at       document-start
// @noframes
// @grant        none
// @updateURL    https://raw.githubusercontent.com/hck1996/tampermonkey-scripts/main/eclaims/eclaimlink-eauth-auto-type.user.js
// @downloadURL  https://raw.githubusercontent.com/hck1996/tampermonkey-scripts/main/eclaims/eclaimlink-eauth-auto-type.user.js
// ==/UserScript==

(() => {
  'use strict';
  const VALUE = '2';

  const apply = () => {
    const el = document.getElementById('Type');
    if (!el || !el.querySelector(`option[value="${VALUE}"]`)) return false;
    if (el.value !== VALUE) {
      el.value = VALUE;
      el.dispatchEvent(new Event('change', { bubbles: true }));
    }
    return true;
  };

  if (apply()) return;
  const obs = new MutationObserver(() => apply() && obs.disconnect());
  obs.observe(document.documentElement, { childList: true, subtree: true });
  setTimeout(() => obs.disconnect(), 15000);
})();
