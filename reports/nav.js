/* Adds previous / next report links to a report page, using reports/manifest.js. */
(function () {
  var list = (window.STOCKRISK_REPORTS || []).slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });
  var here = location.pathname.split("/").pop();
  var i = -1;
  list.forEach(function (r, k) { if (r.file.split("/").pop() === here) i = k; });
  var box = document.getElementById("report-pager");
  if (!box || i < 0) return;
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function link(r, cls, label) {
    if (!r) return '<span class="' + cls + ' none"></span>';
    return '<a class="' + cls + '" href="' + esc(r.file.split("/").pop()) + '"><small>' + (cls === "next" ? esc(r.date) + " · " + label : label + " · " + esc(r.date)) + "</small>" + esc(r.title) + "</a>";
  }
  box.innerHTML = link(list[i + 1], "prev", "← 前一篇") + link(list[i - 1], "next", "下一篇 →");
})();
