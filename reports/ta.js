/*
 * StockRisk 技術面圖表
 * Reads <script type="application/json" id="ta-data"> and draws charts into
 * <div id="ta-charts">. Only plots values given in the JSON (all from sources);
 * it never computes an indicator. Any value set to null is shown as 未取得.
 *
 * JSON shape:
 * {
 *   "asOf": "12/9",
 *   "close": 38633.29,
 *   "levels": [ { "label": "5 日線", "value": 39900.59, "kind": "ma" }, ... ]
 *              kind: "ma" | "support" | "resist" | "ref"
 *   "rsi":  { "value": 40.94, "prev": 41.94 },
 *   "kd":   { "k": 35.02, "d": 52.75 },
 *   "macd": { "dif": -1041.28, "dea": -1189.11, "hist": 147.82, "histPrev": 233.96 },
 *   "futures": { "net": -97463, "change": -378 },
 *   "unavailable": ["年線（240 日）"]
 * }
 */
(function () {
  var host = document.getElementById('ta-charts');
  var src = document.getElementById('ta-data');
  if (!host || !src) return;
  var d;
  try { d = JSON.parse(src.textContent); } catch (e) { return; }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function num(v, dp) {
    if (v == null || isNaN(v)) return '未取得';
    var s = Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: dp || 0, maximumFractionDigits: dp || 0 });
    return (v < 0 ? '−' : '') + s;
  }
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function edge(x) { return x < 15 ? ' edge-l' : (x > 85 ? ' edge-r' : ''); }
  function has(v) { return v != null && !isNaN(v); }
  function na(title) {
    return '<div class="ta-panel"><div class="ta-title">' + esc(title) + '</div><div class="ta-na">來源未提供，未取得</div></div>';
  }

  var out = [];

  /* 1. 價位地圖：各關鍵價位相對收盤的位置 */
  if (has(d.close) && d.levels && d.levels.length) {
    var lv = d.levels.filter(function (l) { return has(l.value); }).slice();
    lv.push({ label: d.asOf + ' 收盤', value: d.close, kind: 'close' });
    lv.sort(function (a, b) { return b.value - a.value; });
    // Scale: keep levels within ±7% of close on the track; farther ones pin to the edge.
    var lim = d.close * 0.07;
    var inRange = lv.filter(function (l) { return Math.abs(l.value - d.close) <= lim; });
    var lo = Math.min.apply(null, inRange.map(function (l) { return l.value; }));
    var hi = Math.max.apply(null, inRange.map(function (l) { return l.value; }));
    var pad = (hi - lo) * 0.08 || d.close * 0.01;
    lo -= pad; hi += pad;
    var pos = function (v) { return clamp((v - lo) / (hi - lo) * 100, 0, 100); };
    var closeX = pos(d.close);
    var kindName = { ma: '均線', support: '支撐', resist: '壓力', ref: '參考', close: '收盤' };
    var rows = lv.map(function (l) {
      var off = Math.abs(l.value - d.close) > lim;
      var x = pos(l.value);
      var arrow = off ? (l.value > d.close ? '<span class="ta-off r">圖外 →</span>' : '<span class="ta-off l">← 圖外</span>') : '';
      return '<div class="ta-row k-' + l.kind + '">' +
        '<div class="ta-lab">' + esc(l.label) + '</div>' +
        '<div class="ta-track" title="' + esc(kindName[l.kind] || '') + '：' + esc(l.label) + ' ' + num(l.value, 2) + '">' +
          '<span class="ta-close-line" style="left:' + closeX + '%"></span>' +
          '<span class="ta-dot" style="left:' + x + '%"></span>' + arrow +
        '</div>' +
        '<div class="ta-val">' + num(l.value, 2) + '</div></div>';
    }).join('');
    out.push('<div class="ta-panel ta-wide"><div class="ta-title">關鍵價位地圖（依價位由高至低）</div>' +
      '<div class="ta-legend"><span class="lg k-close">收盤</span><span class="lg k-ma">均線</span><span class="lg k-resist">壓力</span><span class="lg k-support">支撐</span><span class="lg k-ref">參考價位（如夜盤）</span></div>' +
      '<div class="ta-ladder">' + rows + '</div>' +
      '<div class="ta-note">直線為 ' + esc(d.asOf) + ' 收盤位置；超出收盤 ±7% 的價位釘在圖邊，數值見右欄。</div></div>');
  }

  /* 0–100 量表（RSI、KD） */
  function gauge(title, marks, zones, note) {
    var z = zones.map(function (zz) {
      return '<span class="ta-zone ' + zz.cls + '" style="left:' + zz.from + '%;width:' + (zz.to - zz.from) + '%"><em>' + esc(zz.name) + '</em></span>';
    }).join('');
    var m = marks.map(function (mk, i) {
      return '<span class="ta-mark ' + mk.cls + (i % 2 ? ' below' : '') + edge(mk.v) + '" style="left:' + clamp(mk.v, 0, 100) + '%" title="' + esc(mk.name) + ' ' + mk.v.toFixed(2) + '">' +
        '<b>' + esc(mk.name) + ' ' + mk.v.toFixed(2) + '</b></span>';
    }).join('');
    return '<div class="ta-panel"><div class="ta-title">' + esc(title) + '</div>' +
      '<div class="ta-gauge">' + z + m + '</div>' +
      '<div class="ta-scale"><span>0</span><span>100</span></div>' +
      (note ? '<div class="ta-note">' + note + '</div>' : '') + '</div>';
  }

  if (d.rsi && has(d.rsi.value)) {
    var rm = [{ name: '今', v: d.rsi.value, cls: 'm-now' }];
    if (has(d.rsi.prev)) rm.push({ name: '前日', v: d.rsi.prev, cls: 'm-prev' });
    out.push(gauge('RSI(14)', rm,
      [{ from: 0, to: 30, cls: 'z-low', name: '超賣' }, { from: 70, to: 100, cls: 'z-high', name: '超買' }],
      '30 以下為超賣、70 以上為超買'));
  } else out.push(na('RSI(14)'));

  if (d.kd && has(d.kd.k) && has(d.kd.d)) {
    out.push(gauge('KD 指標', [{ name: 'K', v: d.kd.k, cls: 'm-now' }, { name: 'D', v: d.kd.d, cls: 'm-prev' }],
      [{ from: 0, to: 20, cls: 'z-low', name: '超賣' }, { from: 80, to: 100, cls: 'z-high', name: '超買' }],
      d.kd.k < d.kd.d ? 'K 在 D 之下：短線偏弱' : 'K 在 D 之上：短線偏強'));
  } else out.push(na('KD 指標'));

  /* MACD：DIF／DEA 相對零軸，與柱狀體前後兩日 */
  var mc = d.macd || {};
  if (has(mc.dif) && has(mc.dea)) {
    var ext = Math.max(Math.abs(mc.dif), Math.abs(mc.dea)) * 1.25;
    var p = function (v) { return clamp((v + ext) / (2 * ext) * 100, 0, 100); };
    var line = '<div class="ta-gauge ta-zero">' +
      '<span class="ta-zero-line" style="left:50%"><em>0</em></span>' +
      '<span class="ta-mark m-now' + edge(p(mc.dif)) + '" style="left:' + p(mc.dif) + '%" title="DIF ' + num(mc.dif, 2) + '"><b>DIF ' + num(mc.dif, 2) + '</b></span>' +
      '<span class="ta-mark m-prev below' + edge(p(mc.dea)) + '" style="left:' + p(mc.dea) + '%" title="DEA ' + num(mc.dea, 2) + '"><b>DEA ' + num(mc.dea, 2) + '</b></span>' +
      '</div>';
    var bars = '';
    if (has(mc.hist)) {
      var hs = [{ n: '前日', v: mc.histPrev }, { n: '今', v: mc.hist }].filter(function (h) { return has(h.v); });
      var hmax = Math.max.apply(null, hs.map(function (h) { return Math.abs(h.v); })) || 1;
      bars = '<div class="ta-hist">' + hs.map(function (h) {
        var w = Math.abs(h.v) / hmax * 100;
        return '<div class="ta-hrow"><span class="ta-hlab">' + h.n + '</span><span class="ta-htrack"><span class="ta-hbar ' + (h.v >= 0 ? 'up' : 'dn') + (h.n === '今' ? ' now' : '') + '" style="width:' + w + '%" title="柱狀體 ' + num(h.v, 2) + '"></span></span><span class="ta-hval">' + num(h.v, 2) + '</span></div>';
      }).join('') + '</div>';
    }
    out.push('<div class="ta-panel"><div class="ta-title">MACD</div>' + line +
      '<div class="ta-scale"><span>負</span><span>零軸</span><span>正</span></div>' +
      (bars ? '<div class="ta-sub">柱狀體（DIF − DEA）</div>' + bars : '') +
      '<div class="ta-note">' + (mc.dif < 0 ? 'DIF 在零軸下方' : 'DIF 在零軸上方') +
      (has(mc.hist) && has(mc.histPrev) ? (Math.abs(mc.hist) < Math.abs(mc.histPrev) ? '，柱狀體縮小' : '，柱狀體放大') : '') + '</div></div>');
  } else out.push(na('MACD'));

  /* 外資台指期淨部位 */
  var fu = d.futures || {};
  if (has(fu.net)) {
    out.push('<div class="ta-panel"><div class="ta-title">外資台指期淨部位</div>' +
      '<div class="ta-big ' + (fu.net < 0 ? 'neg' : 'pos') + '">' + (fu.net < 0 ? '淨空 ' : '淨多 ') + num(Math.abs(fu.net)) + ' 口</div>' +
      (has(fu.change) ? '<div class="ta-note">較前一日' + (fu.change < 0 ? '空單增加 ' : '空單減少 ') + num(Math.abs(fu.change)) + ' 口</div>' : '') + '</div>');
  } else out.push(na('外資台指期淨部位'));

  if (d.unavailable && d.unavailable.length) {
    out.push('<div class="ta-panel ta-wide ta-missing"><span class="ta-title">未取得</span> ' +
      d.unavailable.map(function (u) { return '<span class="ta-chip">' + esc(u) + '</span>'; }).join('') + '</div>');
  }

  host.innerHTML = out.join('');
  host.hidden = false;
})();
