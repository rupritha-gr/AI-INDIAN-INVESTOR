// ============================================
// INVESTIQ — Market Data Layer
// ============================================

const MARKET_DATA = {
  indices: [
    { name: 'NIFTY 50', value: 23847.90, change: +1.24, points: +292.40 },
    { name: 'SENSEX', value: 78654.30, change: +1.18, points: +918.20 },
    { name: 'BANK NIFTY', value: 51230.45, change: +0.87, points: +441.30 },
    { name: 'NIFTY IT', value: 35120.60, change: -0.42, points: -148.70 },
    { name: 'NIFTY MIDCAP', value: 48950.20, change: +1.65, points: +795.30 },
  ],

  stocks: {
    RELIANCE: { name: 'Reliance Industries', sector: 'Energy', price: 2847.50, change: 1.24, pe: 28.3, mcap: '19.2L Cr' },
    TCS: { name: 'Tata Consultancy', sector: 'IT', price: 3942.80, change: -0.35, pe: 32.1, mcap: '14.3L Cr' },
    HDFCBANK: { name: 'HDFC Bank', sector: 'Banking', price: 1687.25, change: 0.92, pe: 19.8, mcap: '12.8L Cr' },
    INFY: { name: 'Infosys', sector: 'IT', price: 1542.30, change: -0.68, pe: 26.4, mcap: '6.4L Cr' },
    ICICIBANK: { name: 'ICICI Bank', sector: 'Banking', price: 1245.60, change: 1.15, pe: 18.2, mcap: '8.7L Cr' },
    BHARTIARTL: { name: 'Bharti Airtel', sector: 'Telecom', price: 1678.90, change: 2.34, pe: 72.1, mcap: '9.8L Cr' },
    SBIN: { name: 'State Bank of India', sector: 'Banking', price: 812.40, change: 0.78, pe: 10.2, mcap: '7.2L Cr' },
    ITC: { name: 'ITC Limited', sector: 'FMCG', price: 487.65, change: 0.45, pe: 28.7, mcap: '6.1L Cr' },
    LT: { name: 'Larsen & Toubro', sector: 'Infra', price: 3421.70, change: 1.87, pe: 35.6, mcap: '4.7L Cr' },
    TATAMOTORS: { name: 'Tata Motors', sector: 'Auto', price: 742.30, change: -1.23, pe: 8.5, mcap: '2.7L Cr' },
    WIPRO: { name: 'Wipro', sector: 'IT', price: 487.90, change: -0.92, pe: 22.8, mcap: '2.5L Cr' },
    ADANIENT: { name: 'Adani Enterprises', sector: 'Conglomerate', price: 2345.60, change: 3.45, pe: 85.2, mcap: '2.7L Cr' },
    SUNPHARMA: { name: 'Sun Pharma', sector: 'Pharma', price: 1756.40, change: 1.12, pe: 38.4, mcap: '4.2L Cr' },
    HCLTECH: { name: 'HCL Technologies', sector: 'IT', price: 1634.20, change: -0.28, pe: 24.6, mcap: '4.4L Cr' },
    MARUTI: { name: 'Maruti Suzuki', sector: 'Auto', price: 12456.80, change: 0.67, pe: 32.4, mcap: '3.9L Cr' },
    AXISBANK: { name: 'Axis Bank', sector: 'Banking', price: 1123.45, change: 1.34, pe: 14.8, mcap: '3.5L Cr' },
    BAJFINANCE: { name: 'Bajaj Finance', sector: 'Finance', price: 7234.50, change: -0.56, pe: 36.2, mcap: '4.5L Cr' },
    TITAN: { name: 'Titan Company', sector: 'Consumer', price: 3567.80, change: 0.89, pe: 72.5, mcap: '3.2L Cr' },
    POWERGRID: { name: 'Power Grid Corp', sector: 'Power', price: 312.45, change: 2.15, pe: 18.9, mcap: '2.9L Cr' },
    COALINDIA: { name: 'Coal India', sector: 'Mining', price: 428.90, change: 1.78, pe: 8.2, mcap: '2.6L Cr' },
  },

  sectors: [
    { name: 'IT', change: -0.42, color: '#ef4444' },
    { name: 'Banking', change: 1.05, color: '#22c55e' },
    { name: 'Pharma', change: 1.12, color: '#22c55e' },
    { name: 'Auto', change: -0.78, color: '#ef4444' },
    { name: 'FMCG', change: 0.45, color: '#22c55e' },
    { name: 'Energy', change: 1.67, color: '#22c55e' },
    { name: 'Infra', change: 1.87, color: '#22c55e' },
    { name: 'Metal', change: 2.34, color: '#22c55e' },
    { name: 'Realty', change: -1.23, color: '#ef4444' },
    { name: 'Telecom', change: 2.34, color: '#22c55e' },
    { name: 'Power', change: 2.15, color: '#22c55e' },
    { name: 'Media', change: -0.56, color: '#ef4444' },
  ],

  flows: {
    fii: [
      { date: 'Mar 24', value: -2340 }, { date: 'Mar 25', value: -1890 },
      { date: 'Mar 26', value: 1240 }, { date: 'Mar 27', value: 890 },
      { date: 'Mar 28', value: -3210 }, { date: 'Mar 29', value: 1560 },
    ],
    dii: [
      { date: 'Mar 24', value: 3450 }, { date: 'Mar 25', value: 2780 },
      { date: 'Mar 26', value: 1560 }, { date: 'Mar 27', value: 2340 },
      { date: 'Mar 28', value: 4120 }, { date: 'Mar 29', value: 2890 },
    ],
  },

  portfolio: {
    invested: 1245000,
    current: 1387650,
    dayPnl: 12340,
    holdings: 12,
    topHolding: 'RELIANCE',
    xirr: 18.4,
  },
};

// ============ SIGNALS DATA ============
const SIGNALS_DATA = [
  {
    id: 1, type: 'bulk', strength: 'high',
    stock: 'ADANIENT', stockName: 'Adani Enterprises',
    title: 'Bulk deal: Foreign fund acquires 2.1% stake worth ₹567 Cr',
    desc: 'GQG Partners bought 2.1% stake in Adani Enterprises through a bulk deal on NSE. This follows their earlier accumulation pattern started in Q2 2025.',
    why: 'Historically, GQG\'s entry in Adani group stocks preceded 15-30% rallies within 3 months. Smart money is accumulating despite recent consolidation.',
    time: '14 min ago',
  },
  {
    id: 2, type: 'results', strength: 'high',
    stock: 'BHARTIARTL', stockName: 'Bharti Airtel',
    title: 'Q3 ARPU beats estimates by 8% — ₹233 vs expected ₹216',
    desc: 'Bharti Airtel Q3 FY26 results show ARPU at ₹233, significantly above consensus of ₹216. Net profit up 28% YoY. Subscriber additions remain strong at 3.2M.',
    why: 'ARPU expansion is the single most important metric for telecom valuations. An 8% beat signals pricing power. The last time ARPU beat by >5%, stock rallied 18% in 60 days.',
    time: '42 min ago',
  },
  {
    id: 3, type: 'insider', strength: 'medium',
    stock: 'TITAN', stockName: 'Titan Company',
    title: 'Promoter group increased stake by 0.3% via open market purchase',
    desc: 'Tata Sons acquired 0.3% additional stake in Titan Company through open market transactions worth approximately ₹96 Cr over the last 5 trading sessions.',
    why: 'Promoter buying in a high PE stock like Titan signals strong confidence in upcoming quarters. Management commentary hinted at aggressive store expansion in Tier 2/3 cities.',
    time: '1 hr ago',
  },
  {
    id: 4, type: 'regulatory', strength: 'high',
    stock: 'SBIN', stockName: 'State Bank of India',
    title: 'RBI allows higher dividend payout — up to 50% of net profit',
    desc: 'RBI has revised dividend payout guidelines for banks, allowing up to 50% of net profit as dividends (up from 35%). SBI is the most direct beneficiary with robust profitability.',
    why: 'At current earnings, SBI could pay ₹18-20 dividend, implying 2.3% yield. Income-focused investors will drive significant inflows. Banking sector re-rating likely.',
    time: '2 hr ago',
  },
  {
    id: 5, type: 'bulk', strength: 'medium',
    stock: 'POWERGRID', stockName: 'Power Grid Corp',
    title: 'LIC increases stake by 0.8% — total holding now 8.2%',
    desc: 'Life Insurance Corporation has steadily been buying Power Grid shares, increasing total holding to 8.2%. This buying coincides with the government\'s solar power transmission push.',
    why: 'LIC\'s systematic accumulation in power utilities often precedes re-rating. Power Grid\'s ₹45,000 Cr capex pipeline for green corridors makes it a structural play.',
    time: '3 hr ago',
  },
  {
    id: 6, type: 'results', strength: 'medium',
    stock: 'LT', stockName: 'Larsen & Toubro',
    title: 'Order inflow surges 34% YoY to ₹78,000 Cr in Q3',
    desc: 'L&T reported record order inflow of ₹78,000 Cr in Q3 FY26, led by infrastructure (48%), hydrocarbon (22%), and defence (18%) segments.',
    why: 'Order book to revenue ratio at 3.8x provides multi-year earnings visibility. Defence orders are higher margin. Street expected ₹62,000 Cr — this is a massive beat.',
    time: '4 hr ago',
  },
  {
    id: 7, type: 'insider', strength: 'high',
    stock: 'RELIANCE', stockName: 'Reliance Industries',
    title: 'Board approves Jio Financial Services demerger ratio — 1:1',
    desc: 'Reliance Board approved the demerger of Jio Financial Services with 1:1 share entitlement. Record date set for April 15, 2026.',
    why: 'Demerger unlocks significant value. Jio Financial alone could be valued at ₹1.5-2L Cr. Post-demerger, each entity will attract specialized investor pools, driving total valuation higher.',
    time: '5 hr ago',
  },
  {
    id: 8, type: 'regulatory', strength: 'low',
    stock: 'ITC', stockName: 'ITC Limited',
    title: 'GST council proposes sin tax restructuring — neutral to ITC',
    desc: 'GST Council in its 58th meeting proposed restructuring of sin tax rates. Cigarette GST may see marginal 2% increase offset by reduced cess.',
    why: 'Net impact is largely neutral for ITC. Market overreacts to tobacco-related regulatory news. ITC\'s FMCG vertical now contributes 35% to EBITDA — diversification narrative strengthening.',
    time: '6 hr ago',
  },
];

// ============ CHART PATTERNS ============
const PATTERNS_DATA = {
  RELIANCE: {
    patterns: [
      { name: 'Ascending Triangle', success: 72, type: 'bullish', desc: 'Higher lows forming against ₹2,880 resistance. A breakout above this level with volume could target ₹3,050. Pattern has been forming over 12 trading sessions.' },
      { name: 'RSI Bullish Divergence', success: 68, type: 'bullish', desc: 'Price made lower low while RSI made higher low — classic bullish divergence. Suggests momentum shift. Typically resolves with a 3-5% upside move.' },
    ],
    levels: { s1: 2780, s2: 2720, r1: 2880, r2: 2950 },
    analysis: 'RELIANCE is consolidating near its 50-DMA (₹2,832) with an ascending triangle pattern. The stock shows relative strength vs NIFTY with RS line trending up. Volume has been declining during consolidation — a positive sign. Watch for a breakout above ₹2,880 on strong volume for a potential move to ₹3,050. Stop loss: ₹2,750.',
  },
  TCS: {
    patterns: [
      { name: 'Head & Shoulders (Bearish)', success: 65, type: 'bearish', desc: 'Classic H&S forming with neckline at ₹3,880. Left shoulder at ₹4,020, head at ₹4,120, right shoulder forming near ₹4,010. Breakdown could target ₹3,740.' },
      { name: 'MACD Bearish Crossover', success: 58, type: 'bearish', desc: 'MACD line crossed below signal line with histogram turning negative. Confirms weakening momentum in the IT sector leader.' },
    ],
    levels: { s1: 3880, s2: 3740, r1: 4020, r2: 4120 },
    analysis: 'TCS is showing weakness with a developing H&S pattern. The IT sector is under pressure from rupee appreciation and margin concerns. MACD has turned bearish. Consider avoiding fresh longs. If holding, trail stop at ₹3,880. Sector rotation out of IT is evident from FII flow data.',
  },
  HDFCBANK: {
    patterns: [
      { name: 'Cup & Handle', success: 74, type: 'bullish', desc: 'A 6-month cup pattern with handle forming near ₹1,680. Breakout above ₹1,700 could target ₹1,850. Volume expansion on recent up-days is encouraging.' },
    ],
    levels: { s1: 1650, s2: 1610, r1: 1700, r2: 1750 },
    analysis: 'HDFC Bank is forming a textbook cup & handle after the post-merger consolidation. Banking sector tailwinds from credit growth and NIM expansion support the bullish case. The RBI\'s revised dividend policy is an additional catalyst. Target: ₹1,850 with stop at ₹1,610.',
  },
  INFY: {
    patterns: [
      { name: 'Falling Wedge', success: 71, type: 'bullish', desc: 'A falling wedge pattern (bullish) is developing. Despite IT weakness, the pattern suggests a potential reversal. Breakout target: ₹1,620.' },
    ],
    levels: { s1: 1510, s2: 1470, r1: 1570, r2: 1620 },
    analysis: 'Infosys is in a falling wedge — a classically bullish pattern. While sector conditions remain challenging, Infosys\'s deal pipeline and AI-led transformation provide fundamental support. Wait for breakout above ₹1,570 with volume confirmation.',
  },
  ICICIBANK: {
    patterns: [
      { name: 'Bullish Flag', success: 76, type: 'bullish', desc: 'After a strong 12% rally, a bull flag is forming. Consolidation is tight with declining volume — textbook continuation pattern. Target: ₹1,340.' },
    ],
    levels: { s1: 1210, s2: 1175, r1: 1270, r2: 1340 },
    analysis: 'ICICI Bank is the strongest private bank technically. The bull flag formation after a momentum breakout is highly bullish. Asset quality remains best-in-class and credit growth is robust. This is a high-conviction setup. Target: ₹1,340, Stop: ₹1,175.',
  },
  BHARTIARTL: {
    patterns: [
      { name: 'Breakout Retest', success: 78, type: 'bullish', desc: 'Stock broke out above ₹1,650 resistance and is now retesting the level as support. Successful retest could target ₹1,820.' },
    ],
    levels: { s1: 1650, s2: 1600, r1: 1750, r2: 1820 },
    analysis: 'Bharti Airtel broke its all-time high and is retesting the breakout level. ARPU beat confirms fundamental strength. The telecom duopoly narrative is intact. This is a buy-the-dip setup near ₹1,650 with tight risk-reward.',
  },
  SBIN: {
    patterns: [
      { name: 'Double Bottom', success: 69, type: 'bullish', desc: 'Double bottom formed at ₹780 level with neckline at ₹825. Above ₹825, target is ₹870. Volume confirmation needed.' },
    ],
    levels: { s1: 790, s2: 760, r1: 830, r2: 870 },
    analysis: 'SBI has formed a double bottom at ₹780 support. The RBI dividend policy change is a strong catalyst. PSU bank valuations remain attractive at 1.1x book. A move above ₹825 neckline confirms the pattern.',
  },
  ITC: {
    patterns: [
      { name: 'Range Breakout Attempt', success: 62, type: 'bullish', desc: 'ITC has been range-bound between ₹460-500 for 4 months. Testing upper resistance at ₹500. Breakout could target ₹540.' },
    ],
    levels: { s1: 475, s2: 460, r1: 500, r2: 540 },
    analysis: 'ITC is attempting to break a 4-month range. Hotel demerger completion by Q1 FY27 should unlock value. FMCG margins improving. The stock offers good dividend yield of 3.2% while waiting for the breakout.',
  },
  LT: {
    patterns: [
      { name: 'Rising Channel', success: 67, type: 'bullish', desc: 'Stock trending within a rising channel since Nov 2025. Currently near channel midline. Channel support at ₹3,320, resistance at ₹3,550.' },
    ],
    levels: { s1: 3350, s2: 3240, r1: 3500, r2: 3600 },
    analysis: 'L&T is in a strong uptrend within a rising channel. Record order inflows and infra capex cycle support the trend. The stock trades at the midline — good risk-reward to add. Government capex push continues to be the primary driver.',
  },
  TATAMOTORS: {
    patterns: [
      { name: 'Bearish Engulfing', success: 63, type: 'bearish', desc: 'A bearish engulfing candle formed after failure to sustain above ₹760. Suggests near-term weakness. Support at ₹720.' },
    ],
    levels: { s1: 720, s2: 690, r1: 760, r2: 790 },
    analysis: 'Tata Motors faces headwinds from JLR margin pressure and EV pricing competition. The bearish engulfing near resistance suggests profit booking. Wait for ₹720 support hold before considering fresh entry. EV sector re-rating could be a medium-term catalyst.',
  },
};

// ============ CHAT RESPONSES ============
const CHAT_RESPONSES = {
  'momentum': {
    text: `## Top Momentum Stocks — March 29, 2026

Based on RSI, MACD, and price-volume analysis of the NSE 500 universe, here are today's top momentum picks:

| Stock | CMP | 1M Return | RSI(14) | Signal |
|-------|-----|-----------|---------|--------|
| **BHARTI AIRTEL** | ₹1,678 | +12.4% | 71.2 | Strong Buy |
| **ADANI ENT** | ₹2,345 | +15.8% | 68.5 | Buy |
| **POWER GRID** | ₹312 | +9.2% | 65.3 | Buy |
| **L&T** | ₹3,421 | +8.7% | 63.1 | Buy |
| **COAL INDIA** | ₹428 | +7.3% | 61.8 | Accumulate |

**Key observation:** Money is rotating from IT/Defensives into Energy, Infra, and PSU themes. FII flows support this rotation.`,
    sources: ['NSE Real-time Data', 'ET Markets Technical Scanner', 'FII/DII Flow Data — March 2026'],
  },
  'reliance': {
    text: `## RELIANCE Q3 FY26 — Key Takeaways

### Financial Highlights
- **Revenue:** ₹2,42,000 Cr (+8.2% YoY) — in-line with estimates
- **EBITDA:** ₹45,200 Cr (+12.4% YoY) — beat by 3%
- **Net Profit:** ₹19,800 Cr (+15.1% YoY) — beat by 5%
- **Jio Revenue:** ₹31,000 Cr (+18% YoY) — ARPU at ₹203

### Segment Analysis
🟢 **Jio (Strong):** Subscriber additions of 8.2M, ARPU up ₹10 QoQ. 5G monetization gaining traction.
🟡 **Retail (Mixed):** Revenue up 12% but margin compression of 80bps from store expansion costs.
🟢 **O2C (Improving):** GRM at $8.4/bbl, above Street estimate of $7.5. Singapore GRM benchmark supportive.
🟢 **New Energy:** Green hydrogen pilot plant operational. ₹75,000 Cr capex commitment reaffirmed.

### AI Assessment
**Verdict: BULLISH** — The Jio Financial demerger (1:1 ratio, record date April 15) is the biggest near-term catalyst. Sum-of-parts valuation suggests 18-22% upside.`,
    sources: ['Reliance Q3 FY26 Earnings Call Transcript', 'BSE Filing dated March 15, 2026', 'Analyst Consensus — Bloomberg'],
  },
  'fii': {
    text: `## Sector-wise FII/DII Flows — March 2026

### FII Activity (Net, ₹ Cr)
| Sector | FII Flow | Trend |
|--------|----------|-------|
| Banking | +4,230 | 🟢 Strong buying |
| Energy | +2,890 | 🟢 Accumulating |
| Infra | +1,560 | 🟢 Fresh positions |
| IT | -3,450 | 🔴 Heavy selling |
| Auto | -1,230 | 🔴 Profit booking |
| Pharma | +890 | 🟡 Selective |

### DII Activity (Net, ₹ Cr)
DIIs have been strong counter-buyers in IT (-₹2,100 absorbed) and Auto. Mutual fund SIP flows at record ₹23,400 Cr in March.

### Key Insight
**Sector rotation is the dominant theme.** FIIs are moving from defensives (IT, FMCG) to cyclicals (Banking, Energy, Infra). This aligns with an improving capex cycle and potential rate cuts. Stocks to watch: ICICI Bank, L&T, Power Grid, Bharti Airtel.`,
    sources: ['NSDL FII Data — March 2026', 'AMFI Monthly Data', 'Depositories Flow Report'],
  },
  '52-week': {
    text: `## NSE Stocks Near 52-Week Highs — With Strong Fundamentals

Filtered for: Within 3% of 52-week high + ROE > 15% + Debt/Equity < 1

| Stock | CMP | 52W High | Gap | ROE | D/E |
|-------|-----|----------|-----|-----|-----|
| **BHARTI AIRTEL** | ₹1,678 | ₹1,712 | 2.0% | 18.2% | 0.8 |
| **ICICI BANK** | ₹1,245 | ₹1,268 | 1.8% | 17.4% | — |
| **SUN PHARMA** | ₹1,756 | ₹1,789 | 1.8% | 16.8% | 0.1 |
| **L&T** | ₹3,421 | ₹3,498 | 2.2% | 15.3% | 0.7 |
| **TITAN** | ₹3,567 | ₹3,612 | 1.2% | 25.1% | 0.2 |

**Strategy:** These stocks have both technical momentum AND fundamental quality. Historical backtesting shows that stocks within 3% of 52-week highs with ROE>15% have a 67% probability of making new highs within 30 days.`,
    sources: ['NSE Bhavcopy Data', 'Company Financials — Q3 FY26', 'ET Markets Screener'],
  },
  'risks': {
    text: `## Key Risks for Indian Markets — Week of March 30, 2026

### 🔴 High Impact Risks
1. **US Fed commentary (April 2)** — Markets pricing in a June rate cut, but recent US inflation data (CPI 3.2%) could push that timeline. Any hawkish surprise = risk-off for EMs.
2. **FII outflows resuming** — FIIs sold ₹3,210 Cr on March 28. If the trend continues, NIFTY could test 23,400 support.

### 🟡 Medium Impact Risks
3. **Rupee depreciation pressure** — USD/INR at 85.20, near all-time low. RBI intervention is supporting, but dollar strength could weaken further.
4. **Q4 earnings preview** — Consensus expects 12% Nifty EPS growth. IT sector likely to drag. Any negative guidance from bellwethers could trigger a correction.

### 🟢 Positive Catalysts to Watch
5. **GST collection momentum** — March GST expected at ₹1.92L Cr (record). Signals strong economic activity.
6. **RBI rate cut possibility** — April 9 policy meeting. OIS markets pricing 50% chance of 25bps cut.

**Portfolio Action:** Maintain 65-70% equity allocation. Add hedges via NIFTY PUT options for April expiry. Overweight Banking, Infra, Energy. Underweight IT, Auto.`,
    sources: ['RBI Policy Calendar', 'US Fed FOMC Schedule', 'Bloomberg OIS Data', 'CBDT GST Reports'],
  },
};

// ============ NOTIFICATION DATA ============
const NOTIFICATIONS = [
  { time: '2 min ago', text: 'ADANI ENT: Bulk deal detected — GQG Partners bought 2.1% stake', tag: 'signal', tagLabel: 'Signal' },
  { time: '15 min ago', text: 'BHARTI AIRTEL Q3 ARPU beats estimates by 8%', tag: 'signal', tagLabel: 'Signal' },
  { time: '1 hr ago', text: 'NIFTY 50 crossed 23,800 — new monthly high', tag: 'alert', tagLabel: 'Alert' },
  { time: '2 hr ago', text: 'RBI revised bank dividend payout rules — banks can pay up to 50%', tag: 'info', tagLabel: 'Regulatory' },
  { time: '3 hr ago', text: 'Portfolio alert: Your holding RELIANCE up 1.24% today', tag: 'info', tagLabel: 'Portfolio' },
];

// ============ TICKER DATA ============
const TICKER_ITEMS = [
  { name: 'NIFTY 50', price: '23,847.90', chg: '+1.24%', up: true },
  { name: 'SENSEX', price: '78,654.30', chg: '+1.18%', up: true },
  { name: 'BANK NIFTY', price: '51,230.45', chg: '+0.87%', up: true },
  { name: 'RELIANCE', price: '2,847.50', chg: '+1.24%', up: true },
  { name: 'TCS', price: '3,942.80', chg: '-0.35%', up: false },
  { name: 'HDFC BANK', price: '1,687.25', chg: '+0.92%', up: true },
  { name: 'INFOSYS', price: '1,542.30', chg: '-0.68%', up: false },
  { name: 'ICICI BANK', price: '1,245.60', chg: '+1.15%', up: true },
  { name: 'BHARTI AIRTEL', price: '1,678.90', chg: '+2.34%', up: true },
  { name: 'SBI', price: '812.40', chg: '+0.78%', up: true },
  { name: 'ITC', price: '487.65', chg: '+0.45%', up: true },
  { name: 'L&T', price: '3,421.70', chg: '+1.87%', up: true },
  { name: 'TATA MOTORS', price: '742.30', chg: '-1.23%', up: false },
  { name: 'USD/INR', price: '85.20', chg: '+0.12%', up: true },
  { name: 'GOLD', price: '68,450', chg: '+0.34%', up: true },
  { name: 'CRUDE OIL', price: '$71.80', chg: '-0.92%', up: false },
];

// Candlestick data generator
function generateCandlestickData(basePrice, days, volatility) {
  const data = [];
  let price = basePrice;
  const startDate = new Date('2025-10-01');
  for (let i = 0; i < days; i++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + i);
    if (date.getDay() === 0 || date.getDay() === 6) continue;
    
    const change = (Math.random() - 0.48) * volatility;
    const open = price;
    const close = price + change;
    const high = Math.max(open, close) + Math.random() * volatility * 0.5;
    const low = Math.min(open, close) - Math.random() * volatility * 0.5;
    
    data.push({
      time: date.toISOString().split('T')[0],
      open: +open.toFixed(2),
      high: +high.toFixed(2),
      low: +low.toFixed(2),
      close: +close.toFixed(2),
    });
    
    price = close;
  }
  return data;
}

const CANDLESTICK_DATA = {
  RELIANCE: generateCandlestickData(2650, 180, 30),
  TCS: generateCandlestickData(3800, 180, 40),
  HDFCBANK: generateCandlestickData(1580, 180, 20),
  INFY: generateCandlestickData(1480, 180, 18),
  ICICIBANK: generateCandlestickData(1130, 180, 15),
  BHARTIARTL: generateCandlestickData(1500, 180, 22),
  SBIN: generateCandlestickData(750, 180, 12),
  ITC: generateCandlestickData(460, 180, 8),
  LT: generateCandlestickData(3200, 180, 35),
  TATAMOTORS: generateCandlestickData(780, 180, 15),
};

// ============ RACE CHART DATA (for Video Engine) ============
const RACE_CHART_DATA = {
  sectors: ['Banking', 'Energy', 'Infra', 'Metal', 'Telecom', 'Pharma', 'FMCG', 'Power', 'Auto', 'IT'],
  colors: ['#6366f1', '#06b6d4', '#22c55e', '#eab308', '#a855f7', '#f97316', '#ec4899', '#14b8a6', '#ef4444', '#64748b'],
  frames: [
    [0.2, 0.5, 0.3, 0.8, 0.1, 0.4, 0.2, 0.6, -0.1, -0.3],
    [0.5, 0.8, 0.7, 1.2, 0.4, 0.6, 0.3, 1.0, -0.3, -0.5],
    [0.8, 1.1, 1.2, 1.5, 0.9, 0.8, 0.4, 1.5, -0.5, -0.6],
    [1.0, 1.4, 1.6, 2.0, 1.4, 1.0, 0.4, 1.8, -0.6, -0.4],
    [1.1, 1.7, 1.9, 2.3, 2.0, 1.1, 0.5, 2.1, -0.8, -0.4],
    [1.0, 1.7, 1.9, 2.3, 2.3, 1.1, 0.5, 2.2, -0.8, -0.4],
  ],
  dates: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
};
