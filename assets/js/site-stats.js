(function () {
  'use strict';
  if (location.origin !== 'https://jiangjiaqi6.github.io') return;
  const endpoint = document.currentScript.dataset.endpoint;
  const pref = document.getElementById('stats-preferences');
  const key = 'jiaqi-analytics-v1';
  const disabled = navigator.globalPrivacyControl === true ||
    navigator.doNotTrack === '1' || window.doNotTrack === '1';
  if (!pref || disabled) return;

  function preference() {
    try { return localStorage.getItem(key); } catch (_) { return 'no'; }
  }
  const pages = ['/', '/cv/', '/publications/', '/terms/', '/sitemap/', '/teaching/', '/talks/', '/portfolio/', '/404.html'];
  const page = pages.includes(location.pathname) ? location.pathname : '其他页面';
  function referringSite() {
    if (!document.referrer) return '直接或未知';
    let host;
    try { host = new URL(document.referrer).hostname; } catch (_) { return '直接或未知'; }
    if (host === location.hostname) return '站内';
    if (/^scholar\.google\.(?:com|[a-z]{2}|(?:com|co)\.[a-z]{2})$/.test(host)) return 'Google Scholar';
    if (/^(?:www\.)?google\.(?:com|[a-z]{2}|(?:com|co)\.[a-z]{2})$/.test(host)) return 'Google';
    if (/(^|\.)github\.com$/.test(host)) return 'GitHub';
    if (/(^|\.)bing\.com$/.test(host)) return 'Bing';
    if (/(^|\.)baidu\.com$/.test(host)) return '百度';
    return '其他网站';
  }
  let counted = false;
  function send(paper) {
    const choice = preference();
    if (choice === 'no' || document.prerendering) return;
    if (!paper && (counted || document.visibilityState !== 'visible')) return;
    if (!paper) counted = true;
    fetch(endpoint, {
      method: 'POST', mode: 'cors', keepalive: true, credentials: 'omit',
      referrerPolicy: 'origin', cache: 'no-store',
      body: JSON.stringify({
        version: 2, page: page, source: referringSite(), paper: paper || '',
        mode: choice === 'yes' ? 'enabled' : 'default'
      })
    }).catch(function () {});
  }
  function visit() { send(''); }
  function click(event) {
    if (!event.isTrusted || event.button > 1) return;
    const a = event.target.closest('a.paper-title');
    const paper = a && a.closest('.paper-list li[id]');
    if (paper) send(paper.id);
  }
  document.addEventListener('click', click, true);
  document.addEventListener('auxclick', click, true);
  document.addEventListener('visibilitychange', visit);
  function updateButton() {
    pref.textContent = preference() === 'no' ? 'Turn on analytics' : 'Turn off analytics';
  }
  pref.addEventListener('click', function () {
    try {
      localStorage.setItem(key, preference() === 'no' ? 'yes' : 'no');
    } catch (_) {
      pref.textContent = 'Analytics off (storage unavailable)';
      pref.disabled = true;
      return;
    }
    updateButton();
    visit();
  });
  window.addEventListener('storage', function (event) {
    if (event.key === key || event.key === null) updateButton();
  });
  window.addEventListener('pageshow', updateButton);
  updateButton();
  pref.hidden = false;
  visit();
})();
