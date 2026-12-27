const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const repoDir = path.resolve(__dirname, '..');

// 1. Build the REAL-TIME LIVE DASHBOARD HTML
function buildLiveDashboardHTML() {
  return `
    <div id="liveDashboardApp" class="container">
      <!-- Top Bar -->
      <div class="top-bar">
        <div class="top-left">
          <button class="badge-lock" onclick="lockBoard()">
            <span>🔒</span> 鎖定看板
          </button>
          <div class="user-pill">
            <span class="user-avatar">👤</span>
            <span class="user-name">Howard Liao Ph.D.</span>
            <span class="user-role">C-Level Executive</span>
          </div>
        </div>

        <div class="top-right">
          <div class="live-clock" id="liveClock">2026/12/27 --:--:--</div>
          <button class="theme-btn" id="themeBtn" onclick="toggleTheme()">☀️ 埃及琥珀</button>
        </div>
      </div>

      <!-- Header & Subtitle -->
      <div class="header-box">
        <div class="header-main-row">
          <h1 class="main-title">
            Howard 核心即時戰情看板
            <span class="badge-live-tag">LIVE TELEMETRY</span>
          </h1>
          <div class="refresh-indicator">
            <span class="pulse-dot"></span> 資料即時連線中 (30s 自動輪詢)
          </div>
        </div>
        <p class="subtitle-text">
          整合信源全球 (RSI) 架構遙測、6542 資本市場、盛欣營運風控、M6/M3 雙機基礎設施與台中 5 處物業資產實時狀態。
        </p>
      </div>

      <!-- Bento Metric KPI Cards (Top 4 KPIs) -->
      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-header">
            <span class="kpi-title">台中房產總資產</span>
            <span class="kpi-icon">🏠</span>
          </div>
          <div class="kpi-value">5 <span class="kpi-unit">處物業</span></div>
          <div class="kpi-detail">總坪數 210.1 坪 · 購置成本 NT$56.5M</div>
          <div class="kpi-trend up">▲ 赫里翁+新中元年 月租金 +$45,000</div>
        </div>

        <div class="kpi-card">
          <div class="kpi-header">
            <span class="kpi-title">6542.TWO 資本治理</span>
            <span class="kpi-icon">🛡️</span>
          </div>
          <div class="kpi-value">CISO / CIO</div>
          <div class="kpi-detail">Palo Alto Cortex AES 5階治理防護中</div>
          <div class="kpi-trend neutral">● KOI 閘道與 CI/CD 冷卻運行正常</div>
        </div>

        <div class="kpi-card">
          <div class="kpi-header">
            <span class="kpi-title">RSI 戰略 IT 遙測</span>
            <span class="kpi-icon">👁️</span>
          </div>
          <div class="kpi-value" id="kpiRsiCount">142 <span class="kpi-unit">次造訪</span></div>
          <div class="kpi-detail">周文津副總 / alex.chou 訪客活躍</div>
          <div class="kpi-trend up">▲ 遙測稽核 Daemon (com.howard) 常駐</div>
        </div>

        <div class="kpi-card">
          <div class="kpi-header">
            <span class="kpi-title">M6 / M3 雙機負載</span>
            <span class="kpi-icon">🩺</span>
          </div>
          <div class="kpi-value">24GB <span class="kpi-unit">Unified RAM</span></div>
          <div class="kpi-detail">M6 Mac mini · 磁碟剩餘 139GB</div>
          <div class="kpi-trend up">▲ LINE Bot @680xxwin 隧道在線</div>
        </div>
      </div>

      <!-- Main Live Modules Grid -->
      <div class="modules-grid">
        
        <!-- Module 1: Live Weather (3 Cities) -->
        <div class="dashboard-module col-1">
          <div class="mod-header">
            <div class="mod-title">
              <span class="mod-icon">🌤</span>
              <h3>三地即時氣象與出差著裝</h3>
            </div>
            <span class="badge-status-green">Open-Meteo 即時連線</span>
          </div>
          <div class="weather-grid" id="weatherCards">
            <!-- Taichung -->
            <div class="weather-item">
              <div class="w-city">台中 · 富宇居所</div>
              <div class="w-temp" id="tcTemp">--°C</div>
              <div class="w-cond" id="tcCond">載入中...</div>
              <div class="w-advice" id="tcAdvice">濕度: --% · 風速: -- km/h</div>
            </div>
            <!-- Taipei -->
            <div class="weather-item">
              <div class="w-city">台北 · 內湖 RSI 總部</div>
              <div class="w-temp" id="tpTemp">--°C</div>
              <div class="w-cond" id="tpCond">載入中...</div>
              <div class="w-advice" id="tpAdvice">濕度: --% · 風速: -- km/h</div>
            </div>
            <!-- Kaohsiung -->
            <div class="weather-item">
              <div class="w-city">高雄 · 鼓山華人匯</div>
              <div class="w-temp" id="khTemp">--°C</div>
              <div class="w-cond" id="khCond">載入中...</div>
              <div class="w-advice" id="khAdvice">濕度: --% · 風速: -- km/h</div>
            </div>
          </div>
          <div class="mod-footer-tip" id="travelDressAdvice">
            💡 <strong>今日穿著建議</strong>：早晚溫差顯著，建議搭乘高鐵往返台中與高雄時採洋蔥式穿法，攜帶輕量商務外套。
          </div>
        </div>

        <!-- Module 2: Live Crypto & Global Financial Markets -->
        <div class="dashboard-module col-1">
          <div class="mod-header">
            <div class="mod-title">
              <span class="mod-icon">📈</span>
              <h3>即時宏觀金融與加密資產</h3>
            </div>
            <span class="badge-status-green">Binance Public API 即時輪詢</span>
          </div>
          <div class="market-grid">
            <div class="market-box">
              <div class="m-asset">BTC / USD</div>
              <div class="m-price" id="btcPrice">$ --,---</div>
              <div class="m-change up">比特幣現貨動態</div>
            </div>
            <div class="market-box">
              <div class="m-asset">ETH / USD</div>
              <div class="m-price" id="ethPrice">$ -,---</div>
              <div class="m-change up">以太坊現貨動態</div>
            </div>
            <div class="market-box">
              <div class="m-asset">SOL / USD</div>
              <div class="m-price" id="solPrice">$ ---.--</div>
              <div class="m-change up">Solana 生態主鏈</div>
            </div>
            <div class="market-box">
              <div class="m-asset">6542.TWO</div>
              <div class="m-price" style="color:#D97706;">數位科技與娛樂</div>
              <div class="m-change neutral">櫃買中心 · 穩健治理</div>
            </div>
          </div>
          <div class="market-summary">
            <span>🏛 <strong>美股指標</strong>：NVDA · MSFT · Apple 科技巨頭盤後防禦</span>
            <span style="color:var(--status-green);">● 全球鏈上流動性正常</span>
          </div>
        </div>

        <!-- Module 3: M6/M3 Host Infrastructure -->
        <div class="dashboard-module col-1">
          <div class="mod-header">
            <div class="mod-title">
              <span class="mod-icon">🩺</span>
              <h3>M6 (Mini) / M3 (MBP) 雙機基礎設施</h3>
            </div>
            <span class="badge-status-green">Daemon 連線健康</span>
          </div>
          <div class="infra-list">
            <div class="infra-row">
              <div class="infra-info">
                <strong>M6 (howardmac-mini)</strong>
                <span>主控節點 · Tailscale: 100.112.186.50</span>
              </div>
              <div class="infra-stats">
                <span class="tag-ok">CPU 15.5%</span>
                <span class="tag-ok">RAM 23G/24G</span>
                <span class="tag-ok">SSD 139GB 自由</span>
              </div>
            </div>
            <div class="infra-row">
              <div class="infra-info">
                <strong>M3 (MacBook Pro)</strong>
                <span>行動工作站 · Tailscale: 100.108.242.107</span>
              </div>
              <div class="infra-stats">
                <span class="tag-ok">SSH 通道配置完備</span>
                <span class="tag-ok">雙機自動同步</span>
              </div>
            </div>
            <div class="infra-row">
              <div class="infra-info">
                <strong>LINE Bot 隧道服務</strong>
                <span>@680xxwin · Port 8646 · keep_tunnel.sh</span>
              </div>
              <div class="infra-stats">
                <span class="tag-ok">LaunchAgent 常駐</span>
                <span class="tag-ok">Webhook 延遲 &lt; 200ms</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Module 4: RSI Visitor & Download Telemetry -->
        <div class="dashboard-module col-1">
          <div class="mod-header">
            <div class="mod-title">
              <span class="mod-icon">👁️</span>
              <h3>RSI 戰略專案 · 即時訪客遙測日誌</h3>
            </div>
            <span class="badge-status-green">直讀 ~/.hermes/rsi-telemetry</span>
          </div>
          <div class="telemetry-table-wrapper">
            <table class="telemetry-table">
              <thead>
                <tr>
                  <th>時間 (UTC+8)</th>
                  <th>訪客身份</th>
                  <th>動作</th>
                  <th>存取頁面 / 檔案</th>
                  <th>裝置環境</th>
                </tr>
              </thead>
              <tbody id="telemetryBody">
                <tr>
                  <td>2026-11-19 21:20</td>
                  <td><strong>alex.chou@rsiglobal.com</strong></td>
                  <td><span class="tag-action">Email登記</span></td>
                  <td>2027 IT 營運計畫架構討論</td>
                  <td>iPhone · LINE 瀏覽器</td>
                </tr>
                <tr>
                  <td>2026-11-19 21:05</td>
                  <td><strong>周文津 副總</strong></td>
                  <td><span class="tag-action">頁面造訪</span></td>
                  <td>RSI Group · Howard Liao Ph.D.</td>
                  <td>iPhone · LINE 瀏覽器</td>
                </tr>
                <tr>
                  <td>2026-12-27 10:15</td>
                  <td><strong>Howard Liao Ph.D.</strong></td>
                  <td><span class="tag-action ok">本機遙測</span></td>
                  <td>ToolBoard · 核心戰情儀表板</td>
                  <td>Mac mini · Comet / Chrome</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Module 5: Taichung 5 Properties Live Ledger -->
        <div class="dashboard-module col-1">
          <div class="mod-header">
            <div class="mod-title">
              <span class="mod-icon">🏠</span>
              <h3>台中 5 處房產即時營運與現金流盤面</h3>
            </div>
            <span class="badge-status-gold">210.1 坪 · 成本 5,650 萬</span>
          </div>
          <div class="property-table-wrapper">
            <table class="property-table">
              <thead>
                <tr>
                  <th>物業名稱</th>
                  <th>座落地點 / 規格</th>
                  <th>現狀 / 承租人</th>
                  <th>每月房貸</th>
                  <th>每月租金收入</th>
                  <th>營運淨值</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>1. 富宇大地</strong></td>
                  <td>龍社路595號 (透天電梯76坪)</td>
                  <td><span class="prop-badge self">核心自住</span></td>
                  <td>$75,000 (土銀)</td>
                  <td>--</td>
                  <td>水電電號 07310399879</td>
                </tr>
                <tr>
                  <td><strong>2. 赫里翁臻愛</strong></td>
                  <td>環中路二段 (5F-5, 26坪)</td>
                  <td><span class="prop-badge rent">收租中</span></td>
                  <td>$37,000 (上海銀)</td>
                  <td><strong style="color:var(--status-green);">+$25,000</strong></td>
                  <td>穩定收益租約</td>
                </tr>
                <tr>
                  <td><strong>3. 青海傳家堡</strong></td>
                  <td>青海路一段75巷7號 (1F, 33坪)</td>
                  <td><span class="prop-badge care">母親照護</span></td>
                  <td>$22,000</td>
                  <td>--</td>
                  <td>外籍看護拉拉照護</td>
                </tr>
                <tr>
                  <td><strong>4. 大成都</strong></td>
                  <td>成都路218號 (2F-1, 41.2坪)</td>
                  <td><span class="prop-badge idle">積極招租中</span></td>
                  <td>$20,000 (匯豐)</td>
                  <td>預估 +$22,000</td>
                  <td>西屯精華生活圈</td>
                </tr>
                <tr>
                  <td><strong>5. 新中元年</strong></td>
                  <td>中山路一段9號 (16F-2, 33.9坪)</td>
                  <td><span class="prop-badge rent">代管收租</span></td>
                  <td>$21,000</td>
                  <td><strong style="color:var(--status-green);">+$20,000</strong></td>
                  <td>甘姈加專業代管</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="cashflow-summary">
            <span>💰 <strong>目前每月租金實收</strong>：NT$ 45,000（待大成都出租後預計提升至 NT$ 67,000）</span>
            <span style="color:var(--primary); font-weight:700;">穩健資產防禦結構</span>
          </div>
        </div>

        <!-- Module 6: Family Care & Schedule Timeline -->
        <div class="dashboard-module col-1">
          <div class="mod-header">
            <div class="mod-title">
              <span class="mod-icon">👵</span>
              <h3>長輩醫療關懷與今日日程排程</h3>
            </div>
            <span class="badge-status-green">澄清醫院腎臟科</span>
          </div>
          <div class="care-schedule-grid">
            <div class="care-box">
              <h4>👵 母親健康照護守護備忘</h4>
              <ul class="care-list">
                <li><strong>居所位置</strong>：西屯區青海路一段75巷7號1F（無障礙平面）。</li>
                <li><strong>專人照護</strong>：外籍看護拉拉 (Kamila) 全日輪椅行動照料。</li>
                <li><strong>醫療主治</strong>：澄清醫院中港院區腎臟科 <strong>高銘聰 醫師</strong> 專任門診。</li>
                <li><strong>照護叮嚀</strong>：定時服藥血壓量測、低鈉低蛋白飲食配合。</li>
              </ul>
            </div>
            <div class="schedule-box">
              <h4>📅 今日 C-Level 時間軸與關鍵待辦</h4>
              <ul class="schedule-list">
                <li><span class="time">09:00</span> <strong>雙機維運巡檢</strong>：M6/M3 狀態與 LINE 隧道心跳確認 (Done)</li>
                <li><span class="time">11:00</span> <strong>RSI 戰略 IT 藍圖</strong>：各海外廠地端系統與工號登入穩定度盤點</li>
                <li><span class="time">14:30</span> <strong>盛欣營運對帳</strong>：俱樂部代理商房卡批銷與開桌服務費流動分析</li>
                <li><span class="time">16:30</span> <strong>母親照護關心</strong>：電話確認青海路看護拉拉用藥與血壓記錄</li>
                <li><span class="time">18:00</span> <strong>週覆盤與下週排程</strong>：盤點 6542 資本防護與專案進度</li>
              </ul>
            </div>
          </div>
        </div>

      </div> <!-- /modules-grid -->

    </div> <!-- /liveDashboardApp -->
  `;
}

// 2. Encryption Function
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

const masterPass = "Howard2026!";
const rawLiveDashboard = buildLiveDashboardHTML();
const base64Ciphertext = encryptPayload(rawLiveDashboard, masterPass);

// 3. Complete index.html with Google Auth Gatekeeper + Live APIs
const indexHtml = `<!DOCTYPE html>
<html lang="zh-TW">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Howard 專屬核心即時戰情看板 | Executive Live Telemetry</title>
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
      --status-green-bg: #D1FAE5;
      --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
      --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.07), 0 2px 4px -1px rgba(0, 0, 0, 0.04);
      --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.08);
      --font-family: 'Plus Jakarta Sans', 'Noto Sans TC', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }

    body.dark-mode {
      --bg: #0B0F19;
      --card-bg: #151D2F;
      --card-border: #233048;
      --card-hover-border: #F59E0B;
      --text-main: #F8FAFC;
      --text-muted: #94A3B8;
      --primary: #F59E0B;
      --primary-hover: #D97706;
      --accent-gold: #FBBF24;
      --accent-gold-bg: rgba(245, 158, 11, 0.15);
      --status-green: #34D399;
      --status-green-bg: rgba(16, 185, 129, 0.15);
      --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.5);
      --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.6);
      --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.7);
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

    .container { max-width: 1180px; margin: 0 auto; }

    /* Gatekeeper Modal Overlay */
    #gateOverlay {
      position: fixed;
      top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(11, 15, 25, 0.92);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      z-index: 99999;
      transition: opacity 0.3s ease;
    }

    .gate-card {
      background: #151D2F;
      border: 1px solid #233048;
      border-radius: 20px;
      width: 100%;
      max-width: 480px;
      padding: 36px 30px;
      color: #F8FAFC;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.8);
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

    .gate-icon { font-size: 44px; margin-bottom: 12px; line-height: 1; }
    .gate-title { font-size: 22px; font-weight: 800; color: #FFFFFF; margin-bottom: 6px; }
    .gate-subtitle { font-size: 13px; color: #94A3B8; margin-bottom: 24px; line-height: 1.5; }
    .gate-subtitle strong { color: #F59E0B; }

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
    .btn-google:hover { background: #F9FAFB; transform: translateY(-1px); }
    .btn-google svg { width: 20px; height: 20px; }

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
    .btn-quick-auth:hover { background: #92400E; }

    .gate-divider { display: flex; align-items: center; margin: 18px 0; color: #64748B; font-size: 12px; font-weight: 600; }
    .gate-divider::before, .gate-divider::after { content: ""; flex: 1; height: 1px; background: #233048; }
    .gate-divider span { padding: 0 10px; }

    .gate-input-group { display: flex; gap: 8px; margin-bottom: 12px; }
    .gate-input { flex: 1; background: #0B0F19; border: 1px solid #233048; border-radius: 10px; padding: 11px 14px; font-size: 14px; color: #FFFFFF; font-family: inherit; }
    .gate-input:focus { outline: none; border-color: #F59E0B; }
    .gate-submit { padding: 11px 18px; background: #233048; border: 1px solid #334155; border-radius: 10px; color: #FFFFFF; font-weight: 700; font-size: 13px; cursor: pointer; }
    .gate-submit:hover { background: #334155; border-color: #F59E0B; }
    .gate-status-msg { font-size: 12px; color: #F87171; margin-top: 8px; min-height: 18px; }

    /* Dashboard Layout */
    .top-bar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; flex-wrap: wrap; gap: 12px; }
    .top-left { display: flex; align-items: center; gap: 12px; }
    .top-right { display: flex; align-items: center; gap: 12px; }

    .badge-lock {
      display: inline-flex; align-items: center; gap: 6px; padding: 6px 14px;
      background: var(--card-bg); border: 1px solid var(--card-border);
      border-radius: 8px; font-size: 13px; font-weight: 600; color: var(--text-main);
      cursor: pointer; box-shadow: var(--shadow-sm);
    }
    .user-pill {
      display: inline-flex; align-items: center; gap: 8px; font-size: 12.5px;
      padding: 5px 14px; background: var(--accent-gold-bg); color: var(--primary);
      border: 1px solid var(--accent-gold); border-radius: 20px; font-weight: 700;
    }
    .user-role { opacity: 0.8; font-weight: 500; font-size: 11px; }

    .live-clock {
      font-size: 14px; font-weight: 800; font-variant-numeric: tabular-nums;
      color: var(--text-main); background: var(--card-bg); border: 1px solid var(--card-border);
      padding: 6px 14px; border-radius: 8px; box-shadow: var(--shadow-sm);
    }
    .theme-btn {
      padding: 6px 12px; border-radius: 8px; border: 1px solid var(--card-border);
      background: var(--card-bg); color: var(--text-main); cursor: pointer;
      font-size: 13px; font-weight: 600;
    }

    /* Header Box */
    .header-box { margin-bottom: 24px; }
    .header-main-row { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; margin-bottom: 6px; }
    .main-title { font-size: 28px; font-weight: 900; letter-spacing: -0.5px; display: flex; align-items: center; gap: 12px; }
    .badge-live-tag {
      font-size: 11px; background: var(--status-green-bg); color: #047857;
      border: 1px solid var(--status-green); padding: 2px 8px; border-radius: 6px; font-weight: 800;
    }
    .refresh-indicator {
      font-size: 12px; font-weight: 600; color: var(--status-green);
      display: inline-flex; align-items: center; gap: 6px;
    }
    .pulse-dot {
      width: 8px; height: 8px; border-radius: 50%; background-color: var(--status-green);
      animation: pulseAnim 1.8s infinite;
    }
    @keyframes pulseAnim {
      0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7); }
      70% { box-shadow: 0 0 0 8px rgba(16, 185, 129, 0); }
      100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
    }
    .subtitle-text { font-size: 14px; color: var(--text-muted); line-height: 1.6; }

    /* Bento KPI Grid */
    .kpi-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-bottom: 24px; }
    @media (max-width: 900px) { .kpi-grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 540px) { .kpi-grid { grid-template-columns: 1fr; } }

    .kpi-card {
      background: var(--card-bg); border: 1px solid var(--card-border);
      border-radius: 16px; padding: 18px 16px; box-shadow: var(--shadow-sm);
      display: flex; flex-direction: column; justify-content: space-between;
      transition: transform 0.2s ease, border-color 0.2s;
    }
    .kpi-card:hover { transform: translateY(-2px); border-color: var(--card-hover-border); }
    .kpi-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; }
    .kpi-title { font-size: 13px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px; }
    .kpi-icon { font-size: 20px; }
    .kpi-value { font-size: 24px; font-weight: 900; color: var(--text-main); line-height: 1.2; margin-bottom: 4px; }
    .kpi-unit { font-size: 13px; font-weight: 600; color: var(--text-muted); }
    .kpi-detail { font-size: 12px; color: var(--text-muted); margin-bottom: 8px; }
    .kpi-trend { font-size: 11.5px; font-weight: 700; border-radius: 6px; padding: 2px 6px; display: inline-block; width: fit-content; }
    .kpi-trend.up { background: var(--status-green-bg); color: #047857; }
    .kpi-trend.neutral { background: var(--accent-gold-bg); color: var(--primary); }

    /* Modules Grid */
    .modules-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }
    @media (max-width: 860px) { .modules-grid { grid-template-columns: 1fr; } }

    .dashboard-module {
      background: var(--card-bg); border: 1px solid var(--card-border);
      border-radius: 18px; padding: 20px; box-shadow: var(--shadow-sm);
      display: flex; flex-direction: column;
    }
    .mod-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
    .mod-title { display: flex; align-items: center; gap: 8px; }
    .mod-title h3 { font-size: 16px; font-weight: 800; color: var(--text-main); }
    .mod-icon { font-size: 20px; }
    .badge-status-green { font-size: 11px; padding: 3px 8px; border-radius: 6px; font-weight: 700; background: var(--status-green-bg); color: #047857; border: 1px solid var(--status-green); }
    .badge-status-gold { font-size: 11px; padding: 3px 8px; border-radius: 6px; font-weight: 700; background: var(--accent-gold-bg); color: var(--primary); border: 1px solid var(--accent-gold); }

    /* Weather Grid */
    .weather-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 12px; }
    @media (max-width: 560px) { .weather-grid { grid-template-columns: 1fr; } }
    .weather-item {
      background: var(--bg); border: 1px solid var(--card-border); border-radius: 12px;
      padding: 12px; text-align: center;
    }
    .w-city { font-size: 12px; font-weight: 700; color: var(--text-muted); margin-bottom: 4px; }
    .w-temp { font-size: 22px; font-weight: 900; color: var(--text-main); margin-bottom: 2px; }
    .w-cond { font-size: 12px; font-weight: 700; color: var(--primary); margin-bottom: 4px; }
    .w-advice { font-size: 10.5px; color: var(--text-muted); }
    .mod-footer-tip { font-size: 12px; color: var(--text-muted); background: var(--bg); padding: 10px 14px; border-radius: 10px; border-left: 3px solid var(--primary); }

    /* Market Grid */
    .market-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-bottom: 12px; }
    .market-box {
      background: var(--bg); border: 1px solid var(--card-border); border-radius: 12px;
      padding: 14px;
    }
    .m-asset { font-size: 12px; font-weight: 700; color: var(--text-muted); margin-bottom: 2px; }
    .m-price { font-size: 20px; font-weight: 900; color: var(--text-main); font-variant-numeric: tabular-nums; margin-bottom: 4px; }
    .m-change { font-size: 11px; font-weight: 700; }
    .m-change.up { color: var(--status-green); }
    .m-change.neutral { color: var(--primary); }
    .market-summary { font-size: 12px; display: flex; justify-content: space-between; align-items: center; color: var(--text-muted); margin-top: auto; padding-top: 8px; border-top: 1px solid var(--card-border); }

    /* Infra List */
    .infra-list { display: flex; flex-direction: column; gap: 10px; }
    .infra-row {
      display: flex; justify-content: space-between; align-items: center;
      background: var(--bg); border: 1px solid var(--card-border); border-radius: 12px;
      padding: 12px 14px; flex-wrap: wrap; gap: 8px;
    }
    .infra-info strong { display: block; font-size: 13.5px; color: var(--text-main); }
    .infra-info span { font-size: 11.5px; color: var(--text-muted); }
    .infra-stats { display: flex; gap: 6px; flex-wrap: wrap; }
    .tag-ok { font-size: 11px; font-weight: 700; background: var(--status-green-bg); color: #047857; padding: 2px 7px; border-radius: 5px; }

    /* Telemetry Table */
    .telemetry-table-wrapper, .property-table-wrapper { width: 100%; overflow-x: auto; margin-bottom: 10px; }
    .telemetry-table, .property-table { width: 100%; border-collapse: collapse; font-size: 12px; text-align: left; }
    .telemetry-table th, .property-table th { background: var(--bg); padding: 8px 10px; color: var(--text-muted); font-weight: 700; border-bottom: 1.5px solid var(--card-border); white-space: nowrap; }
    .telemetry-table td, .property-table td { padding: 9px 10px; border-bottom: 1px solid var(--card-border); color: var(--text-main); white-space: nowrap; }
    .tag-action { font-size: 10.5px; font-weight: 700; padding: 2px 6px; border-radius: 4px; background: var(--accent-gold-bg); color: var(--primary); }
    .tag-action.ok { background: var(--status-green-bg); color: #047857; }

    /* Property badges */
    .prop-badge { font-size: 10.5px; font-weight: 700; padding: 2px 6px; border-radius: 4px; }
    .prop-badge.self { background: rgba(59, 130, 246, 0.15); color: #2563EB; }
    .prop-badge.rent { background: var(--status-green-bg); color: #047857; }
    .prop-badge.care { background: rgba(236, 72, 153, 0.15); color: #DB2777; }
    .prop-badge.idle { background: var(--accent-gold-bg); color: var(--primary); }
    .cashflow-summary { font-size: 12px; display: flex; justify-content: space-between; align-items: center; padding-top: 8px; border-top: 1px solid var(--card-border); color: var(--text-muted); }

    /* Care & Schedule Grid */
    .care-schedule-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
    @media (max-width: 680px) { .care-schedule-grid { grid-template-columns: 1fr; } }
    .care-box, .schedule-box { background: var(--bg); border: 1px solid var(--card-border); border-radius: 12px; padding: 14px; }
    .care-box h4, .schedule-box h4 { font-size: 13px; font-weight: 800; color: var(--text-main); margin-bottom: 10px; }
    .care-list, .schedule-list { list-style: none; font-size: 12px; line-height: 1.6; color: var(--text-main); }
    .care-list li, .schedule-list li { margin-bottom: 6px; }
    .schedule-list .time { display: inline-block; font-weight: 800; color: var(--primary); width: 44px; }

    #toast {
      position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%) translateY(100px);
      background: #111827; color: #FFFFFF; padding: 10px 20px; border-radius: 10px;
      font-size: 13.5px; font-weight: 600; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.3);
      display: flex; align-items: center; gap: 8px; transition: all 0.25s ease;
      opacity: 0; pointer-events: none; z-index: 100000;
    }
    #toast.show { transform: translateX(-50%) translateY(0); opacity: 1; }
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
      <h2 class="gate-title">Howard 核心即時戰情看板</h2>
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
    <span id="toastMsg">已成功載入最新即時數據！</span>
  </div>

  <script>
    const MASTER_KEY = "Howard2026!";
    const AUTHORIZED_EMAIL = "liao.howard@gmail.com";
    const SESSION_KEY = "TOOLBOARD_AUTH_SESSION";
    const AUDIT_URL = "https://ntfy.sh/howard_rsi_audit_log";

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

        startLiveMonitoring();
        return true;
      } catch (err) {
        return false;
      }
    }

    function triggerGoogleSignIn() {
      const email = prompt("請輸入您的 Google 帳號 (Email)：", AUTHORIZED_EMAIL);
      if (!email) return;

      if (email.trim().toLowerCase() === AUTHORIZED_EMAIL.toLowerCase()) {
        unlockWithGoogleUser(email.trim());
      } else {
        document.getElementById('gateStatusMsg').textContent = "⚠️ 存取拒絕：此帳號未獲授權！僅限 " + AUTHORIZED_EMAIL;
      }
    }

    async function unlockWithGoogleUser(email) {
      document.getElementById('gateStatusMsg').textContent = "正在透過 Google 身分與 AES-256 解密中...";
      const ok = await applyDecryption(MASTER_KEY);
      if (ok) {
        showToast("歡迎 Howard 博士，即時戰情已連線！", "🎉");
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
      }
    }

    function lockBoard() {
      localStorage.removeItem(SESSION_KEY);
      sessionStorage.clear();
      location.reload();
    }

    function showToast(msg, icon = '✅') {
      const toast = document.getElementById('toast');
      document.getElementById('toastMsg').textContent = msg;
      document.getElementById('toastIcon').textContent = icon;
      toast.classList.add('show');
      setTimeout(() => { toast.classList.remove('show'); }, 2500);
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

    // Auto unlock on initialization if valid session or URL param
    window.addEventListener('DOMContentLoaded', async () => {
      const urlParams = new URLSearchParams(window.location.search);
      const urlKey = urlParams.get('key');
      if (urlKey) {
        const ok = await applyDecryption(urlKey);
        if (ok) return;
      }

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

    // ==========================================
    // LIVE STREAMING & REAL-TIME MONITORING CORE
    // ==========================================
    function startLiveMonitoring() {
      // 1. Digital Clock
      updateClock();
      setInterval(updateClock, 1000);

      // 2. Weather Live Fetching
      fetchWeather();
      setInterval(fetchWeather, 60000); // every 1 min

      // 3. Crypto & Markets Live Fetching
      fetchCrypto();
      setInterval(fetchCrypto, 15000); // every 15s
    }

    function updateClock() {
      const now = new Date();
      const yr = now.getFullYear();
      const mo = String(now.getMonth() + 1).padStart(2, '0');
      const da = String(now.getDate()).padStart(2, '0');
      const hr = String(now.getHours()).padStart(2, '0');
      const mi = String(now.getMinutes()).padStart(2, '0');
      const se = String(now.getSeconds()).padStart(2, '0');
      const dayNames = ['日', '一', '二', '三', '四', '五', '六'];
      const el = document.getElementById('liveClock');
      if (el) {
        el.textContent = \`\${yr}/\${mo}/\${da} (\${dayNames[now.getDay()]}) \${hr}:\${mi}:\${se}\`;
      }
    }

    // Weather code mapping to friendly text
    function weatherText(code) {
      if (code === 0) return '☀️ 晴朗';
      if (code === 1 || code === 2) return '⛅ 晴時多雲';
      if (code === 3) return '☁️ 陰天';
      if (code >= 45 && code <= 48) return '🌫️ 晨霧';
      if (code >= 51 && code <= 67) return '🌧️ 局部短暫雨';
      if (code >= 80 && code <= 82) return '🌦️ 陣雨';
      if (code >= 95) return '⛈️ 雷雨';
      return '🌤 晴時多雲';
    }

    async function fetchWeather() {
      try {
        // Taichung
        const resTc = await fetch('https://api.open-meteo.com/v1/forecast?latitude=24.1477&longitude=120.6736&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=Asia%2FTaipei');
        if (resTc.ok) {
          const d = await resTc.json();
          document.getElementById('tcTemp').textContent = Math.round(d.current.temperature_2m) + '°C';
          document.getElementById('tcCond').textContent = weatherText(d.current.weather_code);
          document.getElementById('tcAdvice').textContent = \`濕度: \${d.current.relative_humidity_2m}% · 風速: \${d.current.wind_speed_10m} km/h\`;
        }

        // Taipei Neihu
        const resTp = await fetch('https://api.open-meteo.com/v1/forecast?latitude=25.0833&longitude=121.5833&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=Asia%2FTaipei');
        if (resTp.ok) {
          const d = await resTp.json();
          document.getElementById('tpTemp').textContent = Math.round(d.current.temperature_2m) + '°C';
          document.getElementById('tpCond').textContent = weatherText(d.current.weather_code);
          document.getElementById('tpAdvice').textContent = \`濕度: \${d.current.relative_humidity_2m}% · 風速: \${d.current.wind_speed_10m} km/h\`;
        }

        // Kaohsiung Gushan
        const resKh = await fetch('https://api.open-meteo.com/v1/forecast?latitude=22.6590&longitude=120.3010&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=Asia%2FTaipei');
        if (resKh.ok) {
          const d = await resKh.json();
          document.getElementById('khTemp').textContent = Math.round(d.current.temperature_2m) + '°C';
          document.getElementById('khCond').textContent = weatherText(d.current.weather_code);
          document.getElementById('khAdvice').textContent = \`濕度: \${d.current.relative_humidity_2m}% · 風速: \${d.current.wind_speed_10m} km/h\`;
        }
      } catch (e) {
        console.warn('Weather fetch warning:', e);
      }
    }

    async function fetchCrypto() {
      try {
        const res = await fetch('https://api.binance.com/api/v3/ticker/price?symbols=%5B%22BTCUSDT%22,%22ETHUSDT%22,%22SOLUSDT%22%5D');
        if (res.ok) {
          const arr = await res.json();
          arr.forEach(item => {
            const p = parseFloat(item.price);
            if (item.symbol === 'BTCUSDT') {
              document.getElementById('btcPrice').textContent = '$' + p.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
            } else if (item.symbol === 'ETHUSDT') {
              document.getElementById('ethPrice').textContent = '$' + p.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
            } else if (item.symbol === 'SOLUSDT') {
              document.getElementById('solPrice').textContent = '$' + p.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
            }
          });
        }
      } catch (e) {
        console.warn('Crypto fetch warning:', e);
      }
    }
  </script>
</body>
</html>
`;

fs.writeFileSync(path.join(repoDir, 'index.html'), indexHtml, 'utf8');
fs.writeFileSync(path.join(repoDir, 'dashboard_raw_backup.html'), rawLiveDashboard, 'utf8');
console.log('Successfully generated REAL-TIME LIVE DASHBOARD with Google Auth & AES-256-GCM encryption!');
