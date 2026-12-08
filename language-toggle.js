(function () {
  const storageKey = "warningDashboardLanguage";

  const zh = {
    "Language: English": "語言：繁體中文",
    "Stock Market Crash Warning Sign": "股市崩盤警示儀表板",
    "Bank of America's Bear Market Indicator · 美銀熊市指標": "美國銀行熊市指標",
    "Market Divergence Warning": "市場背離警示",
    "The last stand of tech stocks · 科技股最後防線": "科技股最後防線",
    "Dr. Copper Decoupling": "銅博士背離警示",
    "Copper vs. tech optimism · 銅價與科技股背離": "銅價與科技股樂觀情緒背離",
    "Bond Vigilantes Warning": "債券義勇軍警示",
    "Government-bond market revolt · 債券義勇軍": "政府債市場反撲",
    "Public-data snapshot · 2026-06-24": "公開資料快照 · 2026-06-24",
    "Scenario dashboard · editable inputs": "情境儀表板 · 可調整輸入",
    "1. BofA Bear Indicator": "1. 美銀熊市指標",
    "2. Market Divergence": "2. 市場背離",
    "3. Dr. Copper Decoupling": "3. 銅博士背離",
    "4. Bond Vigilantes": "4. 債券義勇軍",
    "5. Daily Risk Analysis": "5. 每日風險分析",
    "Composite number": "綜合數值",
    "Divergence number": "背離數值",
    "Decoupling number": "背離數值",
    "Vigilante number": "債市壓力數值",
    "5 of 7 red lights": "7 項中有 5 項紅燈",
    "Crash Warning": "崩盤警示",
    "Bubble Limit": "泡沫臨界",
    "Real-Demand Gap": "實體需求落差",
    "Valuation Shock": "估值衝擊",
    "Dangerous decoupling": "危險背離",
    "Severe divergence": "嚴重背離",
    "Bond-market revolt": "債市反撲",
    "Figure": "圖表",
    "Public BofA signal translated into a 7-light dashboard": "將公開美銀訊號轉換為七項紅燈儀表板",
    "Past 1 year monthly trend: tech, copper, demand": "過去一年月度趨勢：科技、銅價、需求",
    "Financial optimism vs. industrial demand": "金融樂觀情緒與工業需求",
    "Headline index vs. average stock vs. tech leadership": "大盤指數、平均股票與科技領漲比較",
    "Positive / negative returns by market category": "依市場類別顯示正負報酬",
    "Category": "類別",
    "Negative": "負報酬",
    "Positive": "正報酬",
    "6 mo.": "6 個月",
    "From fiscal distrust to equity valuation pressure": "從財政不信任到股市估值壓力",
    "10-year yield trend": "10 年期殖利率趨勢",
    "Bond selling pressure trend": "債券拋售壓力趨勢",
    "Equity valuation multiple compression": "股票估值倍數壓縮",
    "Before shock": "衝擊前",
    "After shock": "衝擊後",
    "Methods": "方法",
    "Seven red-light components · 七項紅燈": "七項紅燈組成",
    "Click any card to cycle status": "點擊任一卡片切換狀態",
    "Indicator checks": "指標檢查",
    "Market Divergence · 市場背離": "市場背離",
    "Dr. Copper Decoupling · 銅價與科技股背離": "銅博士背離：銅價與科技股",
    "Bond Vigilantes · 債券義勇軍": "債券義勇軍",
    "Explanation · 指標解讀": "指標解讀",
    "Source Notes": "資料來源說明",
    "Editable Scenario Inputs": "可調整情境輸入",
    "Reset latest public setup": "重設最新公開設定",
    "Stress test all red": "壓力測試：全部紅燈",
    "Reset last-stand scenario": "重設最後防線情境",
    "Reset copper-decoupling scenario": "重設銅價背離情境",
    "Reset bond-vigilante scenario": "重設債券義勇軍情境",
    "Low": "低風險",
    "Watch": "觀察",
    "High Risk": "高風險",
    "High Divergence": "高度背離",
    "Healthy Breadth": "市場廣度健康",
    "High Decoupling": "高度背離",
    "Confirmed Growth": "成長獲得確認",
    "High Rate Risk": "高利率風險",
    "Contained": "壓力受控",
    "Nasdaq / tech index": "那斯達克／科技指數",
    "S&P 500 / headline index": "標普 500／大盤指數",
    "Equal-weight / average stock": "等權重／平均股票",
    "Tech and telecom leaders": "科技與電信領漲股",
    "AI / semiconductor basket": "AI／半導體族群",
    "Consumer discretionary": "非必需消費",
    "Industrials": "工業股",
    "Financials": "金融股",
    "Energy and materials": "能源與原物料",
    "Defensive sectors": "防禦型類股",
    "Small caps": "小型股",
    "Copper price": "銅價",
    "Industrial demand proxy": "工業需求代理指標",
    "Nasdaq / tech six-month return": "那斯達克／科技六個月報酬",
    "Copper six-month return": "銅價六個月報酬",
    "Tech and telecom six-month return": "科技與電信六個月報酬",
    "Industrial demand proxy used by this scenario page.": "本情境頁使用的工業需求代理指標。",
    "Tech valuation heat": "科技股估值熱度",
    "Headline index six-month return": "大盤指數六個月報酬",
    "Average stock six-month return": "平均股票六個月報酬",
    "Stocks above 200-day moving average": "高於 200 日均線的股票比例",
    "10-year yield spike, basis points": "10 年期殖利率上升，基點",
    "Government-bond selling pressure": "政府債拋售壓力",
    "Government debt-to-GDP": "政府債務占 GDP 比重",
    "Inflation rate": "通膨率",
    "Speculative leadership": "投機性領漲",
    "Lofty growth expectations": "成長預期過高",
    "Market dispersion": "市場分化",
    "Tech concentration": "科技股集中",
    "Fund-manager cash rule": "基金經理現金規則",
    "Equity flow surge": "股票資金流入激增",
    "Breadth overbought": "市場廣度過熱",
    "Average stocks falling": "平均股票下跌",
    "Index still positive": "指數仍為正報酬",
    "Tech leadership extreme": "科技領漲極端",
    "Breadth below 50%": "市場廣度低於 50%",
    "Tech rally is aggressive": "科技股強勢上漲",
    "Copper is flat or falling": "銅價持平或下跌",
    "Decoupling gap is wide": "背離差距擴大",
    "Real-demand proxy weak": "實體需求代理指標疲弱",
    "Yields are spiking": "殖利率急升",
    "Bondholders are selling": "債券持有人拋售",
    "Fiscal credibility is strained": "財政可信度承壓",
    "Central bank forced hawkish": "央行被迫維持鷹派",
    "High P/E stocks strongly outperform low P/E stocks, a classic sign of excessive optimism.": "高本益比股票大幅領先低本益比股票，是過度樂觀的典型跡象。",
    "Long-term S&P 500 growth assumptions are high enough that earnings disappointment becomes dangerous.": "標普 500 長期成長假設過高，使獲利失望變得危險。",
    "The gap between winners and losers widens, showing a less stable rally underneath the index.": "贏家與輸家差距擴大，代表指數下方的漲勢並不穩固。",
    "Megacap tech and AI-linked stocks do most of the lifting, increasing index fragility.": "大型科技與 AI 相關股票承擔大部分漲幅，增加指數脆弱性。",
    "Cash below 4% is a contrarian sell signal because investors have already deployed dry powder.": "現金低於 4% 是反向賣出訊號，因為投資人已投入大部分資金。",
    "Very strong equity inflows approach sell-signal territory when four-week flows reach about 1% of AUM.": "當四週股票資金流入接近管理資產 1% 時，強勁流入會接近賣出訊號區。",
    "When most global markets trade above both 50-day and 200-day averages, the rally can become crowded.": "當多數全球市場同時高於 50 日與 200 日均線時，漲勢可能變得擁擠。",
    "The equal-weight or average-stock view is negative before the headline index breaks.": "在大盤指數轉弱前，等權重或平均股票已先轉負。",
    "Headline gains continue even though the ordinary stock has stopped participating.": "即使普通股票已停止參與，上漲仍由大盤指數表面維持。",
    "Tech and telecom outperform the average stock by a large margin.": "科技與電信大幅跑贏平均股票。",
    "Fewer than half of stocks remain in intermediate or long-term uptrends.": "不到一半股票仍處於中長期上升趨勢。",
    "Nasdaq or tech leadership is expanding fast enough to price a strong growth story.": "那斯達克或科技領漲快速擴張，足以反映強勁成長敘事。",
    "Copper is not confirming the growth story with stronger industrial demand.": "銅價沒有以更強的工業需求確認成長敘事。",
    "Tech outperforms copper by enough to suggest a dangerous optimism gap.": "科技股相對銅價的領先幅度足以顯示危險的樂觀落差。",
    "Weak industrial demand is especially concerning when tech valuation heat is high.": "當科技估值熱度高時，工業需求疲弱尤其值得警惕。",
    "A large move in yields rapidly raises the discount rate for equities.": "殖利率大幅變動會快速提高股票折現率。",
    "Selling pressure signals fiscal distrust rather than an orderly rate move.": "拋售壓力代表財政不信任，而不只是有序的利率變動。",
    "High debt ratios make investors demand more compensation to hold bonds.": "高債務比率使投資人要求更高補償才願意持有債券。",
    "Inflation and rising yields leave less room for rate cuts or valuation support.": "通膨與殖利率上升使降息或支撐估值的空間縮小。",
    "A 70%+ reading means the dashboard is in the warning zone: risk appetite is stretched enough that disappointment can matter more than good news.": "讀數達 70% 以上代表進入警戒區：風險偏好已過度拉伸，壞消息可能比好消息更有影響力。",
    "A 50-69% reading points to elevated correction risk, but confirmation from more red lights is still needed.": "50-69% 代表修正風險升高，但仍需要更多紅燈確認。",
    "A 30-49% reading deserves monitoring, especially if valuation and breadth weaken together.": "30-49% 值得觀察，尤其當估值與市場廣度同時轉弱時。",
    "A sub-30% reading suggests the red-light cluster is not broad enough to call a crash warning.": "低於 30% 表示紅燈群尚不足以構成崩盤警示。",
    "The broad market is already weakening while technology keeps the headline index positive. That is the classic late-cycle warning.": "大多數股票已轉弱，但科技股仍支撐大盤指數為正，這是典型的週期末端警示。",
    "Leadership is narrowing enough to raise correction risk, especially if breadth continues to decay.": "領漲範圍已收窄到提高修正風險，尤其當市場廣度持續惡化時。",
    "Some divergence is visible, but the setup is not yet broad enough for a final-phase warning.": "已有部分背離，但尚未廣泛到形成最後階段警示。",
    "The average stock is still participating enough that this indicator is not flashing red.": "平均股票仍有足夠參與，因此此指標尚未亮紅燈。",
    "Tech stocks are pricing strong growth while copper is flat or falling. That gap warns that financial-market optimism may not be confirmed by real-economy demand.": "科技股正在反映強勁成長，但銅價持平或下跌，代表金融市場樂觀情緒可能未獲實體經濟需求確認。",
    "Copper is lagging the tech rally enough to raise concern, especially if industrial demand keeps weakening.": "銅價落後科技股漲勢的程度已值得關注，尤其若工業需求持續轉弱。",
    "Some decoupling is visible, but copper and real-demand signals are not yet weak enough for a strong warning.": "已有部分背離，但銅價與實體需求訊號尚未弱到形成強烈警示。",
    "Copper and real-demand signals are participating enough that this warning is muted.": "銅價與實體需求仍有足夠參與，因此此警示較弱。",
    "Bond investors are dumping government debt, yields are spiking, and the central bank is being pushed toward hawkish policy. Equity valuation multiples are under pressure.": "債券投資人拋售政府債，殖利率急升，央行被推向鷹派政策，股票估值倍數因此承壓。",
    "The bond market is tightening financial conditions enough to pressure equity valuations.": "債券市場正在收緊金融條件，足以壓迫股票估值。",
    "Some fiscal or yield stress is visible, but the bond-market revolt is not yet broad.": "已有部分財政或殖利率壓力，但債市反撲尚未全面化。",
    "Bond-market pressure is contained enough that this warning is muted.": "債市壓力仍受控，因此此警示較弱。"
  };

  const en = Object.fromEntries(Object.entries(zh).map(([key, value]) => [value, key]));
  let observer = null;
  let observerTimer = null;

  function normalize(text) {
    return text.replace(/\s+/g, " ").trim();
  }

  function shouldSkip(node) {
    const parent = node.parentElement;
    return !parent || parent.closest("script, style, svg, [data-lang-toggle]");
  }

  function translateTextNode(node, lang) {
    if (shouldSkip(node)) return;
    const raw = node.nodeValue;
    const trimmed = normalize(raw);
    if (!trimmed) return;
    let translated = lang === "zh" ? zh[trimmed] : en[trimmed];
    if (!translated && lang === "zh") {
      const warningMatch = trimmed.match(/^(\d+) of 4 warnings active$/);
      const redLightMatch = trimmed.match(/^(\d+) of 7 red lights$/);
      if (warningMatch) translated = `4 項中有 ${warningMatch[1]} 項警示啟動`;
      if (redLightMatch) translated = `7 項中有 ${redLightMatch[1]} 項紅燈`;
    }
    if (!translated && lang === "en") {
      const warningMatch = trimmed.match(/^4 項中有 (\d+) 項警示啟動$/);
      const redLightMatch = trimmed.match(/^7 項中有 (\d+) 項紅燈$/);
      if (warningMatch) translated = `${warningMatch[1]} of 4 warnings active`;
      if (redLightMatch) translated = `${redLightMatch[1]} of 7 red lights`;
    }
    if (!translated || translated === trimmed) return;
    node.nodeValue = raw.replace(raw.trim(), translated);
  }

  function setButtonState(lang) {
    document.querySelectorAll("[data-lang-toggle]").forEach((button) => {
      button.textContent = lang === "zh" ? "語言：繁體中文" : "Language: English";
      button.setAttribute(
        "aria-label",
        lang === "zh" ? "目前語言為繁體中文，點擊切換英文" : "Current language is English. Click to switch to Traditional Chinese"
      );
    });
  }

  function translatePage(lang) {
    if (observer) observer.disconnect();
    const nodes = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => translateTextNode(node, lang));
    document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
    setButtonState(lang);
    startObserver(lang);
  }

  function startObserver(lang) {
    observer = new MutationObserver(() => {
      clearTimeout(observerTimer);
      observerTimer = setTimeout(() => translatePage(lang), 0);
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  function initLanguageToggle() {
    let saved = localStorage.getItem(storageKey);
    if (saved !== "zh" && saved !== "en") saved = "en";
    document.querySelectorAll("[data-lang-toggle]").forEach((button) => {
      button.addEventListener("click", () => {
        const current = localStorage.getItem(storageKey) === "zh" ? "zh" : "en";
        const next = current === "zh" ? "en" : "zh";
        localStorage.setItem(storageKey, next);
        translatePage(next);
      });
    });
    localStorage.setItem(storageKey, saved);
    translatePage(saved);
  }

  window.warningDashboardTranslate = function () {
    const lang = localStorage.getItem(storageKey) === "zh" ? "zh" : "en";
    translatePage(lang);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLanguageToggle);
  } else {
    initLanguageToggle();
  }
})();
