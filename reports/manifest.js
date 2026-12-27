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
    date: "2026-12-28",
    file: "reports/2026-12-28.html",
    verdict: "neutral",
    label: "開盤中性震盪",
    title: "川普表態將簽署晶片出口管制法案、中國揚言反制，費半平安夜逆勢跌 0.90%；台積電 ADR 小跌、溢價約 8.5%，台指期夜盤跌 299 點至 37,988 點，台股連假後開盤恐在 38,000 點附近震盪",
    summary:
      "台股 12/24 反彈 769 點收 38,040 點、站回 10 日線，外資買超 253 億元，但成交值僅約 5,732 億元、外資期貨淨空單增至 99,484 口。美股平安夜道瓊漲 0.86%、費半卻跌 0.90%，川普表態將簽署晶片出口管制法案，中國揚言反制並據報考慮稀土禁令；台積電 ADR 跌 0.50%、溢價約 8.5%，夜盤收 37,988 點。預期開盤中性、在 37,702–38,387 點間震盪，封關週量縮，消息面易放大波動。",
    stats: [
      { label: "加權指數", value: "38,040", delta: "+2.06%", dir: "up" },
      { label: "費半指數", value: "9,743", delta: "-0.90%", dir: "down" },
      { label: "台積電 ADR", value: "$348.11", delta: "-0.50%", dir: "down" },
      { label: "台指期夜盤", value: "37,988", delta: "-299", dir: "down" }
    ]
  },
  {
    date: "2026-12-24",
    file: "reports/2026-12-24.html",
    verdict: "bullish",
    label: "開盤偏多",
    title: "美中貿易休戰延長至 2027 年 7 月、輝達反彈 4.36%，費半漲 1.75%；台積電 ADR 溢價擴大至約 12%，台指期夜盤大漲 798 點至 38,162 點，台股可望止跌反彈、挑戰 10 日線與 38,000 點",
    summary:
      "昨天台股重挫 1,396 點收 37,271 點、均線全破，但外資逆勢買超 103.9 億元、期貨淨空單降至 98,603 口。當晚美中貿易休戰延長至 2027 年 7 月 10 日，輝達反彈 4.36%、費半漲 1.75%，台積電 ADR 溢價擴大至約 12%，夜盤大漲 798 點至 38,162 點，預期開盤偏多、挑戰 10 日線 37,786 與 38,000 點。不過核心 PCE 創三年新高、美債殖利率約 5%，晶片法案仍待川普決定，加上今天是三天連假前最後交易日，慎防開高後震盪。",
    stats: [
      { label: "加權指數", value: "37,271", delta: "-3.61%", dir: "down" },
      { label: "費半指數", value: "9,831", delta: "+1.75%", dir: "up" },
      { label: "台積電 ADR", value: "$349.85", delta: "+0.80%", dir: "up" },
      { label: "台指期夜盤", value: "38,162", delta: "+798", dir: "up" }
    ]
  },
  {
    date: "2026-12-23",
    file: "reports/2026-12-23.html",
    verdict: "bearish",
    label: "開盤偏空",
    title: "晶片出口管制法案加上輝達遭 S&P 降評，費半重挫 4.57%、跌破萬點；台積電 ADR 跌 3.06%，台指期夜盤跌 334 點至 38,592 點，台股恐續探 38,500 點支撐",
    summary:
      "昨天台股重挫 853 點收 38,667 點、月線一日遊，外資賣超 158 億元。當晚美國晶片出口管制法案送交川普、中國揚言反制，S&P 又將輝達降評至 AA−，費半重挫 4.57% 跌破萬點；台積電 ADR 跌 3.06%、溢價仍約 7.2%，夜盤跌 334 點至 38,592 點。外資期貨淨空單減少 2,322 口至 105,166 口，但油價大漲、美債殖利率約 5% 與今晚 PCE 數據仍是壓力，預期開盤偏空、測試 38,500 點與 5 日線支撐。",
    stats: [
      { label: "加權指數", value: "38,667", delta: "-2.16%", dir: "down" },
      { label: "費半指數", value: "9,663", delta: "-4.57%", dir: "down" },
      { label: "台積電 ADR", value: "$347.09", delta: "-3.06%", dir: "down" },
      { label: "台指期夜盤", value: "38,592", delta: "-334", dir: "down" }
    ]
  },
  {
    date: "2026-12-22",
    file: "reports/2026-12-22.html",
    verdict: "neutral",
    label: "開盤中性",
    title: "美股三大指數續揚、費半逆勢跌 0.68%，晶片出口管制法案送交川普；台指期夜盤平收 39,880 點，台股站回月線後 40,000 點前恐震盪，外資淨空單再增至 107,488 口",
    summary:
      "昨天台股大漲 1,083 點收 39,521 點、站回月線，外資買超 472 億元，但成交值縮至約 7,250 億元。當晚美股三大指數收紅，費半卻逆勢跌 0.68%，美國國會通過晶片出口管制法案、待川普簽署；台積電 ADR 漲 0.84%、溢價約 7.8%，夜盤小跌 12 點至 39,880 點。外資期貨淨空單增至 107,488 口，加上美債殖利率約 5% 與週三 PCE 數據，預期在月線與 40,000 點之間震盪。",
    stats: [
      { label: "加權指數", value: "39,521", delta: "+2.82%", dir: "up" },
      { label: "費半指數", value: "10,126", delta: "-0.68%", dir: "down" },
      { label: "台積電 ADR", value: "$358.04", delta: "+0.84%", dir: "up" },
      { label: "台指期夜盤", value: "39,880", delta: "-12", dir: "down" }
    ]
  },
  {
    date: "2026-12-21",
    file: "reports/2026-12-21.html",
    verdict: "bullish",
    label: "開盤偏多",
    title: "美股四巫日連三紅、那指單週大漲 5.5%，台指期夜盤漲 842 點至 39,571 點；台股可望開高挑戰 39,409 高點，但美光重挫 6.22%、外資期貨淨空單增至 104,631 口",
    summary:
      "上週五台股開高 1,141 點後回吐，僅漲 170.15 點收 38,437 點，留下長上影線。當晚美股連三紅、那指漲 1.92%，台積電 ADR 小跌 0.56% 但仍較台股溢價約 10%，夜盤漲 842 點至 39,571 點，今天可望開高挑戰月線與 39,409 點前高。不過美光重挫 6.22% 壓抑記憶體族群，外資現貨買超 207.71 億元、期貨淨空單卻增至 104,631 口，加上聯準會偏鷹與聖誕假期量縮，慎防再度開高走低。",
    stats: [
      { label: "加權指數", value: "38,437", delta: "+0.44%", dir: "up" },
      { label: "費半指數", value: "10,194", delta: "+0.14%", dir: "up" },
      { label: "台積電 ADR", value: "$355.06", delta: "-0.56%", dir: "down" },
      { label: "台指期夜盤", value: "39,571", delta: "+842", dir: "up" }
    ]
  },
  {
    date: "2026-12-18",
    file: "reports/2026-12-18.html",
    verdict: "bullish",
    label: "開盤偏多",
    title: "費半飆 8.65% 重返萬點、輝達大漲近 12%，台積電 ADR 溢價 13%、夜盤站上 40,000 點；台股可望跳空大漲，但外資淨空單破 10 萬口、美光盤後走低",
    summary:
      "昨天台股大漲 1,400.71 點（+3.80%）收 38,267 點，站回 5 日與 10 日線。盧特尼克聽證未出現新處分，輝達漲 11.75%、費半飆 8.65%，台積電 ADR 漲 7.10%、溢價約 13%，夜盤漲 1,538 點至 40,075 點，今天可望跳空站上月線。不過外資現貨賣超 96.22 億元、期貨淨空單增至 101,935 口，美光盤後下跌，加上日銀決議與四巫日，慎防高檔震盪。",
    stats: [
      { label: "加權指數", value: "38,267", delta: "+3.80%", dir: "up" },
      { label: "費半指數", value: "10,180", delta: "+8.65%", dir: "up" },
      { label: "台積電 ADR", value: "$357.07", delta: "+7.10%", dir: "up" },
      { label: "台指期夜盤", value: "40,075", delta: "+3.99%", dir: "up" }
    ]
  },
  {
    date: "2026-12-17",
    file: "reports/2026-12-17.html",
    verdict: "bullish",
    label: "開盤偏多",
    title: "費半飆近 6%、台積電 ADR 漲 5.04%，夜盤大漲 935 點；台股 V 轉後可望開高，留意外資淨空單逼近 10 萬口",
    summary:
      "昨天台股盤中跌 1,254 點後 V 轉，收 36,866 點（+2.12%）。當晚費半大漲 5.99%、台積電 ADR 漲 5.04%，台指期夜盤漲 935 點至 37,849 點，今天可望開高並站回 5 日線 37,138 點。不過外資現貨僅買超 0.56 億元、期貨淨空單增至 99,571 口，加上央行決議、盧特尼克聽證與美光財報在即，慎防開高走低。",
    stats: [
      { label: "加權指數", value: "36,866", delta: "+2.12%", dir: "up" },
      { label: "費半指數", value: "9,370", delta: "+5.99%", dir: "up" },
      { label: "台積電 ADR", value: "$333.40", delta: "+5.04%", dir: "up" },
      { label: "台指期夜盤", value: "37,849", delta: "+2.53%", dir: "up" }
    ]
  },
  {
    date: "2026-12-16",
    file: "reports/2026-12-16.html",
    verdict: "bearish",
    label: "開盤偏空",
    title: "道瓊連五黑、輝達創今年新低，台積電 ADR 再跌 1.79%；台指期結算日，台股 3.6 萬點面臨考驗",
    summary:
      "昨天台股重挫 926 點收 36,102 點，投信賣超 213.99 億元創新高，外資也翻賣 89.77 億元。當晚甲骨文大漲 9.86% 仍難帶動美股，道瓊跌 1.62%、輝達跌 3.56% 創今年新低，台積電 ADR 跌 1.79%，台指期夜盤跌 196 點至 35,788 點。今天台指期結算，36,000 點恐再失守，關鍵支撐在 35,442 點前低；KD 已進入超賣區，留意跌深反彈。",
    stats: [
      { label: "加權指數", value: "36,102", delta: "−2.50%", dir: "down" },
      { label: "費半指數", value: "8,840", delta: "−0.52%", dir: "down" },
      { label: "台積電 ADR", value: "$317.41", delta: "−1.79%", dir: "down" },
      { label: "台指期夜盤", value: "35,788", delta: "−0.54%", dir: "down" }
    ]
  },
  {
    date: "2026-12-15",
    file: "reports/2026-12-15.html",
    verdict: "bearish",
    label: "開盤偏空",
    title: "美股倒 V 收黑、費半重挫 3.07%，夜盤跌 474 點，台股反彈恐中斷；甲骨文盤後大漲難抵 AI 疑慮",
    summary:
      "昨天台股盤中大漲 997 點後回吐近八成，收 37,028 點（+0.58%），外資終結連六賣、買超 249.07 億元。當晚美股開高走低，費半重挫 3.07%、台積電 ADR 跌 2.35%，台指期夜盤跌 474 點至 36,630 點，今天開盤恐跌回 37,000 點以下。甲骨文財報優於預期、盤後走高，但 AI 投資報酬疑慮、明天期貨結算與本週美光財報仍讓波動偏大。",
    stats: [
      { label: "加權指數", value: "37,028", delta: "+0.58%", dir: "up" },
      { label: "費半指數", value: "8,886", delta: "−3.07%", dir: "down" },
      { label: "台積電 ADR", value: "$323.20", delta: "−2.35%", dir: "down" },
      { label: "台指期夜盤", value: "36,630", delta: "−1.28%", dir: "down" }
    ]
  },
  {
    date: "2026-12-14",
    file: "reports/2026-12-14.html",
    verdict: "bullish",
    label: "開盤反彈偏多",
    title: "費半急彈 4.24%、夜盤漲 779 點，台股週一可望止跌反彈，但均線全數在上、外資仍淨空近 9.7 萬口",
    summary:
      "上週五台股重挫 2,065 點（−5.31%）收 36,814 點，三大法人賣超 707.90 億元。當晚費半反彈 4.24%、博通漲 8.72%、台積電 ADR 漲 2.07%（溢價約 9%），台指期夜盤漲 779 點至 37,301 點，今天開盤可望收復 37,000 點。不過指數仍在 5、20、60 日線之下，AI 融資疑慮與升息壓力未解，本週甲骨文與美光財報是反彈能否延續的關鍵。",
    stats: [
      { label: "加權指數", value: "36,814", delta: "−5.31%", dir: "down" },
      { label: "費半指數", value: "9,168", delta: "+4.24%", dir: "up" },
      { label: "台積電 ADR", value: "$330.97", delta: "+2.07%", dir: "up" },
      { label: "台指期夜盤", value: "37,301", delta: "+2.13%", dir: "up" }
    ]
  },
  {
    date: "2026-12-11",
    file: "reports/2026-12-11.html",
    verdict: "bearish",
    label: "開盤偏空",
    title: "AI 融資警報加上升息陰影，美股重挫 3%、夜盤跌 1,273 點，台股恐跳空失守 3.8 萬",
    summary:
      "Nscale 因融資暫停 Anthropic 資料中心工程，加上 11 月 CPI 年增 3.7% 未降溫、聯準會預測明年續升息，道瓊重挫 1,586 點，費半跌 4.69%、台積電 ADR 跌 4.73%，台指期夜盤跌 1,273 點至 37,695 點。外資現貨連五賣、期貨淨空單升破 10 萬口，今天開盤恐跳空下殺，留意 38,000 點與夜盤低檔的承接力道；博通逆勢上漲，ASIC 族群相對抗跌。",
    stats: [
      { label: "加權指數", value: "38,880", delta: "+0.64%", dir: "up" },
      { label: "費半指數", value: "8,795", delta: "−4.69%", dir: "down" },
      { label: "台積電 ADR", value: "$324.26", delta: "−4.73%", dir: "down" },
      { label: "台指期夜盤", value: "37,695", delta: "−3.27%", dir: "down" }
    ]
  },
  {
    date: "2026-12-10",
    file: "reports/2026-12-10.html",
    verdict: "bullish",
    label: "開盤偏多",
    title: "三大變數落地：費半大漲 3.3%、夜盤飆 1,071 點，台股可望跳空反彈",
    summary:
      "聯準會如預期升息 1 碼，輝達 10-Q 於台灣時間 05:41 獲 SEC 受理；公司稱重大內控缺失未造成財報錯報，但先前部分內控結論已不應再依賴，博通財報與指引優於預期，費半大漲 3.29%、台指期夜盤漲 1,071 點至 39,695 點。不過外資現貨連四賣、期貨淨空約 9.7 萬口，夜盤點位仍在 5 日與 20 日均線之下，開高後須留意均線壓力與今晚美國 CPI。",
    stats: [
      { label: "加權指數", value: "38,633", delta: "−0.88%", dir: "down" },
      { label: "費半指數", value: "9,228", delta: "+3.29%", dir: "up" },
      { label: "台積電 ADR", value: "$341.43", delta: "+1.12%", dir: "up" },
      { label: "台指期夜盤", value: "39,695", delta: "+2.77%", dir: "up" }
    ]
  },
  {
    date: "2026-12-09",
    file: "reports/2026-12-09.html",
    verdict: "bearish",
    label: "開盤偏空",
    title: "聯準會升息與輝達 10-Q 大限同日登場，台股開盤恐再測 3.9 萬點",
    summary:
      "美股週二收紅，但費半下跌 0.65%、台積電 ADR 跌 0.93%，台指期夜盤跌 101 點。外資現貨連三賣、期貨淨空約 9.7 萬口，加權指數仍在所有均線之下。聯準會決議、輝達 10-Q 期限與博通財報都在美東 12/9，結果要到台北週四清晨揭曉。",
    stats: [
      { label: "加權指數", value: "38,977", delta: "+0.23%", dir: "up" },
      { label: "費半指數", value: "8,934", delta: "−0.65%", dir: "down" },
      { label: "台積電 ADR", value: "$337.64", delta: "−0.93%", dir: "down" },
      { label: "台指期夜盤", value: "−101 點", delta: "下跌", dir: "down" }
    ]
  },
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
