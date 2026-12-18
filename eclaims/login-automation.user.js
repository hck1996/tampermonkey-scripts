// ==UserScript==
// @name         eClaimLink quick eAuth
// @match        https://www.eclaimlink.ae/*
// @match        https://apps.eclaimlink.ae/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(() => {
  const p = location.pathname.toLowerCase();
  if (location.hostname.startsWith('apps')) {
    if (p === '/eauth/pr.aspx' && document.referrer.includes('www.eclaimlink.ae')) location.replace('/eAuth/List.aspx');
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
