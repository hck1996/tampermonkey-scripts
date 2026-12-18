// ==UserScript==
// @name         Auto-set Authorization
// @match        https://apps.eclaimlink.ae/eAuth/PR.aspx
// @grant        none
// ==/UserScript==

new MutationObserver((_, obs) => {
    const el = document.getElementById('Type');
    if (el) {
        el.value = '2';
        el.dispatchEvent(new Event('change', { bubbles: true }));
        obs.disconnect();
    }
}).observe(document.body, { childList: true, subtree: true });
