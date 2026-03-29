# InvestIQ — AI for the Indian Investor

<div align="center">

![InvestIQ](https://img.shields.io/badge/InvestIQ-AI%20Powered-6366f1?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjgiIGhlaWdodD0iMjgiIHZpZXdCb3g9IjAgMCAyOCAyOCIgZmlsbD0ibm9uZSI+PHBhdGggZD0iTTE0IDJMMjYgOHYxMmwtMTIgNkwyIDIwVjhsMTItNnoiIGZpbGw9IiM2MzY2ZjEiIG9wYWNpdHk9IjAuMTUiIHN0cm9rZT0iIzYzNjZmMSIgc3Ryb2tlLXdpZHRoPSIxLjUiLz48cGF0aCBkPSJNOCAxOGwzLTUgMyAzIDQtNyAyIDMiIHN0cm9rZT0iIzA2YjZkNCIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIGZpbGw9Im5vbmUiLz48L3N2Zz4=)
![Version](https://img.shields.io/badge/Version-1.0.0-06b6d4?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-22c55e?style=for-the-badge)

**A premium AI-powered intelligence dashboard for Indian retail investors.**

Real-time market signals • Chart pattern detection • Smart chat • Automated video recaps

</div>

---

## ✨ Features

### 📊 Dashboard
- **Live Market Indices** — NIFTY 50, SENSEX, BANK NIFTY, NIFTY IT, NIFTY MIDCAP with real-time price simulation
- **Top Gainers & Losers** — Auto-sorted stock movers with sector tags
- **Sector Heatmap** — Color-coded sector performance at a glance
- **FII / DII Flows** — Institutional money flow visualization (Foreign & Domestic)
- **AI Insights** — Smart money alerts, momentum shifts, and risk warnings
- **Portfolio Summary** — Invested value, current value, day P&L, and XIRR tracking

### 🎯 Opportunity Radar
- AI-powered signal detection across filings, trades, and regulatory shifts
- Signal strength indicators (High / Medium / Low conviction)
- Filterable by type: **Bulk/Block deals**, **Insider trades**, **Earnings results**, **Regulatory changes**
- "Why This Matters" AI-generated context for every signal

### 📈 Chart Pattern Intelligence
- Interactive candlestick charts powered by [Lightweight Charts](https://github.com/nicehash/lightweight-charts)
- AI-detected patterns (Ascending Triangle, Head & Shoulders, Cup & Handle, etc.)
- Backtested success rates for each pattern
- Key support & resistance levels
- AI narrative analysis per stock
- Supports 10 major NSE stocks: RELIANCE, TCS, HDFC BANK, INFOSYS, ICICI BANK, BHARTI AIRTEL, SBI, ITC, L&T, TATA MOTORS

### 💬 Market ChatGPT
- Portfolio-aware conversational AI for financial queries
- Source-cited responses with data attribution
- Quick prompts for common queries (momentum stocks, earnings analysis, FII/DII flows, 52-week breakouts, market risks)
- Markdown-rendered responses with tables and structured data
- Conversation history sidebar

### 🎬 AI Market Video Engine
- Automated animated market recaps — zero human editing
- Templates: **Daily Wrap** (~30s), **Sector Rotation** (~45s), **FII/DII Flows** (~60s), **IPO Tracker** (~45s)
- Animated race chart visualization for sector performance
- Replay controls

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Structure** | HTML5 (semantic) |
| **Styling** | Vanilla CSS with custom design system |
| **Logic** | Vanilla JavaScript (ES6+) |
| **Charts** | [Lightweight Charts v4.1.0](https://github.com/nicehash/lightweight-charts) (via CDN) |
| **Fonts** | [Inter](https://fonts.google.com/specimen/Inter) + [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) |

> **Zero build tools. No frameworks. No dependencies to install.**

---

## 🔌 APIs & Libraries Used

| API / Library | Purpose | Implementation details |
|--------------|---------|------------------------|
| **[Yahoo Finance API (yfinance)](https://pypi.org/project/yfinance/)** | Live Market Data | The Python backend uses this to fetch real-time stock and index data (`regularMarketPrice`, `previousClose`) to avoid CORS issues. |
| **[TradingView Lightweight Charts API](https://tradingview.github.io/lightweight-charts/)** | Chart Rendering | Used in `app.js` to draw high-performance interactive candlestick charts and technical overlays. |
| **Local Proxy API (`/api/market`)** | Full-stack Integration | A custom local JSON endpoint served by `backend.py` that provides cached, rate-limit-protected live market data to the frontend. |

---

## 🚀 Getting Started

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- A local HTTP server (optional but recommended)

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/investiq.git
   cd investiq
   ```

2. **Serve locally** (choose one):

   Using Python:
   ```bash
   python3 -m http.server 8080
   ```

   Using Node.js:
   ```bash
   npx serve .
   ```

   Using VS Code:
   > Install the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension and click "Go Live"

3. **Open in browser**
   ```
   http://localhost:8080
   ```

> You can also simply open `index.html` directly in a browser — most features work without a server.

---

## 📁 Project Structure

```
investiq/
├── index.html      # Main HTML — all views (Dashboard, Radar, Charts, Chat, Video)
├── styles.css      # Complete design system — dark theme, glassmorphism, animations
├── data.js         # Market data layer — indices, stocks, signals, patterns, chat responses
├── app.js          # Application logic — navigation, rendering, charting, chat, video engine
└── README.md       # You are here
```

---

## 🎨 Design System

InvestIQ features a premium dark-mode design with:

- **Glassmorphism** — Frosted glass cards with `backdrop-filter: blur()`
- **Ambient background** — Floating gradient orbs with CSS animations
- **Color palette** — Indigo (`#6366f1`), Cyan (`#06b6d4`), Purple (`#a855f7`) accents on deep dark (`#0a0b0f`)
- **Typography** — Inter for UI, JetBrains Mono for financial data
- **Micro-animations** — Smooth transitions, hover effects, slide-ins, fade-ins
- **Responsive** — Fully adaptive layout with breakpoints at 1200px and 768px

### CSS Custom Properties

```css
--bg-primary: #0a0b0f;
--accent-indigo: #6366f1;
--accent-cyan: #06b6d4;
--accent-gradient: linear-gradient(135deg, #6366f1, #06b6d4);
--green: #22c55e;
--red: #ef4444;
```

---

## 📖 Views Overview

| View | Navigation | Description |
|------|-----------|-------------|
| **Dashboard** | `📊 Dashboard` | Market overview with indices, movers, heatmap, flows, insights, portfolio |
| **Opportunity Radar** | `🎯 Opportunity Radar` | AI signal feed with filtering and conviction scoring |
| **Chart Intelligence** | `📈 Chart Intelligence` | Candlestick charts with pattern detection and AI analysis |
| **Market ChatGPT** | `💬 Market ChatGPT` | Conversational AI for market queries |
| **Video Engine** | `🎬 Video Engine` | Animated market recap generator |

---

## ⚡ Live Features

- **Real-time price simulation** — Stock prices and index values update every 5 seconds
- **Auto-refreshing dashboard** — Gainers/losers and index cards refresh every 8 seconds
- **Live market ticker** — Scrolling ticker bar with major indices, stocks, USD/INR, Gold, Crude Oil
- **Live clock** — IST time display in sidebar footer

---

## 🔧 Customization

### Adding New Stocks
Edit `data.js` and add entries to:
- `MARKET_DATA.stocks` — Stock metadata (price, sector, PE, market cap)
- `CANDLESTICK_DATA` — Chart data (use `generateCandlestickData()` helper)
- `PATTERNS_DATA` — Technical patterns and AI analysis

### Adding Chat Responses
Add new keyword-response mappings in `CHAT_RESPONSES` inside `data.js`.

### Modifying Themes
All design tokens are in CSS custom properties (`:root`) at the top of `styles.css`.

---

## 📱 Responsive Design

| Breakpoint | Layout Changes |
|-----------|---------------|
| **> 1200px** | Full 3-column dashboard, side-by-side chart + pattern panel |
| **768px – 1200px** | 2-column dashboard, stacked chart layout |
| **< 768px** | Single column, collapsible sidebar, hidden chat sidebar |

---

## ⚠️ Disclaimer

> **InvestIQ is a demonstration project.** All market data shown is simulated and does not reflect real market conditions. This application is **not financial advice**. Always consult a qualified financial advisor before making investment decisions.

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

Built with ❤️ for the Indian investor community

**[⬆ Back to Top](#investiq--ai-for-the-indian-investor)**

</div>
