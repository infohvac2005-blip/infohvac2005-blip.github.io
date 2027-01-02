/* Visitor counter — free Abacus API, no signup. Counts once per browser session. */
(function () {
  var NS = "diamond-horizon-vc-8f3k2x9q";
  var API = "https://abacus.jasoncameron.dev";
  var path = location.pathname.replace(/index\.html$/, "");
  var group = path.split("/").filter(Boolean)[0] || "home";
  var pageKey = "page-" + group.replace(/[^a-z0-9-]/gi, "-").toLowerCase();
  var ar = (document.documentElement.lang || "").toLowerCase().indexOf("ar") === 0 ||
           document.documentElement.dir === "rtl";
  function counted(k) {
    try {
      if (sessionStorage.getItem("vc-" + k)) return true;
      sessionStorage.setItem("vc-" + k, "1");
    } catch (e) {}
    return false;
  }
  function req(action, key) {
    return fetch(API + "/" + action + "/" + NS + "/" + key)
      .then(function (r) { return r.json(); })
      .then(function (d) { return d && typeof d.value === "number" ? d.value : null; })
      .catch(function () { return null; });
  }
  function show(total, page) {
    if (total === null && page === null) return;
    var el = document.createElement("div");
    el.id = "visitor-counter";
    el.setAttribute("dir", ar ? "rtl" : "ltr");
    el.style.cssText = "display:flex;justify-content:center;padding:14px 10px 22px;font-family:system-ui,Arial,sans-serif";
    var pill = document.createElement("span");
    pill.style.cssText = "background:#eef6ff;color:#14508c;border:1px solid #bcd8f5;border-radius:999px;padding:6px 16px;font-size:14px;font-weight:600;box-shadow:0 1px 4px rgba(20,80,140,.12)";
    var label = ar ? "الزوار" : "Visitors";
    var here = ar ? "هذه الصفحة" : "this page";
    pill.textContent = "👥 " + label + ": " + (total === null ? "—" : total.toLocaleString()) +
      (page === null ? "" : "  ·  " + here + ": " + page.toLocaleString());
    el.appendChild(pill);
    document.body.appendChild(el);
  }
  var totalAction = counted("total") ? "get" : "hit";
  var pageAction = counted(pageKey) ? "get" : "hit";
  Promise.all([req(totalAction, "total"), req(pageAction, pageKey)])
    .then(function (v) { show(v[0], v[1]); });
})();
