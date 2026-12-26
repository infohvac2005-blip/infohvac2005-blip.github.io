// Horizon customer tracking — original, privacy-light, no third-party cookies by default.
// What it does: captures campaign source (UTM), records product clicks / variant choices /
// enquiry actions in THIS browser, stamps every WhatsApp enquiry with a reference code,
// and can forward events to Abd's own endpoint / GA4 if he configures them below.
// It does NOT invent sales: AliExpress orders/commission are tracked in AliExpress Portals.
window.HZ_ANALYTICS = window.HZ_ANALYTICS || {
  endpoint: '',   // e.g. 'https://your-server.example/collect' — events POSTed via sendBeacon
  ga4: ''         // e.g. 'G-XXXXXXXXXX' — Abd's own GA4 Measurement ID (optional)
};
(function () {
  var KEY = 'hz_tracking_v1', MAX = 600;
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }
  function uid(p) { return p + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7); }
  var q = new URLSearchParams(location.search);
  var utm = {};
  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach(function (k) {
    if (q.get(k)) utm[k] = q.get(k).slice(0, 80);
  });
  var d = load();
  if (!d.visitor) d.visitor = uid('v');
  if (!d.firstTouch) d.firstTouch = { at: new Date().toISOString(), utm: utm, referrer: document.referrer || '', landing: location.pathname };
  if (Object.keys(utm).length) d.lastTouch = { at: new Date().toISOString(), utm: utm, referrer: document.referrer || '' };
  d.events = d.events || [];
  save(d);
  var session = uid('s');
  if (window.HZ_ANALYTICS.ga4) {
    var s = document.createElement('script'); s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(window.HZ_ANALYTICS.ga4);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date()); window.gtag('config', window.HZ_ANALYTICS.ga4);
  }
  function source() {
    var t = (d.lastTouch && d.lastTouch.utm) || (d.firstTouch && d.firstTouch.utm) || {};
    return [t.utm_source, t.utm_medium, t.utm_campaign].filter(Boolean).join('/') || (document.referrer ? 'referral' : 'direct');
  }
  function event(name, data) {
    data = data || {};
    var e = { at: new Date().toISOString(), name: name, session: session, visitor: d.visitor, source: source(), page: location.pathname + location.hash, data: data };
    d.events.push(e); if (d.events.length > MAX) d.events = d.events.slice(-MAX); save(d);
    if (window.HZ_ANALYTICS.endpoint && navigator.sendBeacon) {
      try { navigator.sendBeacon(window.HZ_ANALYTICS.endpoint, JSON.stringify(e)); } catch (err) {}
    }
    if (window.gtag) window.gtag('event', name, data);
    return e;
  }
  function ref() {
    var dt = new Date(), pad = function (n) { return String(n).padStart(2, '0'); };
    return 'HZ-' + dt.getFullYear() + pad(dt.getMonth() + 1) + pad(dt.getDate()) + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();
  }
  function stats() {
    var by = {}, products = {}, sources = {};
    d.events.forEach(function (e) {
      by[e.name] = (by[e.name] || 0) + 1;
      sources[e.source] = (sources[e.source] || 0) + 1;
      if (e.data && e.data.id) {
        var p = products[e.data.id] = products[e.data.id] || { id: e.data.id, name: e.data.name || '', views: 0, orderClicks: 0, enquiries: 0 };
        if (e.name === 'product_view') p.views++;
        if (e.name === 'order_click') p.orderClicks++;
        if (e.name === 'enquiry_whatsapp' || e.name === 'add_enquiry') p.enquiries++;
      }
    });
    return { total: d.events.length, by: by, sources: sources, products: Object.values(products).sort(function (a, b) { return (b.views + b.orderClicks + b.enquiries) - (a.views + a.orderClicks + a.enquiries); }), events: d.events.slice(-50).reverse(), firstTouch: d.firstTouch, lastTouch: d.lastTouch };
  }
  function download(name, text, type) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: type || 'text/plain;charset=utf-8' }));
    a.download = name; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 500);
  }
  function exportCSV() {
    var rows = [['at', 'event', 'source', 'product_id', 'product', 'variant', 'ref', 'page']];
    d.events.forEach(function (e) { rows.push([e.at, e.name, e.source, (e.data || {}).id || '', (e.data || {}).name || '', (e.data || {}).variant || '', (e.data || {}).ref || '', e.page]); });
    download('horizon-tracking.csv', rows.map(function (r) { return r.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(','); }).join('\n'), 'text/csv;charset=utf-8');
  }
  window.HZTrack = { event: event, ref: ref, source: source, stats: stats, exportCSV: exportCSV,
    exportJSON: function () { download('horizon-tracking.json', JSON.stringify(d, null, 2), 'application/json'); },
    clear: function () { d.events = []; save(d); } };
  event('page_view', { title: document.title });
})();
