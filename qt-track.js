// Anonymous page views for the guides, Bug library and info pages (the game in index.html tracks itself).
// Same random per-browser id as the game, so a reader who then plays counts as one visitor.
// No IP address, email or other personal data. Only the live site sends anything.
(function () {
  var URL_ = 'https://otfuymjeqoghridciiqm.supabase.co';
  var KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im90ZnV5bWplcW9naHJpZGNpaXFtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTI3NDYxNTIsImV4cCI6MjEwODMyMjE1Mn0.uK3WhRMTTQ8rGB1PXM3Umd6ruNjs0RLbuWkMu5PoS5Q';
  var HOSTS = ['quizzifytech.com', 'www.quizzifytech.com', 'mohitrazdan19.github.io'];
  var BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|headless|lighthouse|pagespeed|inspectiontool|google-read-aloud|mediapartners|embedly|quora link|vkshare|w3c_validator|phantomjs|puppeteer|playwright|selenium/i;
  try {
    if (HOSTS.indexOf(location.hostname) < 0 || navigator.webdriver || BOT.test(navigator.userAgent || '')) return;
    var v = localStorage.getItem('bugspot.vid');
    if (!v) { v = crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now(); localStorage.setItem('bugspot.vid', v); }
    var q = new URLSearchParams(location.search);
    var src = (q.get('src') || q.get('utm_source') || '').toLowerCase().replace(/[^a-z0-9_.-]/g, '').slice(0, 30);
    var ref = '';
    try { ref = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) { /* ignore */ }
    var props = { p: location.pathname.slice(0, 90) };
    if (src) props.src = src;
    fetch(URL_ + '/rest/v1/analytics_events', {
      method: 'POST', keepalive: true,
      headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ visitor: v, event: 'page_view', props: props, ref: (src || ref).slice(0, 200) || null }),
    }).catch(function () {});
  } catch (e) { /* stats must never break the page */ }
})();
