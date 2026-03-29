// ============================================
// INVESTIQ — Main Application
// ============================================

(function () {
  'use strict';

  // ============ DOM REFS ============
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  // ============ NAVIGATION ============
  function initNavigation() {
    $$('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const view = btn.dataset.view;
        $$('.nav-item').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        $$('.view').forEach((v) => v.classList.remove('active'));
        const target = $(`#view-${view}`);
        if (target) {
          target.classList.add('active');
          if (view === 'charts') initChart();
        }
      });
    });

    // Mobile menu toggle
    const menuToggle = $('#menuToggle');
    const sidebar = $('#sidebar');
    if (menuToggle) {
      menuToggle.addEventListener('click', () => sidebar.classList.toggle('open'));
    }
  }

  // ============ TICKER ============
  function initTicker() {
    const container = $('#tickerContent');
    if (!container) return;
    let html = '';
    // Duplicate for seamless loop
    for (let loop = 0; loop < 3; loop++) {
      TICKER_ITEMS.forEach((item, i) => {
        html += `<span class="ticker-item">
          <span class="ticker-name">${item.name}</span>
          <span class="ticker-price">${item.price}</span>
          <span class="ticker-chg ${item.up ? 'up' : 'down'}">${item.chg}</span>
        </span>`;
        if (i < TICKER_ITEMS.length - 1) html += '<span class="ticker-sep">•</span>';
      });
      if (loop < 2) html += '<span class="ticker-sep" style="margin:0 24px;">|</span>';
    }
    container.innerHTML = html;
  }

  // ============ CLOCK ============
  function initClock() {
    function updateTime() {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
      const el = $('#sidebarTime');
      if (el) el.textContent = timeStr;
    }
    updateTime();
    setInterval(updateTime, 1000);
  }

  // ============ DASHBOARD ============
  function initDashboard() {
    renderIndexCards();
    renderTopMovers();
    renderSectorHeatmap();
    renderFlows();
    renderInsights();
    renderPortfolio();
  }

  function renderIndexCards() {
    const container = $('#indexCards');
    if (!container) return;
    container.innerHTML = MARKET_DATA.indices.map((idx) => {
      const up = idx.change >= 0;
      return `<div class="index-card ${up ? 'up' : 'down'}">
        <div class="ic-name">${idx.name}</div>
        <div class="ic-value">${idx.value.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</div>
        <div class="ic-change ${up ? 'up' : 'down'}">
          ${up ? '▲' : '▼'} ${Math.abs(idx.points).toFixed(2)} (${up ? '+' : ''}${idx.change.toFixed(2)}%)
        </div>
      </div>`;
    }).join('');
  }

  function renderTopMovers() {
    const stocks = Object.entries(MARKET_DATA.stocks);
    const gainers = stocks.filter(([, s]) => s.change > 0).sort((a, b) => b[1].change - a[1].change).slice(0, 5);
    const losers = stocks.filter(([, s]) => s.change < 0).sort((a, b) => a[1].change - b[1].change).slice(0, 5);

    const renderRows = (items) => items.map(([sym, s]) => `
      <div class="stock-row">
        <div><div class="sr-name">${sym}</div><div class="sr-sector">${s.sector}</div></div>
        <div style="text-align:right">
          <div class="sr-price">₹${s.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</div>
          <div class="sr-change ${s.change >= 0 ? 'up' : 'down'}">${s.change >= 0 ? '+' : ''}${s.change.toFixed(2)}%</div>
        </div>
      </div>
    `).join('');

    const g = $('#topGainers');
    const l = $('#topLosers');
    if (g) g.innerHTML = renderRows(gainers);
    if (l) l.innerHTML = renderRows(losers);
  }

  function renderSectorHeatmap() {
    const container = $('#sectorHeatmap');
    if (!container) return;
    container.innerHTML = MARKET_DATA.sectors.map((s) => {
      const intensity = Math.min(Math.abs(s.change) / 3, 1);
      const bg = s.change >= 0
        ? `rgba(34,197,94,${0.1 + intensity * 0.35})`
        : `rgba(239,68,68,${0.1 + intensity * 0.35})`;
      return `<div class="heatmap-cell" style="background:${bg}">
        <span class="hm-name">${s.name}</span>
        <span class="hm-val">${s.change >= 0 ? '+' : ''}${s.change.toFixed(2)}%</span>
      </div>`;
    }).join('');
  }

  function renderFlows() {
    const container = $('#flowsChart');
    if (!container) return;
    const fiiTotal = MARKET_DATA.flows.fii.reduce((a, b) => a + b.value, 0);
    const diiTotal = MARKET_DATA.flows.dii.reduce((a, b) => a + b.value, 0);
    const maxAbs = Math.max(Math.abs(fiiTotal), Math.abs(diiTotal));

    container.innerHTML = `
      <div class="flow-bar-container">
        <div class="flow-label">FII</div>
        <div class="flow-bar-track">
          <div class="flow-bar ${fiiTotal >= 0 ? 'positive' : 'negative'}" style="width:${(Math.abs(fiiTotal) / maxAbs * 80)}%">
            ₹${Math.abs(fiiTotal).toLocaleString()} Cr ${fiiTotal >= 0 ? '(Net Buy)' : '(Net Sell)'}
          </div>
        </div>
      </div>
      <div class="flow-bar-container">
        <div class="flow-label">DII</div>
        <div class="flow-bar-track">
          <div class="flow-bar ${diiTotal >= 0 ? 'positive' : 'negative'}" style="width:${(Math.abs(diiTotal) / maxAbs * 80)}%">
            ₹${Math.abs(diiTotal).toLocaleString()} Cr ${diiTotal >= 0 ? '(Net Buy)' : '(Net Sell)'}
          </div>
        </div>
      </div>
      <div style="display:flex;gap:12px;margin-top:12px;">
        ${MARKET_DATA.flows.fii.map((f, i) => {
          const dii = MARKET_DATA.flows.dii[i];
          return `<div style="flex:1;text-align:center">
            <div style="font-size:0.68rem;color:var(--text-muted);margin-bottom:4px">${f.date}</div>
            <div style="font-size:0.72rem;font-family:var(--font-mono);color:${f.value >= 0 ? 'var(--green)' : 'var(--red)'}">${f.value >= 0 ? '+' : ''}${f.value}</div>
            <div style="font-size:0.72rem;font-family:var(--font-mono);color:${dii.value >= 0 ? 'var(--green)' : 'var(--red)'}">${dii.value >= 0 ? '+' : ''}${dii.value}</div>
          </div>`;
        }).join('')}
      </div>
    `;
  }

  function renderInsights() {
    const container = $('#aiInsights');
    if (!container) return;
    const insights = [
      { type: 'Smart Money', text: 'FIIs turned net buyers in Banking for 3rd consecutive session — strongest buying in ICICI Bank and Axis Bank.' },
      { type: 'Momentum Shift', text: 'Power & Infra sectors showing breakout strength. NIFTY Infra index up 5.2% this week, highest weekly gain in 6 months.' },
      { type: 'Risk Alert', text: 'NIFTY IT is underperforming NIFTY 50 by 1.66% today. Consider hedging IT-heavy portfolios with sector puts.' },
    ];
    container.innerHTML = insights.map((ins) => `
      <div class="insight-item">
        <div class="ins-type">${ins.type}</div>
        <div class="ins-text">${ins.text}</div>
      </div>
    `).join('');
  }

  function renderPortfolio() {
    const container = $('#portfolioSummary');
    if (!container) return;
    const p = MARKET_DATA.portfolio;
    const pnl = p.current - p.invested;
    const pnlPct = ((pnl / p.invested) * 100).toFixed(2);
    const dayPnlPct = ((p.dayPnl / p.current) * 100).toFixed(2);

    container.innerHTML = `<div class="portfolio-grid">
      <div class="portfolio-stat">
        <div class="ps-label">Invested Value</div>
        <div class="ps-value">₹${(p.invested / 100000).toFixed(1)}L</div>
      </div>
      <div class="portfolio-stat">
        <div class="ps-label">Current Value</div>
        <div class="ps-value" style="color:var(--green)">₹${(p.current / 100000).toFixed(1)}L</div>
        <div class="ps-sub" style="color:var(--green)">+₹${(pnl / 1000).toFixed(1)}K (+${pnlPct}%)</div>
      </div>
      <div class="portfolio-stat">
        <div class="ps-label">Today's P&L</div>
        <div class="ps-value" style="color:var(--green)">+₹${(p.dayPnl / 1000).toFixed(1)}K</div>
        <div class="ps-sub" style="color:var(--green)">+${dayPnlPct}%</div>
      </div>
      <div class="portfolio-stat">
        <div class="ps-label">XIRR</div>
        <div class="ps-value" style="color:var(--accent-cyan)">${p.xirr}%</div>
        <div class="ps-sub" style="color:var(--text-muted)">${p.holdings} holdings</div>
      </div>
    </div>`;
  }

  // ============ OPPORTUNITY RADAR ============
  function initRadar() {
    renderSignalStats();
    renderSignals('all');
    initFilters();
  }

  function renderSignalStats() {
    const container = $('#signalStats');
    if (!container) return;
    const stats = [
      { value: SIGNALS_DATA.length, label: 'Total Signals Today', color: 'var(--accent-indigo)' },
      { value: SIGNALS_DATA.filter((s) => s.strength === 'high').length, label: 'High Conviction', color: 'var(--green)' },
      { value: SIGNALS_DATA.filter((s) => s.type === 'bulk' || s.type === 'insider').length, label: 'Smart Money Moves', color: 'var(--accent-purple)' },
      { value: SIGNALS_DATA.filter((s) => s.type === 'regulatory').length, label: 'Regulatory Changes', color: 'var(--orange)' },
    ];
    container.innerHTML = stats.map((s) => `
      <div class="stat-card">
        <div class="sc-value" style="color:${s.color}">${s.value}</div>
        <div class="sc-label">${s.label}</div>
      </div>
    `).join('');
  }

  function renderSignals(filter) {
    const container = $('#signalsFeed');
    if (!container) return;
    const filtered = filter === 'all' ? SIGNALS_DATA : SIGNALS_DATA.filter((s) => s.type === filter);
    container.innerHTML = filtered.map((s, i) => `
      <div class="signal-card" style="animation-delay:${i * 0.08}s">
        <div class="signal-strength ${s.strength}"></div>
        <div class="signal-body">
          <div class="signal-meta">
            <span class="signal-type ${s.type}">${s.type.toUpperCase()}</span>
            <span class="signal-stock">${s.stock}</span>
            <span class="signal-time">${s.time}</span>
          </div>
          <div class="signal-title">${s.title}</div>
          <div class="signal-desc">${s.desc}</div>
          <div class="signal-why">
            <div class="signal-why-label">🧠 Why This Matters</div>
            <div class="signal-why-text">${s.why}</div>
          </div>
        </div>
      </div>
    `).join('');
  }

  function initFilters() {
    $$('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        $$('.filter-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderSignals(btn.dataset.filter);
      });
    });
  }

  // ============ CHART INTELLIGENCE ============
  let chart = null;
  let candleSeries = null;

  function initChart() {
    const container = $('#chartContainer');
    if (!container || typeof LightweightCharts === 'undefined') return;

    // Clear old chart
    container.innerHTML = '';

    chart = LightweightCharts.createChart(container, {
      width: container.clientWidth,
      height: 430,
      layout: {
        background: { type: 'solid', color: 'transparent' },
        textColor: '#8b8d9e',
        fontFamily: 'Inter, sans-serif',
        fontSize: 11,
      },
      grid: {
        vertLines: { color: 'rgba(255,255,255,0.03)' },
        horzLines: { color: 'rgba(255,255,255,0.03)' },
      },
      crosshair: {
        mode: 0,
        vertLine: { color: 'rgba(99,102,241,0.3)', width: 1, style: 2, labelBackgroundColor: '#6366f1' },
        horzLine: { color: 'rgba(99,102,241,0.3)', width: 1, style: 2, labelBackgroundColor: '#6366f1' },
      },
      rightPriceScale: { borderColor: 'rgba(255,255,255,0.06)' },
      timeScale: { borderColor: 'rgba(255,255,255,0.06)', timeVisible: false },
    });

    candleSeries = chart.addCandlestickSeries({
      upColor: '#22c55e',
      downColor: '#ef4444',
      borderDownColor: '#ef4444',
      borderUpColor: '#22c55e',
      wickDownColor: '#ef4444',
      wickUpColor: '#22c55e',
    });

    updateChart($('#stockSelect').value);

    // Resize
    const ro = new ResizeObserver(() => {
      chart.applyOptions({ width: container.clientWidth });
    });
    ro.observe(container);

    // Stock selector
    $('#stockSelect').addEventListener('change', (e) => updateChart(e.target.value));

    // Timeframes
    $$('.tf-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        $$('.tf-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        updateChart($('#stockSelect').value);
      });
    });
  }

  function updateChart(symbol) {
    if (!candleSeries) return;
    const data = CANDLESTICK_DATA[symbol];
    if (!data) return;

    candleSeries.setData(data);
    chart.timeScale().fitContent();

    // Update info bar
    const stock = MARKET_DATA.stocks[symbol];
    if (stock) {
      $('#chartStockName').textContent = symbol;
      $('#chartPrice').textContent = `₹${stock.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
      const changeEl = $('#chartChange');
      changeEl.textContent = `${stock.change >= 0 ? '+' : ''}${stock.change.toFixed(2)}%`;
      changeEl.className = `chart-change ${stock.change >= 0 ? 'positive' : 'negative'}`;
    }

    // Update patterns
    updatePatterns(symbol);
  }

  function updatePatterns(symbol) {
    const patternData = PATTERNS_DATA[symbol];
    if (!patternData) return;

    // Patterns list
    const pl = $('#patternsList');
    if (pl) {
      pl.innerHTML = patternData.patterns.map((p) => `
        <div class="pattern-item">
          <div class="pi-name">${p.type === 'bullish' ? '🟢' : '🔴'} ${p.name}</div>
          <div class="pi-success ${p.success >= 70 ? 'high' : 'med'}">Backtest success: ${p.success}%</div>
          <div class="pi-desc">${p.desc}</div>
        </div>
      `).join('');
    }

    // Key levels
    const kl = $('#keyLevels');
    if (kl) {
      kl.innerHTML = `
        <div class="level-row"><span class="lr-label">Support 1</span><span class="lr-value support">₹${patternData.levels.s1.toLocaleString()}</span></div>
        <div class="level-row"><span class="lr-label">Support 2</span><span class="lr-value support">₹${patternData.levels.s2.toLocaleString()}</span></div>
        <div class="level-row"><span class="lr-label">Resistance 1</span><span class="lr-value resistance">₹${patternData.levels.r1.toLocaleString()}</span></div>
        <div class="level-row"><span class="lr-label">Resistance 2</span><span class="lr-value resistance">₹${patternData.levels.r2.toLocaleString()}</span></div>
      `;
    }

    // AI analysis
    const aa = $('#aiAnalysis');
    if (aa) aa.textContent = patternData.analysis;
  }

  // ============ MARKET CHAT ============
  function initChat() {
    const input = $('#chatInput');
    const sendBtn = $('#chatSendBtn');
    const messagesContainer = $('#chatMessages');

    function sendMessage() {
      const text = input.value.trim();
      if (!text) return;

      // Remove welcome screen
      const welcome = messagesContainer.querySelector('.chat-welcome');
      if (welcome) welcome.remove();

      // Add user message
      appendMessage('user', text);
      input.value = '';
      input.style.height = 'auto';

      // Show typing indicator
      const typingEl = document.createElement('div');
      typingEl.className = 'chat-msg assistant';
      typingEl.innerHTML = `
        <div class="chat-msg-avatar">IQ</div>
        <div class="chat-msg-content">
          <div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div>
        </div>`;
      messagesContainer.appendChild(typingEl);
      messagesContainer.scrollTop = messagesContainer.scrollHeight;

      // Simulate AI response
      setTimeout(() => {
        typingEl.remove();
        const response = getAIResponse(text);
        appendMessage('assistant', response.text, response.sources);
      }, 1500 + Math.random() * 1000);
    }

    if (sendBtn) sendBtn.addEventListener('click', sendMessage);
    if (input) {
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          sendMessage();
        }
      });
      // Auto-resize textarea
      input.addEventListener('input', () => {
        input.style.height = 'auto';
        input.style.height = Math.min(input.scrollHeight, 120) + 'px';
      });
    }

    // Smart prompts
    $$('.smart-prompt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        input.value = btn.dataset.prompt;
        input.dispatchEvent(new Event('input'));
        sendMessage();
      });
    });
  }

  function appendMessage(role, text, sources) {
    const container = $('#chatMessages');
    const msgEl = document.createElement('div');
    msgEl.className = `chat-msg ${role}`;

    let contentHtml = role === 'assistant' ? marked(text) : escapeHtml(text);
    if (sources && sources.length) {
      contentHtml += `<div class="chat-msg-source"><strong>Sources:</strong> ${sources.map((s) => `<a href="#">${s}</a>`).join(' · ')}</div>`;
    }

    msgEl.innerHTML = `
      <div class="chat-msg-avatar">${role === 'assistant' ? 'IQ' : 'GD'}</div>
      <div class="chat-msg-content">${contentHtml}</div>`;
    container.appendChild(msgEl);
    container.scrollTop = container.scrollHeight;
  }

  function getAIResponse(query) {
    const q = query.toLowerCase();
    if (q.includes('momentum')) return CHAT_RESPONSES['momentum'];
    if (q.includes('reliance') || q.includes('q3')) return CHAT_RESPONSES['reliance'];
    if (q.includes('fii') || q.includes('dii') || q.includes('flow')) return CHAT_RESPONSES['fii'];
    if (q.includes('52') || q.includes('high') || q.includes('breakout')) return CHAT_RESPONSES['52-week'];
    if (q.includes('risk') || q.includes('danger') || q.includes('caution')) return CHAT_RESPONSES['risks'];
    // Default
    return {
      text: `Great question! Based on my analysis of the current market data:\n\n**${query}**\n\nThe Indian market is showing broad-based strength with NIFTY 50 up 1.24% today. Key themes driving the market:\n\n1. **Sector Rotation**: Money moving from IT to Banking, Energy & Infra\n2. **FII Flows**: Selective buying in quality large-caps\n3. **Earnings Season**: Q3 results largely beating estimates\n\nI recommend focusing on stocks with strong momentum AND improving fundamentals. Would you like me to dig deeper into any specific sector or stock?`,
      sources: ['ET Markets Live Data', 'NSE Bhavcopy'],
    };
  }

  // Minimal markdown parser
  function marked(text) {
    return text
      .replace(/^### (.+)$/gm, '<h4>$1</h4>')
      .replace(/^## (.+)$/gm, '<h3 style="margin:12px 0 8px;font-size:1rem">$1</h3>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\|(.+)\|/g, (match) => {
        const cells = match.split('|').filter(Boolean).map((c) => c.trim());
        if (cells.every((c) => /^[-:]+$/.test(c))) return '';
        const tag = match.includes('---') ? 'th' : 'td';
        return `<tr>${cells.map((c) => `<${tag} style="padding:6px 10px;border:1px solid var(--border);font-size:0.82rem">${c}</${tag}>`).join('')}</tr>`;
      })
      .replace(/(<tr>.*<\/tr>\n?)+/gs, (m) => `<table style="border-collapse:collapse;width:100%;margin:8px 0">${m}</table>`)
      .replace(/^(\d+)\. (.+)$/gm, '<div style="margin:4px 0;padding-left:16px">$1. $2</div>')
      .replace(/\n\n/g, '<br><br>')
      .replace(/\n/g, '<br>');
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // ============ VIDEO ENGINE ============
  function initVideoEngine() {
    // Template selection
    $$('.video-template-card').forEach((card) => {
      card.addEventListener('click', () => {
        $$('.video-template-card').forEach((c) => c.classList.remove('selected'));
        card.classList.add('selected');
      });
    });

    // Generate button
    const genBtn = $('#generateVideoBtn');
    if (genBtn) {
      genBtn.addEventListener('click', () => {
        const selected = $('.video-template-card.selected');
        const template = selected ? selected.dataset.template : 'sector-rotation';
        generateAnimation(template);
      });
    }

    // Replay
    const replayBtn = $('#replayBtn');
    if (replayBtn) {
      replayBtn.addEventListener('click', () => generateAnimation('sector-rotation'));
    }
  }

  function generateAnimation(template) {
    const placeholder = $('.video-player-placeholder');
    const raceContainer = $('#raceChartContainer');

    if (placeholder) placeholder.style.display = 'none';
    if (raceContainer) raceContainer.style.display = 'block';

    animateRaceChart();
  }

  function animateRaceChart() {
    const barsContainer = $('#raceChartBars');
    const dateEl = $('#raceChartDate');
    if (!barsContainer) return;

    const { sectors, colors, frames, dates } = RACE_CHART_DATA;

    // Build bars
    barsContainer.innerHTML = sectors.map((s, i) => `
      <div class="race-bar-row">
        <div class="race-bar-label">${s}</div>
        <div class="race-bar-track">
          <div class="race-bar" id="race-bar-${i}" style="width:0%;background:${colors[i]}"></div>
        </div>
      </div>
    `).join('');

    let frameIdx = 0;
    function playFrame() {
      if (frameIdx >= frames.length) return;
      const frame = frames[frameIdx];
      if (dateEl) dateEl.textContent = dates[frameIdx];

      const maxVal = Math.max(...frame.map(Math.abs));
      frame.forEach((val, i) => {
        const bar = $(`#race-bar-${i}`);
        if (bar) {
          const width = Math.max((Math.abs(val) / (maxVal + 0.5)) * 85, 2);
          bar.style.width = width + '%';
          bar.textContent = (val >= 0 ? '+' : '') + val.toFixed(1) + '%';
          bar.style.background = val >= 0 ? colors[i] : '#ef4444';
        }
      });

      // Sort bars by value (animate reorder)
      const sorted = frame.map((v, i) => ({ i, v })).sort((a, b) => b.v - a.v);
      sorted.forEach((item, newIdx) => {
        const row = barsContainer.children[item.i];
        if (row) row.style.order = newIdx;
      });

      frameIdx++;
      if (frameIdx < frames.length) setTimeout(playFrame, 1200);
    }

    setTimeout(playFrame, 300);
  }

  // ============ NOTIFICATIONS ============
  function initNotifications() {
    const btn = $('#notifBtn');
    const panel = $('#notificationPanel');
    const closeBtn = $('#notifClose');

    if (btn) btn.addEventListener('click', () => panel.classList.toggle('open'));
    if (closeBtn) closeBtn.addEventListener('click', () => panel.classList.remove('open'));

    const list = $('#notifList');
    if (list) {
      list.innerHTML = NOTIFICATIONS.map((n) => `
        <div class="notif-item">
          <div class="ni-time">${n.time}</div>
          <div class="ni-text">${n.text}</div>
          <div class="ni-tag ${n.tag}">${n.tagLabel}</div>
        </div>
      `).join('');
    }

    // Click outside to close
    document.addEventListener('click', (e) => {
      if (panel && !panel.contains(e.target) && e.target !== btn && !btn.contains(e.target)) {
        panel.classList.remove('open');
      }
    });
  }

  // ============ LIVE API DATA FETCHING ============
  async function fetchLiveData() {
    try {
      const response = await fetch('/api/market');
      if (!response.ok) throw new Error('API down');
      const liveData = await response.json();
      
      if (liveData && liveData.stocks && liveData.indices) {
        // Update indices
        for (const [sym, data] of Object.entries(liveData.indices)) {
          const idx = MARKET_DATA.indices.find(i => i.name === sym);
          if (idx) {
            idx.value = data.value;
            idx.change = data.change;
            idx.points = data.points;
          }
        }
        
        // Update stocks
        for (const [sym, data] of Object.entries(liveData.stocks)) {
          if (MARKET_DATA.stocks[sym]) {
            MARKET_DATA.stocks[sym].price = data.price;
            MARKET_DATA.stocks[sym].change = data.change;
          }
        }
        
        // Update UI
        if ($('#view-dashboard').classList.contains('active')) {
          renderIndexCards();
          renderTopMovers();
        }
        
        const timeEl = $('#lastUpdated');
        if (timeEl) timeEl.textContent = 'Updated just now (Live API)';
      }
    } catch (e) {
      // Fallback: simulate movement if backend unavailable (e.g., hosted statically on GitHub Pages)
      Object.values(MARKET_DATA.stocks).forEach((stock) => {
        const delta = (Math.random() - 0.49) * 0.15;
        stock.price = +(stock.price * (1 + delta / 100)).toFixed(2);
        stock.change = +(stock.change + delta * 0.1).toFixed(2);
      });

      MARKET_DATA.indices.forEach((idx) => {
        const delta = (Math.random() - 0.49) * 0.08;
        idx.value = +(idx.value * (1 + delta / 100)).toFixed(2);
        idx.points = +(idx.points + delta * 10).toFixed(2);
        idx.change = +(idx.change + delta * 0.05).toFixed(2);
      });
      
      if ($('#view-dashboard').classList.contains('active')) {
        renderIndexCards();
        renderTopMovers();
      }
      const timeEl = $('#lastUpdated');
      if (timeEl) timeEl.textContent = 'Updated just now (Simulated)';
    }
  }

  // Fetch every 10 seconds
  function startLiveUpdates() {
    fetchLiveData();
    setInterval(fetchLiveData, 10000);
  }

  // ============ INIT ============
  function init() {
    initNavigation();
    initTicker();
    initClock();
    initDashboard();
    initRadar();
    initChat();
    initVideoEngine();
    initNotifications();
    startLiveUpdates();
  }

  // Start when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
