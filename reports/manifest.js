/*
 * StockRisk report list — the single source of truth for the home page
 * (index.html) and the previous/next links on each report page.
 *
 * To add a report: put a new object at the TOP of the array (newest first).
 *   date     "YYYY-MM-DD" (Taipei date the report covers / was published)
 *   file     path relative to the repo root
 *   verdict  "bearish" | "neutral" | "bullish"
 *   label    short verdict shown on the tag, e.g. "短線偏空"
 *   title    headline
 *   summary  2–3 sentence summary for the home page
 *   stats    up to 4 key figures; dir is "up" | "down" | "flat"
 */
window.STOCKRISK_REPORTS = [
  {
    date: "2026-12-05",
    file: "reports/2026-12-05.html",
    verdict: "bearish",
    label: "短線偏空",
    title: "輝達風暴加上美國晶片股重挫，台股週一面臨考驗",
    summary:
      "週五美國費城半導體指數重挫 6.4%，台積電 ADR 下跌 4.69%。黃仁勳參院聽證引發出口管制疑慮，OpenAI 營收停滯的報導也讓市場質疑 AI 需求。台指期夜盤守住 4 萬點，下週關鍵在輝達 10-Q 與博通財報。",
    stats: [
      { label: "加權指數", value: "40,963", delta: "−2.57%", dir: "down" },
      { label: "費半指數", value: "9,362", delta: "−6.40%", dir: "down" },
      { label: "台積電 ADR", value: "$358.41", delta: "−4.69%", dir: "down" },
      { label: "台指期夜盤", value: "40,698", delta: "+0.04%", dir: "up" }
    ]
  }
];
