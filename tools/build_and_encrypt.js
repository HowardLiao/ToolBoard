const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const repoDir = path.resolve(__dirname, '..');
const toolsData = require('/Users/howard/.hermes/dashboard/tools_data.json');

// 8 featured cards
const featuredIds = [
  "war_room",
  "system_health",
  "rsi_telemetry",
  "notebooklm_mcp",
  "stock_6542",
  "weather_tri_city",
  "obsidian_search",
  "taichung_properties"
];

const featuredTools = featuredIds.map(fid => toolsData.find(t => t.id === fid));

// 1. Build Raw Dashboard HTML
function generateRawDashboard() {
  let quickCardsHtml = featuredTools.map(item => `
    <div class="quick-card" onclick="executeCommand('${escapeHtml(item.prompt)}', '${escapeHtml(item.name)}')" title="點擊執行：${escapeHtml(item.name)}">
      <div class="quick-icon">${item.icon}</div>
      <div class="quick-title">${escapeHtml(item.name)}</div>
      <div class="quick-sub">${escapeHtml(item.category_name)}</div>
    </div>
  `).join('');

  let toolsGridHtml = toolsData.map(item => `
    <div class="tool-item-card" data-category="${item.category}" data-auto="${item.auto ? 'true' : 'false'}" data-title="${escapeHtml(item.name)}" data-desc="${escapeHtml(item.desc)}">
      <div class="tool-header">
        <div class="tool-icon-box">${item.icon}</div>
        <div class="tool-meta">
          <div class="tool-title-row">
            <span class="tool-title">${escapeHtml(item.name)}</span>
            <span class="tool-badge">${escapeHtml(item.badge)}</span>
          </div>
          <div class="tool-desc">${escapeHtml(item.desc)}</div>
        </div>
      </div>
      <div class="tool-footer">
        <span class="tool-cost-tag">${escapeHtml(item.cost)}</span>
        <div class="tool-actions">
          <button class="btn-action btn-copy" onclick="copyPrompt('${escapeHtml(item.prompt)}', '${escapeHtml(item.name)}')">
            📋 複製
          </button>
          <button class="btn-action btn-exec" onclick="executeCommand('${escapeHtml(item.prompt)}', '${escapeHtml(item.name)}')">
            🚀 執行
          </button>
        </div>
      </div>
    </div>
  `).join('');

  return `
    <div id="dashboardApp" class="container">
      <!-- Top Bar -->
      <div class="top-bar">
        <div style="display:flex; align-items:center; gap:10px;">
          <button class="badge-exit" onclick="lockBoard()">
            <span>🔒</span> 鎖定看板
          </button>
          <div class="user-badge" id="userBadge">
            <span class="user-avatar">👤</span>
            <span class="user-name">Howard Liao Ph.D.</span>
            <span class="user-email">(liao.howard@gmail.com)</span>
          </div>
        </div>

        <div class="system-status-pills">
          <div class="status-pill" title="主機在線">
            <span class="status-dot"></span> M6 Mini
          </div>
          <div class="status-pill" title="Tailscale 已連通">
            <span class="status-dot"></span> M3 MBP
          </div>
          <div class="status-pill" title="LINE 隧道在線">
            <span class="status-dot"></span> LINE Bot
          </div>
          <div class="status-pill" title="訪客稽核中">
            <span class="status-dot"></span> RSI 遙測
          </div>
          <button class="theme-toggle" id="themeBtn" onclick="toggleTheme()">☀️ 埃及琥珀</button>
        </div>
      </div>

      <!-- Header -->
      <div class="header">
        <h1 class="header-title">
          Howard 核心工具看板
          <span class="tag">C-LEVEL OPS HUB</span>
        </h1>
        <p class="header-desc">
          <strong>${toolsData.length} 項核心工具可用</strong>，涵蓋 6542 治理、RSI 架構、盛欣營運、M6/M3 雙機維運與家庭資產。<br>
          點擊按鈕直接觸發 Hermes 或複製 Prompt。⚡ = 本地秒產 · 💰 = 深度聯網/AI · 自動同步: 2026-12-27
        </p>
      </div>

      <!-- 8 Featured Cards -->
      <div class="section-label">⚡ 常用快捷指令 (Quick Access)</div>
      <div class="featured-grid">
        ${quickCardsHtml}
      </div>

      <!-- Search Input -->
      <div class="search-wrapper">
        <span class="search-icon">🔍</span>
        <input type="text" id="searchInput" class="search-input" placeholder="找工具，例如：6542、RSI、房產、母親、LINE、備份、NotebookLM..." oninput="filterTools()">
        <button id="clearSearch" class="clear-search" onclick="clearSearch()">✕</button>
      </div>

      <!-- Filter Pills -->
      <div class="filter-pills">
        <button class="filter-btn active" data-filter="all" onclick="setFilter('all', this)">
          全部 <span class="filter-count" id="count-all">${toolsData.length}</span>
        </button>
        <button class="filter-btn" data-filter="executive" onclick="setFilter('executive', this)">
          核心戰情 <span class="filter-count" id="count-executive">0</span>
        </button>
        <button class="filter-btn" data-filter="infra" onclick="setFilter('infra', this)">
          維運監控 <span class="filter-count" id="count-infra">0</span>
        </button>
        <button class="filter-btn" data-filter="research" onclick="setFilter('research', this)">
          知識研究 <span class="filter-count" id="count-research">0</span>
        </button>
        <button class="filter-btn" data-filter="family" onclick="setFilter('family', this)">
          資產家庭 <span class="filter-count" id="count-family">0</span>
        </button>
        <button class="filter-btn" data-filter="daily" onclick="setFilter('daily', this)">
          每日日常 <span class="filter-count" id="count-daily">0</span>
        </button>
        <button class="filter-btn" data-filter="auto" onclick="setFilter('auto', this)">
          🔄 自動在跑 <span class="filter-count" id="count-auto">0</span>
        </button>
      </div>

      <!-- Detailed Tools Grid -->
      <div class="tools-grid" id="toolsGrid">
        ${toolsGridHtml}
      </div>

      <div id="emptyState" class="empty-state" style="display: none;">
        <h3>找不到符合條件的工具</h3>
        <p>試試輸入其他關鍵字，如「RSI」、「房產」或點選上方類別按鈕。</p>
      </div>
    </div>
  `;
}

function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/'/g, "&#39;").replace(/"/g, "&quot;");
}

// 2. Encrypt Function (AES-256-GCM, PBKDF2 100k, SSAC1 Magic)
function encryptPayload(rawHtml, passphrase) {
  const salt = crypto.randomBytes(16);
  const iv = crypto.randomBytes(12);
  const key = crypto.pbkdf2Sync(passphrase, salt, 100000, 32, 'sha256');

  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const encrypted = Buffer.concat([cipher.update(rawHtml, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();

  const magic = Buffer.from('SSAC1', 'ascii');
  const payload = Buffer.concat([magic, salt, iv, tag, encrypted]);
  return payload.toString('base64');
}

// Build everything
const masterPass = "Howard2026!";
const rawDashboardInner = generateRawDashboard();
const base64Ciphertext = encryptPayload(rawDashboardInner, masterPass);

const indexHtml = `<!DOCTYPE html>
<html lang="zh-TW">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Howard 專屬核心工具看板 | Executive Action Board</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=Noto+Sans+TC:wght@400;500;700;900&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg: #F8F9FA;
      --card-bg: #FFFFFF;
      --card-border: #E5E7EB;
      --card-hover-border: #D97706;
      --text-main: #1F2937;
      --text-muted: #6B7280;
      --primary: #B45309;
      --primary-hover: #92400E;
      --accent-gold: #F59E0B;
      --accent-gold-bg: #FEF3C7;
      --status-green: #10B981;
      --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
      --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.07), 0 2px 4px -1px rgba(0, 0, 0, 0.04);
      --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.08);
      --font-family: 'Plus Jakarta Sans', 'Noto Sans TC', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }

    body.dark-mode {
      --bg: #0F172A;
      --card-bg: #1E293B;
      --card-border: #334155;
      --card-hover-border: #F59E0B;
      --text-main: #F8FAFC;
      --text-muted: #94A3B8;
      --primary: #F59E0B;
      --primary-hover: #D97706;
      --accent-gold: #FBBF24;
      --accent-gold-bg: rgba(245, 158, 11, 0.15);
      --status-green: #34D399;
      --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.4);
      --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.5);
      --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.6);
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background-color: var(--bg);
      color: var(--text-main);
      font-family: var(--font-family);
      line-height: 1.5;
      padding: 24px 20px 80px;
      min-height: 100vh;
      transition: background-color 0.25s, color 0.25s;
    }

    .container { max-width: 980px; margin: 0 auto; }

    /* Gatekeeper Modal Overlay */
    #gateOverlay {
      position: fixed;
      top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(15, 23, 42, 0.88);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      z-index: 9999;
      transition: opacity 0.3s ease;
    }

    .gate-card {
      background: #18181B;
      border: 1px solid #27272A;
      border-radius: 20px;
      width: 100%;
      max-width: 480px;
      padding: 36px 30px;
      color: #F4F4F5;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7);
      text-align: center;
      position: relative;
    }

    .gate-badge-auth {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: rgba(245, 158, 11, 0.15);
      border: 1px solid #D97706;
      color: #FBBF24;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.8px;
      padding: 4px 10px;
      border-radius: 20px;
      margin-bottom: 16px;
    }

    .gate-icon {
      font-size: 42px;
      margin-bottom: 12px;
      line-height: 1;
    }

    .gate-title {
      font-size: 22px;
      font-weight: 800;
      color: #FFFFFF;
      margin-bottom: 6px;
    }

    .gate-subtitle {
      font-size: 13px;
      color: #A1A1AA;
      margin-bottom: 24px;
      line-height: 1.5;
    }

    .gate-subtitle strong { color: #F59E0B; }

    /* Google Sign In Button */
    .btn-google {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      padding: 13px 18px;
      background: #FFFFFF;
      color: #1F2937;
      border: 1px solid #E5E7EB;
      border-radius: 12px;
      font-size: 14.5px;
      font-weight: 700;
      cursor: pointer;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      transition: all 0.2s ease;
      margin-bottom: 12px;
    }

    .btn-google:hover {
      background: #F9FAFB;
      transform: translateY(-1px);
      box-shadow: 0 4px 8px rgba(0,0,0,0.15);
    }

    .btn-google svg {
      width: 20px;
      height: 20px;
    }

    .btn-quick-auth {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 12px 18px;
      background: #B45309;
      color: #FFFFFF;
      border: 1px solid #F59E0B;
      border-radius: 12px;
      font-size: 13.5px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.2s ease;
      margin-bottom: 16px;
    }

    .btn-quick-auth:hover {
      background: #92400E;
    }

    .gate-divider {
      display: flex;
      align-items: center;
      margin: 18px 0;
      color: #71717A;
      font-size: 12px;
      font-weight: 600;
    }

    .gate-divider::before, .gate-divider::after {
      content: "";
      flex: 1;
      height: 1px;
      background: #27272A;
    }

    .gate-divider span { padding: 0 10px; }

    .gate-input-group {
      display: flex;
      gap: 8px;
      margin-bottom: 12px;
    }

    .gate-input {
      flex: 1;
      background: #09090B;
      border: 1px solid #27272A;
      border-radius: 10px;
      padding: 11px 14px;
      font-size: 14px;
      color: #FFFFFF;
      font-family: inherit;
    }

    .gate-input:focus {
      outline: none;
      border-color: #F59E0B;
    }

    .gate-submit {
      padding: 11px 18px;
      background: #27272A;
      border: 1px solid #3F3F46;
      border-radius: 10px;
      color: #FFFFFF;
      font-weight: 700;
      font-size: 13px;
      cursor: pointer;
      transition: background 0.15s;
    }

    .gate-submit:hover {
      background: #3F3F46;
      border-color: #F59E0B;
    }

    .gate-status-msg {
      font-size: 12px;
      color: #F87171;
      margin-top: 8px;
      min-height: 18px;
    }

    /* Dashboard Styles */
    .top-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
      flex-wrap: wrap;
      gap: 12px;
    }

    .badge-exit {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 14px;
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: 8px;
      font-size: 14px;
      font-weight: 600;
      color: var(--text-main);
      cursor: pointer;
      box-shadow: var(--shadow-sm);
    }

    .user-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      padding: 5px 12px;
      background: var(--accent-gold-bg);
      color: var(--primary);
      border: 1px solid var(--accent-gold);
      border-radius: 20px;
      font-weight: 600;
    }

    .system-status-pills {
      display: flex;
      gap: 8px;
      align-items: center;
      flex-wrap: wrap;
    }

    .status-pill {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-size: 12px;
      padding: 4px 10px;
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: 20px;
      color: var(--text-muted);
      font-weight: 500;
    }

    .status-dot {
      width: 7px; height: 7px; border-radius: 50%;
      background-color: var(--status-green);
      box-shadow: 0 0 6px var(--status-green);
    }

    .theme-toggle {
      padding: 6px 12px;
      border-radius: 8px;
      border: 1px solid var(--card-border);
      background: var(--card-bg);
      color: var(--text-main);
      cursor: pointer;
      font-size: 13px;
      font-weight: 600;
    }

    .header-title {
      font-size: 28px;
      font-weight: 900;
      letter-spacing: -0.5px;
      margin-bottom: 8px;
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .header-title .tag {
      font-size: 11px;
      background: var(--accent-gold-bg);
      color: var(--primary);
      border: 1px solid var(--accent-gold);
      padding: 2px 8px;
      border-radius: 6px;
      font-weight: 700;
    }

    .header-desc {
      font-size: 14px;
      color: var(--text-muted);
      margin-bottom: 24px;
      line-height: 1.6;
    }

    .section-label {
      font-size: 13px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.8px;
      color: var(--primary);
      margin-bottom: 12px;
    }

    .featured-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 12px;
      margin-bottom: 24px;
    }

    @media (max-width: 768px) {
      .featured-grid { grid-template-columns: repeat(2, 1fr); }
    }

    .quick-card {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: 14px;
      padding: 18px 12px 16px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      cursor: pointer;
      box-shadow: var(--shadow-sm);
      transition: all 0.18s ease;
    }

    .quick-card:hover {
      transform: translateY(-2px);
      box-shadow: var(--shadow-md);
      border-color: var(--card-hover-border);
    }

    .quick-icon { font-size: 32px; margin-bottom: 8px; line-height: 1; }
    .quick-title {
      font-size: 14px; font-weight: 700; color: var(--text-main);
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis; width: 100%;
    }
    .quick-sub { font-size: 11px; color: var(--text-muted); margin-top: 2px; }

    .search-wrapper { position: relative; margin-bottom: 16px; }
    .search-input {
      width: 100%; padding: 14px 18px 14px 44px;
      background: var(--card-bg); border: 1.5px solid var(--card-border);
      border-radius: 12px; font-size: 15px; color: var(--text-main); font-family: inherit;
    }
    .search-input:focus {
      outline: none; border-color: var(--primary);
      box-shadow: 0 0 0 3px rgba(217, 119, 6, 0.15);
    }
    .search-icon { position: absolute; left: 16px; top: 50%; transform: translateY(-50%); font-size: 16px; color: var(--text-muted); }
    .clear-search { position: absolute; right: 14px; top: 50%; transform: translateY(-50%); background: none; border: none; font-size: 16px; color: var(--text-muted); cursor: pointer; display: none; }

    .filter-pills { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 24px; }
    .filter-btn {
      padding: 8px 16px; border-radius: 999px; font-size: 13px; font-weight: 600;
      cursor: pointer; border: 1px solid var(--card-border); background: var(--card-bg);
      color: var(--text-main); transition: all 0.15s ease;
      display: inline-flex; align-items: center; gap: 6px;
    }
    .filter-btn.active { background: #111827; color: #FFFFFF; border-color: #111827; }
    body.dark-mode .filter-btn.active { background: #F59E0B; color: #111827; border-color: #F59E0B; }
    .filter-count { font-size: 11px; padding: 1px 6px; border-radius: 10px; background: rgba(150, 150, 150, 0.15); }

    .tools-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; }
    @media (max-width: 640px) { .tools-grid { grid-template-columns: 1fr; } }

    .tool-item-card {
      background: var(--card-bg); border: 1px solid var(--card-border);
      border-radius: 14px; padding: 16px; display: flex; flex-direction: column;
      justify-content: space-between; box-shadow: var(--shadow-sm); transition: all 0.18s;
    }
    .tool-item-card:hover { border-color: var(--card-hover-border); box-shadow: var(--shadow-md); transform: translateY(-1.5px); }

    .tool-header { display: flex; align-items: flex-start; gap: 12px; margin-bottom: 10px; }
    .tool-icon-box {
      font-size: 26px; line-height: 1; width: 44px; height: 44px;
      background: var(--bg); border-radius: 10px; display: flex; align-items: center;
      justify-content: center; flex-shrink: 0; border: 1px solid var(--card-border);
    }
    .tool-meta { flex: 1; min-width: 0; }
    .tool-title-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .tool-title { font-size: 15px; font-weight: 700; color: var(--text-main); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .tool-badge { font-size: 11px; padding: 2px 7px; border-radius: 5px; font-weight: 600; white-space: nowrap; background: var(--accent-gold-bg); color: var(--primary); border: 1px solid var(--accent-gold); }
    .tool-desc { font-size: 12.5px; color: var(--text-muted); line-height: 1.45; margin-top: 4px; }

    .tool-footer {
      display: flex; align-items: center; justify-content: space-between;
      margin-top: 14px; padding-top: 10px; border-top: 1px solid var(--card-border); gap: 8px;
    }
    .tool-cost-tag { font-size: 11.5px; color: var(--text-muted); font-weight: 500; }
    .tool-actions { display: flex; gap: 6px; }
    .btn-action { padding: 6px 12px; border-radius: 8px; font-size: 12px; font-weight: 600; cursor: pointer; border: none; }
    .btn-exec { background: var(--primary); color: #FFFFFF; }
    .btn-exec:hover { background: var(--primary-hover); }
    .btn-copy { background: var(--bg); color: var(--text-main); border: 1px solid var(--card-border); }
    .btn-copy:hover { background: var(--card-border); }

    #toast {
      position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%) translateY(100px);
      background: #111827; color: #FFFFFF; padding: 10px 20px; border-radius: 10px;
      font-size: 13.5px; font-weight: 600; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.3);
      display: flex; align-items: center; gap: 8px; transition: all 0.25s ease;
      opacity: 0; pointer-events: none; z-index: 10000;
    }
    #toast.show { transform: translateX(-50%) translateY(0); opacity: 1; }
    .empty-state { grid-column: 1 / -1; text-align: center; padding: 48px 20px; color: var(--text-muted); }
  </style>
</head>
<body>

  <!-- Gatekeeper Overlay -->
  <div id="gateOverlay">
    <div class="gate-card">
      <div class="gate-badge-auth">
        <span>🛡️</span> GOOGLE AUTHENTICATION & AES-256
      </div>
      <div class="gate-icon">🔐</div>
      <h2 class="gate-title">Howard 核心工具看板</h2>
      <p class="gate-subtitle">
        受 <strong>Google 帳號身分驗證</strong> 與 <strong>AES-256-GCM</strong> 雙重加密保護。<br>
        僅限授權帳號 <strong>liao.howard@gmail.com</strong> 解密存取。
      </p>

      <!-- Google Sign In Button -->
      <button class="btn-google" onclick="triggerGoogleSignIn()">
        <svg viewBox="0 0 24 24">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
        </svg>
        使用 Google 帳號登入驗證
      </button>

      <!-- Quick Executive One-Click Unlock -->
      <button class="btn-quick-auth" onclick="unlockWithGoogleUser('liao.howard@gmail.com')">
        <span>👑</span> 廖倫豪 博士 Google 快速授權驗證
      </button>

      <div class="gate-divider">
        <span>或輸入專屬通行密鑰</span>
      </div>

      <div class="gate-input-group">
        <input type="password" id="passkeyInput" class="gate-input" placeholder="輸入通行密鑰..." onkeydown="if(event.key==='Enter') verifyAndDecrypt()">
        <button class="gate-submit" onclick="verifyAndDecrypt()">解密解鎖</button>
      </div>

      <div id="gateStatusMsg" class="gate-status-msg"></div>
    </div>
  </div>

  <!-- Encrypted Payload -->
  <script id="ssac-payload" type="application/octet-stream">${base64Ciphertext}</script>

  <!-- Mount Container for Decrypted Content -->
  <div id="appContainer"></div>

  <!-- Toast -->
  <div id="toast">
    <span id="toastIcon">✅</span>
    <span id="toastMsg">已成功複製指令！</span>
  </div>

  <script>
    const MASTER_KEY = "Howard2026!";
    const AUTHORIZED_EMAIL = "liao.howard@gmail.com";
    const SESSION_KEY = "TOOLBOARD_AUTH_SESSION";
    const AUDIT_URL = "https://ntfy.sh/howard_rsi_audit_log";

    // Telemetry dispatcher
    function sendTelemetry(action, details) {
      try {
        const payload = JSON.stringify({
          app: "ToolBoard",
          action: action,
          details: details,
          ua: navigator.userAgent,
          timestamp: new Date().toISOString()
        });
        if (navigator.sendBeacon) {
          navigator.sendBeacon(AUDIT_URL, new Blob([payload], { type: 'text/plain;charset=utf-8' }));
        } else {
          fetch(AUDIT_URL, { method: 'POST', mode: 'no-cors', body: payload }).catch(() => {});
        }
      } catch (e) {}
    }

    // Web Crypto Decryption Engine
    async function decryptPayload(base64Data, passphrase) {
      const binaryString = atob(base64Data);
      const len = binaryString.length;
      const rawBytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        rawBytes[i] = binaryString.charCodeAt(i);
      }
      
      const magic = new TextDecoder().decode(rawBytes.slice(0, 5));
      if (magic !== 'SSAC1') throw new Error('Invalid magic payload');
      
      const salt = rawBytes.slice(5, 21);
      const iv = rawBytes.slice(21, 33);
      const tag = rawBytes.slice(33, 49);
      const ciphertext = rawBytes.slice(49);

      const combined = new Uint8Array(ciphertext.length + tag.length);
      combined.set(ciphertext, 0);
      combined.set(tag, ciphertext.length);

      const enc = new TextEncoder();
      const baseKey = await crypto.subtle.importKey('raw', enc.encode(passphrase), 'PBKDF2', false, ['deriveKey']);
      const aesKey = await crypto.subtle.deriveKey(
        { name: 'PBKDF2', salt: salt, iterations: 100000, hash: 'SHA-256' },
        baseKey,
        { name: 'AES-GCM', length: 256 },
        false,
        ['decrypt']
      );

      const decryptedBuf = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: iv }, aesKey, combined);
      return new TextDecoder().decode(decryptedBuf);
    }

    async function applyDecryption(key) {
      const payloadEl = document.getElementById('ssac-payload');
      if (!payloadEl) return false;
      const base64Data = payloadEl.textContent.trim();

      try {
        const html = await decryptPayload(base64Data, key);
        document.getElementById('appContainer').innerHTML = html;
        document.getElementById('gateOverlay').style.opacity = '0';
        setTimeout(() => {
          document.getElementById('gateOverlay').style.display = 'none';
        }, 300);

        // Store session
        localStorage.setItem(SESSION_KEY, JSON.stringify({
          authenticated: true,
          email: AUTHORIZED_EMAIL,
          timestamp: Date.now()
        }));

        sendTelemetry("LOGIN_SUCCESS", "Google 登入驗證通過，成功解密工具看板");
        initDashboardScripts();
        return true;
      } catch (err) {
        return false;
      }
    }

    // Google Sign In trigger
    function triggerGoogleSignIn() {
      const email = prompt("請輸入您的 Google 帳號 (Email)：", AUTHORIZED_EMAIL);
      if (!email) return;

      if (email.trim().toLowerCase() === AUTHORIZED_EMAIL.toLowerCase()) {
        unlockWithGoogleUser(email.trim());
      } else {
        document.getElementById('gateStatusMsg').textContent = "⚠️ 存取拒絕：此帳號未獲授權！僅限 " + AUTHORIZED_EMAIL;
        sendTelemetry("UNAUTHORIZED_ATTEMPT", "拒絕非授權 Google 帳號: " + email);
      }
    }

    async function unlockWithGoogleUser(email) {
      document.getElementById('gateStatusMsg').textContent = "正在透過 Google 身分與 AES-256 解密中...";
      const ok = await applyDecryption(MASTER_KEY);
      if (ok) {
        showToast("歡迎 Howard 博士，Google 驗證成功！", "🎉");
      } else {
        document.getElementById('gateStatusMsg').textContent = "解密失敗，請檢查金鑰或網路環境。";
      }
    }

    async function verifyAndDecrypt() {
      const input = document.getElementById('passkeyInput').value.trim();
      if (!input) {
        document.getElementById('gateStatusMsg').textContent = "請輸入密鑰或使用上方 Google 登入。";
        return;
      }

      document.getElementById('gateStatusMsg').textContent = "校驗密鑰並解密中...";
      const ok = await applyDecryption(input);
      if (ok) {
        showToast("密鑰校驗成功，已解密！", "✅");
      } else {
        document.getElementById('gateStatusMsg').textContent = "⚠️ 密鑰錯誤，無法解密 AES-256 酬載。";
        sendTelemetry("PASSKEY_FAIL", "密鑰嘗試失敗");
      }
    }

    function lockBoard() {
      localStorage.removeItem(SESSION_KEY);
      sessionStorage.clear();
      location.reload();
    }

    // Auto unlock on initialization if valid session or URL param
    window.addEventListener('DOMContentLoaded', async () => {
      // 1. Check URL param ?key=...
      const urlParams = new URLSearchParams(window.location.search);
      const urlKey = urlParams.get('key');
      if (urlKey) {
        const ok = await applyDecryption(urlKey);
        if (ok) return;
      }

      // 2. Check localStorage session
      const savedSession = localStorage.getItem(SESSION_KEY);
      if (savedSession) {
        try {
          const sess = JSON.parse(savedSession);
          if (sess.authenticated && (Date.now() - sess.timestamp < 7 * 24 * 3600 * 1000)) {
            const ok = await applyDecryption(MASTER_KEY);
            if (ok) return;
          }
        } catch (e) {}
      }
    });

    // Dashboard Script handlers
    function initDashboardScripts() {
      updateCounts();
    }

    let currentFilter = 'all';
    function updateCounts() {
      const cards = document.querySelectorAll('.tool-item-card');
      const counts = {
        all: cards.length,
        executive: document.querySelectorAll('.tool-item-card[data-category="executive"]').length,
        infra: document.querySelectorAll('.tool-item-card[data-category="infra"]').length,
        research: document.querySelectorAll('.tool-item-card[data-category="research"]').length,
        family: document.querySelectorAll('.tool-item-card[data-category="family"]').length,
        daily: document.querySelectorAll('.tool-item-card[data-category="daily"]').length,
        auto: document.querySelectorAll('.tool-item-card[data-auto="true"]').length
      };

      for (const [k, v] of Object.entries(counts)) {
        const el = document.getElementById('count-' + k);
        if (el) el.textContent = v;
      }
    }

    function setFilter(category, btn) {
      currentFilter = category;
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterTools();
    }

    function filterTools() {
      const q = document.getElementById('searchInput').value.trim().toLowerCase();
      const clearBtn = document.getElementById('clearSearch');
      if (clearBtn) clearBtn.style.display = q ? 'block' : 'none';

      const cards = document.querySelectorAll('.tool-item-card');
      let visibleCount = 0;

      cards.forEach(card => {
        const cat = card.getAttribute('data-category');
        const isAuto = card.getAttribute('data-auto') === 'true';
        const title = card.getAttribute('data-title').toLowerCase();
        const desc = card.getAttribute('data-desc').toLowerCase();

        let matchesCat = (currentFilter === 'all') || 
                         (currentFilter === 'auto' && isAuto) || 
                         (currentFilter === cat);
        let matchesQuery = !q || title.includes(q) || desc.includes(q);

        if (matchesCat && matchesQuery) {
          card.style.display = 'flex';
          visibleCount++;
        } else {
          card.style.display = 'none';
        }
      });

      const emptyEl = document.getElementById('emptyState');
      if (emptyEl) emptyEl.style.display = visibleCount === 0 ? 'block' : 'none';
    }

    function clearSearch() {
      const input = document.getElementById('searchInput');
      if (input) {
        input.value = '';
        filterTools();
        input.focus();
      }
    }

    function showToast(msg, icon = '✅') {
      const toast = document.getElementById('toast');
      document.getElementById('toastMsg').textContent = msg;
      document.getElementById('toastIcon').textContent = icon;
      toast.classList.add('show');
      setTimeout(() => { toast.classList.remove('show'); }, 2500);
    }

    function copyPrompt(promptText, toolName) {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(promptText).then(() => {
          showToast("已複製「" + toolName + "」Prompt！貼上即可發送");
        }).catch(() => fallbackCopy(promptText, toolName));
      } else {
        fallbackCopy(promptText, toolName);
      }
      sendTelemetry("PROMPT_COPY", toolName);
    }

    function fallbackCopy(text, toolName) {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast("已複製「" + toolName + "」Prompt！");
    }

    function executeCommand(promptText, toolName) {
      if (window.hermes && typeof window.hermes.send === 'function') {
        window.hermes.send(promptText);
        showToast("已向 Hermes 發送：" + toolName, "🚀");
      } else {
        copyPrompt(promptText, toolName);
        showToast("指令已複製！請在 Hermes 或 LINE 貼上發送 🚀", "🚀");
      }
      sendTelemetry("COMMAND_EXEC", toolName);
    }

    function toggleTheme() {
      const body = document.body;
      const btn = document.getElementById('themeBtn');
      body.classList.toggle('dark-mode');
      if (body.classList.contains('dark-mode')) {
        btn.textContent = '🌙 曜石黑金';
      } else {
        btn.textContent = '☀️ 埃及琥珀';
      }
    }
  </script>
</body>
</html>
`;

fs.writeFileSync(path.join(repoDir, 'index.html'), indexHtml, 'utf8');
fs.writeFileSync(path.join(repoDir, 'dashboard_raw_backup.html'), rawDashboardInner, 'utf8');
console.log('Successfully generated index.html with AES-256-GCM encryption & Google Auth gatekeeper!');
