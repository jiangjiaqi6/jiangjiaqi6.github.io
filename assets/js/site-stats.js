(function () {
  'use strict';
  if (location.origin !== 'https://jiangjiaqi6.github.io') return;
  const endpoint = document.currentScript.dataset.endpoint;
  const pref = document.getElementById('stats-preferences');
  const key = 'jiaqi-analytics-v1';
  const disabled = navigator.globalPrivacyControl === true ||
    navigator.doNotTrack === '1' || window.doNotTrack === '1';
  if (!pref || disabled) return;

  let choice;
  try { choice = localStorage.getItem(key); } catch (_) { return; }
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
    if (choice !== 'yes' || document.prerendering) return;
    try { if (localStorage.getItem(key) !== 'yes') return; } catch (_) { return; }
    if (!paper && (counted || document.visibilityState !== 'visible')) return;
    if (!paper) counted = true;
    fetch(endpoint, {
      method: 'POST', mode: 'cors', keepalive: true, credentials: 'omit',
      referrerPolicy: 'origin', cache: 'no-store',
      body: JSON.stringify({consent: true, page: page, source: referringSite(), paper: paper || ''})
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
  window.addEventListener('storage', function (event) {
    if (event.key === key || event.key === null) {
      choice = event.newValue;
      if (notice) notice.remove();
      visit();
    }
  });
  let notice;
  function show() {
    if (notice) notice.remove();
    notice = document.createElement('aside');
    notice.setAttribute('aria-label', 'Optional site analytics');
    notice.id = 'stats-notice';
    notice.style.cssText = 'position:fixed;bottom:0;right:0;left:0;float:none;width:100%;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;box-sizing:border-box;margin:0;padding:10px 16px max(10px,env(safe-area-inset-bottom));background:#fff;color:#394851;border-top:1px solid #cedadd;box-shadow:0 -3px 12px #1933400d;font:14px/1.48 -apple-system,BlinkMacSystemFont,sans-serif;z-index:10000';
    notice.innerHTML = '<p style="margin:0 5px;text-align:center">Allow page view and paper click statistics? IP addresses are kept for 7 days. <a style="color:#146382" href="/terms/">Privacy details</a></p>';
    for (const value of ['no','yes']) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = value === 'yes' ? 'Allow' : 'Decline';
      button.style.cssText = 'cursor:pointer;border-radius:5px;background:white;color:#146382;border:1px solid #6997aa;font:inherit;padding:5px 15px;margin:0';
      if (choice === value) button.style.backgroundColor = '#e2eff5';
      button.onclick = function () {
        choice = value;
        try { localStorage.setItem(key, choice); } catch (_) { choice = 'no'; }
        notice.remove();
        visit();
      };
      notice.appendChild(button);
    }
    document.body.appendChild(notice);
  }
  pref.hidden = false;
  pref.onclick = show;
  if (!choice && page !== '/terms/') show();
  visit();
})();
