// ==UserScript==
// @name         eClaimLink: quick eAuth
// @namespace    https://github.com/hck1996/tampermonkey-scripts
// @version      1.0.0
// @description  After login, skips welcome.aspx, opens eAuthorization and lands on eAuth List.aspx.
// @author       hck1996
// @homepageURL  https://github.com/hck1996/tampermonkey-scripts
// @match        https://www.eclaimlink.ae/*
// @match        https://apps.eclaimlink.ae/*
// @run-at       document-start
// @noframes
// @grant        none
// @updateURL    https://raw.githubusercontent.com/hck1996/tampermonkey-scripts/main/eclaims/eclaimlink-quick-eauth.user.js
// @downloadURL  https://raw.githubusercontent.com/hck1996/tampermonkey-scripts/main/eclaims/eclaimlink-quick-eauth.user.js
// ==/UserScript==

(() => {
  'use strict';
  const p = location.pathname.toLowerCase();

  if (location.hostname.startsWith('apps')) {
    // eAuth landing page reached from the portal -> go to the list
    if (p === '/eauth/pr.aspx' && document.referrer.includes('//www.')) location.replace('/eAuth/List.aspx');
  } else if (p === '/welcome.aspx') {
    console.log('[eAuth] welcome');
    window.stop();
    fetch('/applications.aspx').then(r => r.text()).then(t => {
      const f = document.createElement('form');
      f.method = 'post';
      f.action = '/applications.aspx';
      f.innerHTML = [...new DOMParser().parseFromString(t, 'text/html').querySelectorAll('input[type=hidden]')]
        .map(i => i.outerHTML).join('') +
        '<input name="ctl00$ContentPlaceHolder1$btneAuthorization" value="Login to eAuthorization system">';
      document.documentElement.append(f);
      f.submit();
    }).catch(() => location.replace('/applications.aspx'));
  }
})();
