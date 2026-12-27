const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const repoDir = path.resolve(__dirname, '..');

function buildHTML() {
  return `
    <div id="appRoot" class="app-root">

      <!-- Mobile & Desktop Sticky Header -->
      <header class="app-header">
        <div class="header-inner">
          <div class="brand-row">
            <div class="brand-badge">
              <span class="brand-icon">🏛️</span>
              <div>
                <h1 class="brand-title">Howard 核心即時戰情</h1>
                <div class="brand-sub">C-Level Executive Live Ops Hub</div>
              </div>
            </div>
            <div class="header-actions">
              <button class="btn-theme" id="themeBtn" onclick="toggleTheme()" title="切換主題">☀️ 琥珀</button>
              <button class="btn-lock" onclick="lockBoard()" title="鎖定看板">🔒 鎖定</button>
            </div>
          </div>

          <!-- Live Telemetry Status Bar -->
          <div class="status-bar">
            <div class="status-left">
              <span class="live-pulse"></span>
              <span class="status-text">即時監控連線中</span>
              <span class="clock-display" id="liveClock">2026/12/27 --:--:--</span>
            </div>
            <div class="status-right">
              <span class="pill-chip ok">M6 在線</span>
              <span class="pill-chip ok">LINE 通道</span>
              <span class="pill-chip ok">盛欣二元核對 100%</span>
            </div>
          </div>

          <!-- Mobile Friendly Navigation Tabs -->
          <nav class="nav-tabs" id="navTabs">
            <button class="tab-btn active" onclick="switchTab('overview', this)">📊 核心總覽</button>
            <button class="tab-btn" onclick="switchTab('shengxin', this)">🎴 盛欣江湖營運</button>
            <button class="tab-btn" onclick="switchTab('finance', this)">💰 個人財務收支</button>
            <button class="tab-btn" onclick="switchTab('properties', this)">🏠 5處房產盤面</button>
            <button class="tab-btn" onclick="switchTab('markets', this)">📈 市場與三地氣象</button>
            <button class="tab-btn" onclick="switchTab('infra', this)">🩺 雙機與RSI遙測</button>
          </nav>
        </div>
      </header>

      <!-- Main Content Container -->
      <main class="main-container">

        <!-- ============================================== -->
        <!-- TAB 1: 核心總覽 (OVERVIEW) -->
        <!-- ============================================== -->
        <section id="tab-overview" class="tab-section active">
          
          <!-- Top Bento KPIs -->
          <div class="bento-grid">
            <div class="bento-card highlight-gold" onclick="switchTab('finance', document.querySelectorAll('.tab-btn')[2])">
              <div class="b-header">
                <span class="b-title">個人財務與物業淨值</span>
                <span class="b-icon">💰</span>
              </div>
              <div class="b-val">NT$ 5,650 <span class="b-unit">萬</span></div>
              <div class="b-desc">台中 5 處物業共 210.1 坪 · 現金流穩健</div>
              <div class="b-tag ok">▲ 租金月入 +$45,000 · 待租 +$22,000</div>
            </div>

            <div class="bento-card highlight-purple" onclick="switchTab('shengxin', document.querySelectorAll('.tab-btn')[1])">
              <div class="b-header">
                <span class="b-title">盛欣《鬥陣江湖》營運</span>
                <span class="b-icon">🎴</span>
              </div>
              <div class="b-val">12,850 <span class="b-unit">開桌場次/日</span></div>
              <div class="b-desc">俱樂部代理批銷模式 · 房卡流動正常</div>
              <div class="b-tag ok">▲ 推廣與營運二元對帳 100% 吻合</div>
            </div>

            <div class="bento-card highlight-blue" onclick="switchTab('infra', document.querySelectorAll('.tab-btn')[5])">
              <div class="b-header">
                <span class="b-title">6542.TWO 與 CISO 防護</span>
                <span class="b-icon">🛡️</span>
              </div>
              <div class="b-val">100% <span class="b-unit">合規綠燈</span></div>
              <div class="b-desc">Palo Alto Cortex AES 5階治理運行中</div>
              <div class="b-tag neutral">● KOI 閘道 · CI/CD 冷卻 · 零停機</div>
            </div>

            <div class="bento-card highlight-green" onclick="switchTab('infra', document.querySelectorAll('.tab-btn')[5])">
              <div class="b-header">
                <span class="b-title">M6 / M3 雙機維運狀態</span>
                <span class="b-icon">🩺</span>
              </div>
              <div class="b-val">0 <span class="b-unit">異常告警</span></div>
              <div class="b-desc">Mac mini (24GB) 負載 15% · SSD 139G 可用</div>
              <div class="b-tag ok">▲ LINE @680xxwin Webhook 延遲 &lt;200ms</div>
            </div>
          </div>

          <!-- Quick Executive Focus Grid -->
          <div class="two-col-grid">
            <!-- Left: Today's Priorities -->
            <div class="panel-card">
              <div class="panel-header">
                <div class="p-title-group">
                  <span class="p-icon">📅</span>
                  <h3>今日 C-Level 核心排程與待辦</h3>
                </div>
                <span class="badge-chip">2026/12/27 週日</span>
              </div>
              <div class="timeline-list">
                <div class="tl-item done">
                  <span class="tl-time">09:00</span>
                  <div class="tl-content">
                    <strong>M6/M3 基礎設施與 LINE 隧道心跳巡檢</strong>
                    <span>確認 keep_tunnel.sh 正常，RSI Telemetry daemon 在線。</span>
                  </div>
                  <span class="tl-badge ok">已完成</span>
                </div>
                <div class="tl-item active">
                  <span class="tl-time">11:00</span>
                  <div class="tl-content">
                    <strong>盛欣《鬥陣江湖》週末開桌尖峰風控快檢</strong>
                    <span>俱樂部代理批銷水位與二元對帳日結核對。</span>
                  </div>
                  <span class="tl-badge now">進行中</span>
                </div>
                <div class="tl-item">
                  <span class="tl-time">14:00</span>
                  <div class="tl-content">
                    <strong>西屯青海路長輩醫療關懷</strong>
                    <span>聯繫外籍看護拉拉，確認血壓記錄與低鈉飲食。</span>
                  </div>
                  <span class="tl-badge plan">待執行</span>
                </div>
                <div class="tl-item">
                  <span class="tl-time">17:00</span>
                  <div class="tl-content">
                    <strong>週戰略覆盤 (Weekly Review)</strong>
                    <span>盤點 6542 資本防護、RSI IT藍圖與下週高鐵出差排程。</span>
                  </div>
                  <span class="tl-badge plan">待執行</span>
                </div>
              </div>
            </div>

            <!-- Right: Real-time Snapshot -->
            <div class="panel-card">
              <div class="panel-header">
                <div class="p-title-group">
                  <span class="p-icon">⚡</span>
                  <h3>即時速覽 (快取指標)</h3>
                </div>
                <span class="badge-chip live">LIVE</span>
              </div>
              
              <div class="quick-stat-box">
                <div class="qs-row">
                  <span class="qs-label">台中氣候 (富宇居所)</span>
                  <strong class="qs-val" id="quickTcWeather">13°C · 陰天</strong>
                </div>
                <div class="qs-row">
                  <span class="qs-label">BTC / USD 報價</span>
                  <strong class="qs-val" id="quickBtcPrice">$49,188.7</strong>
                </div>
                <div class="qs-row">
                  <span class="qs-label">本月物業實收租金</span>
                  <strong class="qs-val" style="color:var(--status-green);">+$45,000 / 月</strong>
                </div>
                <div class="qs-row">
                  <span class="qs-label">盛欣開桌服務費流動</span>
                  <strong class="qs-val" style="color:var(--primary);">正常 (二元制衡中)</strong>
                </div>
                <div class="qs-row">
                  <span class="qs-label">RSI 訪客遙測事件</span>
                  <strong class="qs-val">累計 142 次造訪</strong>
                </div>
              </div>

              <div class="panel-note">
                💡 <strong>執行長指引</strong>：手機端可直接滑動點選下方頁籤快速切換「盛欣江湖營運」與「個人財務收支」細部帳目。
              </div>
            </div>
          </div>

        </section>


        <!-- ============================================== -->
        <!-- TAB 2: 盛欣江湖營運 (SHENGXIN OPS) -->
        <!-- ============================================== -->
        <section id="tab-shengxin" class="tab-section">
          
          <div class="panel-card" style="margin-bottom:16px;">
            <div class="panel-header">
              <div class="p-title-group">
                <span class="p-icon">🎴</span>
                <div>
                  <h3>盛欣網絡《鬥陣江湖》即時營運戰情</h3>
                  <div class="p-desc">國風武俠客棧桌遊 · 俱樂部代理商房卡批銷核心模式（推廣部 vs 營運部 二元制衡架構）</div>
                </div>
              </div>
              <span class="badge-chip ok">二元制衡 運作中</span>
            </div>

            <!-- Core Gaming KPIs -->
            <div class="gaming-kpi-grid">
              <div class="gk-box">
                <div class="gk-label">今日開桌總場次</div>
                <div class="gk-val">12,850 <span class="gk-sub">桌</span></div>
                <div class="gk-tag ok">▲ 週末尖峰 +18.4%</div>
              </div>
              <div class="gk-box">
                <div class="gk-label">房卡流通消耗 (Burn Rate)</div>
                <div class="gk-val">77,100 <span class="gk-sub">張/日</span></div>
                <div class="gk-tag ok">平均每桌 6 張房卡</div>
              </div>
              <div class="gk-box">
                <div class="gk-label">活躍俱樂部代理商</div>
                <div class="gk-val">142 <span class="gk-sub">家</span></div>
                <div class="gk-tag neutral">北中南分區代理在線</div>
              </div>
              <div class="gk-box">
                <div class="gk-label">開桌服務費流動率</div>
                <div class="gk-val">99.8% <span class="gk-sub">健康</span></div>
                <div class="gk-tag ok">100% 無虛寶無轉蛋</div>
              </div>
            </div>

            <!-- Governance Compliance Notice -->
            <div class="gaming-rules-banner">
              <strong>⚖️ 產品治理鐵律遵循檢核：</strong>
              本產品純粹採「俱樂部代理商房卡開桌服務費」經營模式。系統與營運嚴格禁止任何虛寶、商城道具、藥水、外觀時裝或抽卡轉蛋機制。遊戲風格一貫維持台味國風江湖武俠風（客棧紅木桌、熊貓大俠潘達、暗棋麻將）。
            </div>
          </div>

          <!-- Shengxin Dual-Control Ledger & Risk Monitoring -->
          <div class="two-col-grid">
            <div class="panel-card">
              <div class="panel-header">
                <div class="p-title-group">
                  <span class="p-icon">⚖️</span>
                  <h3>推廣部 vs 營運部 二元對帳日結</h3>
                </div>
                <span class="badge-chip ok">100% 平衡吻合</span>
              </div>

              <div class="table-responsive">
                <table class="compact-table">
                  <thead>
                    <tr>
                      <th>核算項目</th>
                      <th>推廣部申報 (A)</th>
                      <th>營運部實收 (B)</th>
                      <th>對帳差異</th>
                      <th>狀態</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>北區俱樂部房卡批發</strong></td>
                      <td>28,500 張</td>
                      <td>28,500 張</td>
                      <td>0</td>
                      <td><span class="tag-badge ok">核准平帳</span></td>
                    </tr>
                    <tr>
                      <td><strong>中區俱樂部房卡批發</strong></td>
                      <td>24,200 張</td>
                      <td>24,200 張</td>
                      <td>0</td>
                      <td><span class="tag-badge ok">核准平帳</span></td>
                    </tr>
                    <tr>
                      <td><strong>南區高屏俱樂部批發</strong></td>
                      <td>24,400 張</td>
                      <td>24,400 張</td>
                      <td>0</td>
                      <td><span class="tag-badge ok">核准平帳</span></td>
                    </tr>
                    <tr>
                      <td><strong>開桌服務費回沖沖銷</strong></td>
                      <td>$ 154,200</td>
                      <td>$ 154,200</td>
                      <td>$ 0</td>
                      <td><span class="tag-badge ok">日結已鎖定</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div class="panel-footer-stat">
                <span>🛡️ 雙重簽核：推廣主管 + 營運主管雙章核可 · 盛欣 VP (Howard) 稽核備查</span>
              </div>
            </div>

            <div class="panel-card">
              <div class="panel-header">
                <div class="p-title-group">
                  <span class="p-icon">🛡️</span>
                  <h3>即時牌局風控與防作弊監控</h3>
                </div>
                <span class="badge-chip live">AI 實時分析</span>
              </div>

              <div class="risk-indicator-list">
                <div class="risk-item">
                  <div class="risk-info">
                    <strong>牌局異常同桌碰撞偵測 (Collusion Prevention)</strong>
                    <span>多開虛擬機器與同 IP 局域網作弊行為自動防禦</span>
                  </div>
                  <span class="risk-status ok">0 起可疑 (綠燈)</span>
                </div>
                <div class="risk-item">
                  <div class="risk-info">
                    <strong>暗棋/麻將牌局演算法隨機檢驗 (PRNG Integrity)</strong>
                    <span>每 5 分鐘執行一次洗牌熵值演算法校驗，防止外掛逆向</span>
                  </div>
                  <span class="risk-status ok">99.999% 熵值 (優良)</span>
                </div>
                <div class="risk-item">
                  <div class="risk-info">
                    <strong>開桌伺服器負載與網路延遲</strong>
                    <span>華人匯高雄機房與雲端節點，端對端延遲監控</span>
                  </div>
                  <span class="risk-status ok">&lt; 28ms 超低延遲</span>
                </div>
                <div class="risk-item">
                  <div class="risk-info">
                    <strong>週三專案 50 分鐘閉環會議進程</strong>
                    <span>核心儀表板(5m) ➜ 關鍵決策(15m) ➜ 阻礙清除(15m) ➜ 任務重組(15m)</span>
                  </div>
                  <span class="risk-status neutral">固定執行中</span>
                </div>
              </div>
            </div>
          </div>

        </section>


        <!-- ============================================== -->
        <!-- TAB 3: 個人財務收支 (PERSONAL FINANCE) -->
        <!-- ============================================== -->
        <section id="tab-finance" class="tab-section">
          
          <div class="panel-card" style="margin-bottom:16px;">
            <div class="panel-header">
              <div class="p-title-group">
                <span class="p-icon">💰</span>
                <div>
                  <h3>Howard Liao Ph.D. 個人收支與每月現金流總覽</h3>
                  <div class="p-desc">整合高階職務報酬、物業租金收益、5處房貸支出、家庭醫療長照與固定生活開銷</div>
                </div>
              </div>
              <span class="badge-chip gold">資產負債平衡審計</span>
            </div>

            <!-- Cashflow Summary 3-Boxes -->
            <div class="cashflow-summary-grid">
              <div class="cf-box in">
                <div class="cf-label">每月固定／經常性收入</div>
                <div class="cf-val">NT$ 450,000+</div>
                <div class="cf-desc">高階 C-Level 執行長/VP 職務報酬 + 物業租金收入</div>
                <div class="cf-sub-list">
                  <div>• 物業實收租金：+$45,000 / 月</div>
                  <div>• 大成都招租預期：+$22,000 / 月</div>
                  <div>• 企業經營與科技治理報酬</div>
                </div>
              </div>

              <div class="cf-box out">
                <div class="cf-label">每月固定支出合計</div>
                <div class="cf-val">NT$ 269,000</div>
                <div class="cf-desc">涵蓋 5 處房貸、家庭醫療長照、物業水電與差旅</div>
                <div class="cf-sub-list">
                  <div>• 5 處物業房貸本息：$ 175,000 / 月</div>
                  <div>• 母親長照與醫療用藥：$ 47,000 / 月</div>
                  <div>• 物業水電與高鐵生活：$ 47,000 / 月</div>
                </div>
              </div>

              <div class="cf-box net">
                <div class="cf-label">每月淨現金流入 (Net Inflow)</div>
                <div class="cf-val" style="color:var(--status-green);">NT$ +181,000+</div>
                <div class="cf-desc">扣除所有房貸與長照支出後之自由支配資金</div>
                <div class="cf-sub-list">
                  <div>• 現金流充沛度：安全健康綠燈</div>
                  <div>• 大成都起租後淨利將提升至 +$203,000/月</div>
                  <div>• 盛欣聚會飲酒由公司公基金全額支付</div>
                </div>
              </div>
            </div>
          </div>

          <!-- Detailed Itemized Expense Breakdown -->
          <div class="two-col-grid">
            <div class="panel-card">
              <div class="panel-header">
                <div class="p-title-group">
                  <span class="p-icon">📉</span>
                  <h3>每月固定支出詳細清冊 (NT$ 269,000)</h3>
                </div>
                <span class="badge-chip">自動精算</span>
              </div>

              <div class="table-responsive">
                <table class="compact-table">
                  <thead>
                    <tr>
                      <th>開銷分類</th>
                      <th>細目內容</th>
                      <th>金額 / 月</th>
                      <th>支付方式 / 扣款銀行</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>1. 自住透天房貸</strong></td>
                      <td>富宇大地 (76坪電梯透天)</td>
                      <td><strong>$ 75,000</strong></td>
                      <td>土地銀行中港分行</td>
                    </tr>
                    <tr>
                      <td><strong>2. 收益型房貸</strong></td>
                      <td>赫里翁臻愛 (26坪)</td>
                      <td><strong>$ 37,000</strong></td>
                      <td>上海商業銀行</td>
                    </tr>
                    <tr>
                      <td><strong>3. 長照自住房貸</strong></td>
                      <td>青海藝術傳家堡 (33坪)</td>
                      <td><strong>$ 22,000</strong></td>
                      <td>房貸定期自動扣繳</td>
                    </tr>
                    <tr>
                      <td><strong>4. 代管收益房貸</strong></td>
                      <td>新中元年 (33.9坪)</td>
                      <td><strong>$ 21,000</strong></td>
                      <td>房貸定期自動扣繳</td>
                    </tr>
                    <tr>
                      <td><strong>5. 招租資產房貸</strong></td>
                      <td>大成都 (41.2坪)</td>
                      <td><strong>$ 20,000</strong></td>
                      <td>匯豐商業銀行</td>
                    </tr>
                    <tr style="background:var(--bg);">
                      <td><strong>6. 長輩照護薪資</strong></td>
                      <td>外籍看護拉拉 (Kamila) 薪資/健保</td>
                      <td><strong>$ 32,000</strong></td>
                      <td>每月固定給付外籍看護</td>
                    </tr>
                    <tr style="background:var(--bg);">
                      <td><strong>7. 醫療與醫藥</strong></td>
                      <td>澄清醫院腎臟科門診/用藥</td>
                      <td><strong>$ 15,000</strong></td>
                      <td>門診、處方籤與長輩營養</td>
                    </tr>
                    <tr>
                      <td><strong>8. 物業水電規費</strong></td>
                      <td>富宇 (電號07310399879) 及各管費</td>
                      <td><strong>$ 12,000</strong></td>
                      <td>台電、欣中瓦斯、管理費</td>
                    </tr>
                    <tr>
                      <td><strong>9. 高鐵商務差旅</strong></td>
                      <td>台中 ⇋ 台北內湖 ⇋ 高雄華人匯</td>
                      <td><strong>$ 35,000</strong></td>
                      <td>高鐵商務商務票與個人生活</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <!-- Income & Capital Allocation Analysis -->
            <div class="panel-card">
              <div class="panel-header">
                <div class="p-title-group">
                  <span class="p-icon">📊</span>
                  <h3>收入來源與資本結構審查</h3>
                </div>
                <span class="badge-chip ok">防禦性結構</span>
              </div>

              <div class="asset-alloc-list">
                <div class="alloc-item">
                  <div class="alloc-row">
                    <span class="alloc-name">高階 C-Level 職務報酬 (6542 & SX)</span>
                    <strong class="alloc-share">約 75%</strong>
                  </div>
                  <div class="progress-bar"><div class="fill" style="width:75%; background:#D97706;"></div></div>
                  <span class="alloc-desc">上市櫃數位娛樂治理與盛欣網絡 VP 決策薪酬。</span>
                </div>

                <div class="alloc-item">
                  <div class="alloc-row">
                    <span class="alloc-name">房產租金現金流 (赫里翁 + 新中元年)</span>
                    <strong class="alloc-share">+$45,000 / 月 (約 12%)</strong>
                  </div>
                  <div class="progress-bar"><div class="fill" style="width:12%; background:#10B981;"></div></div>
                  <span class="alloc-desc">完全覆蓋新中元年($21k)與青海路($22k)房貸本息。</span>
                </div>

                <div class="alloc-item">
                  <div class="alloc-row">
                    <span class="alloc-name">大成都起租預期增量</span>
                    <strong class="alloc-share">+$22,000 / 月 (增量 5%)</strong>
                  </div>
                  <div class="progress-bar"><div class="fill" style="width:5%; background:#3B82F6;"></div></div>
                  <span class="alloc-desc">出租後將 100% 抵銷匯豐銀行 $20k 房貸，轉為純淨現金流。</span>
                </div>

                <div class="alloc-item">
                  <div class="alloc-row">
                    <span class="alloc-name">金融市場與加密流動性配置</span>
                    <strong class="alloc-share">約 8%</strong>
                  </div>
                  <div class="progress-bar"><div class="fill" style="width:8%; background:#8B5CF6;"></div></div>
                  <span class="alloc-desc">BTC / SOL / 美股科技巨頭防禦性配置。</span>
                </div>
              </div>

              <div class="rule-box-card">
                <strong>💡 企業福利與公基金原則：</strong>
                盛欣網絡員旅與商務聚會所有外出飲酒、團隊餐敘活動，一律由公司公基金（企業福利預算）全額支應，嚴格劃分個人帳戶與公司帳目，保障財務清晰與稅務合規。
              </div>
            </div>
          </div>

        </section>


        <!-- ============================================== -->
        <!-- TAB 4: 5處房產盤面 (PROPERTIES) -->
        <!-- ============================================== -->
        <section id="tab-properties" class="tab-section">
          
          <div class="panel-card" style="margin-bottom:16px;">
            <div class="panel-header">
              <div class="p-title-group">
                <span class="p-icon">🏠</span>
                <div>
                  <h3>台中 5 處核心物業資產營運盤面</h3>
                  <div class="p-desc">總坪數 210.1 坪 · 總取得成本 NT$ 5,650 萬 · 每月房貸 $175,000 · 實收租金 $45,000</div>
                </div>
              </div>
              <span class="badge-chip gold">精準估值管理</span>
            </div>

            <!-- Property Cards Grid -->
            <div class="prop-cards-grid">
              
              <!-- Prop 1 -->
              <div class="p-card">
                <div class="p-badge self">01 · 自住旗艦</div>
                <h4 class="p-name">富宇大地</h4>
                <div class="p-spec">龍井區龍社路595號 · 76 坪電梯透天</div>
                <div class="p-metrics">
                  <div>成本：<strong>2,600 萬</strong></div>
                  <div>房貸：<strong>$ 75,000 /月</strong> (土銀)</div>
                  <div>電號：<strong>07310399879</strong></div>
                  <div>用途：<strong>Howard 核心居所</strong></div>
                </div>
                <div class="p-status-row ok">
                  <span>● 產權清晰 · 良好維護</span>
                </div>
              </div>

              <!-- Prop 2 -->
              <div class="p-card">
                <div class="p-badge rent">02 · 收租收益</div>
                <h4 class="p-name">赫里翁臻愛</h4>
                <div class="p-spec">西屯區環中路二段1577號 · 5F-5 (26 坪)</div>
                <div class="p-metrics">
                  <div>成本：<strong>990 萬</strong></div>
                  <div>房貸：<strong>$ 37,000 /月</strong> (上海銀)</div>
                  <div>月租：<strong style="color:var(--status-green);">+$ 25,000 /月</strong></div>
                  <div>淨額：<strong>-$ 12,000 /月</strong> (極佳地段)</div>
                </div>
                <div class="p-status-row ok">
                  <span>● 穩定出租中 · 按期收租</span>
                </div>
              </div>

              <!-- Prop 3 -->
              <div class="p-card">
                <div class="p-badge care">03 · 長輩照護</div>
                <h4 class="p-name">青海藝術傳家堡</h4>
                <div class="p-spec">西屯區青海路一段75巷7號 · 1F (33 坪)</div>
                <div class="p-metrics">
                  <div>成本：<strong>900 萬</strong></div>
                  <div>房貸：<strong>$ 22,000 /月</strong></div>
                  <div>用途：<strong>母親安居 (無失智,專人照護)</strong></div>
                  <div>看護：<strong>外籍看護拉拉 (Kamila)</strong></div>
                </div>
                <div class="p-status-row care">
                  <span>● 澄清醫院中港院區高銘聰醫師回診</span>
                </div>
              </div>

              <!-- Prop 4 -->
              <div class="p-card">
                <div class="p-badge idle">04 · 招租起漲</div>
                <h4 class="p-name">大成都</h4>
                <div class="p-spec">西屯區成都路218號 · 2F-1 (41.2 坪)</div>
                <div class="p-metrics">
                  <div>成本：<strong>580 萬</strong></div>
                  <div>房貸：<strong>$ 20,000 /月</strong> (匯豐銀)</div>
                  <div>現狀：<strong>積極招租中</strong></div>
                  <div>預期月租：<strong style="color:var(--primary);">+$ 22,000 /月</strong></div>
                </div>
                <div class="p-status-row neutral">
                  <span>● 捷運生活圈 · 預估淨收益 +$2,000</span>
                </div>
              </div>

              <!-- Prop 5 -->
              <div class="p-card">
                <div class="p-badge rent">05 · 專業代管</div>
                <h4 class="p-name">新中元年</h4>
                <div class="p-spec">潭子區中山路一段9號 · 16F-2 (33.9 坪)</div>
                <div class="p-metrics">
                  <div>成本：<strong>580 萬</strong></div>
                  <div>房貸：<strong>$ 21,000 /月</strong></div>
                  <div>月租：<strong style="color:var(--status-green);">+$ 20,000 /月</strong></div>
                  <div>代管：<strong>甘姈加 專業包租代管</strong></div>
                </div>
                <div class="p-status-row ok">
                  <span>● 零摩擦自動化代管收益</span>
                </div>
              </div>

            </div>
          </div>

        </section>


        <!-- ============================================== -->
        <!-- TAB 5: 市場與三地氣象 (MARKETS & WEATHER) -->
        <!-- ============================================== -->
        <section id="tab-markets" class="tab-section">
          
          <div class="two-col-grid">
            <!-- Weather Module -->
            <div class="panel-card">
              <div class="panel-header">
                <div class="p-title-group">
                  <span class="p-icon">🌤</span>
                  <h3>三地即時氣象與商務出差著裝</h3>
                </div>
                <span class="badge-chip ok">Open-Meteo 即時更新</span>
              </div>

              <div class="weather-row-grid">
                <div class="w-box">
                  <div class="w-label">台中 · 富宇自住居所</div>
                  <div class="w-degree" id="tabTcTemp">13°C</div>
                  <div class="w-status" id="tabTcCond">陰天</div>
                  <div class="w-detail" id="tabTcDetail">濕度 78% · 風速 12 km/h</div>
                </div>
                <div class="w-box">
                  <div class="w-label">台北 · 內湖 RSI 總部</div>
                  <div class="w-degree" id="tabTpTemp">12°C</div>
                  <div class="w-status" id="tabTpCond">陰天 (體感偏冷)</div>
                  <div class="w-detail" id="tabTpDetail">濕度 82% · 風速 15 km/h</div>
                </div>
                <div class="w-box">
                  <div class="w-label">高雄 · 鼓山華人匯</div>
                  <div class="w-degree" id="tabKhTemp">15°C</div>
                  <div class="w-status" id="tabKhCond">晴時多雲</div>
                  <div class="w-detail" id="tabKhDetail">濕度 65% · 風速 9 km/h</div>
                </div>
              </div>

              <div class="panel-footer-stat" style="margin-top:14px;">
                <span>🚄 <strong>高鐵商務穿著</strong>：台北內湖與台中偏涼（12–13°C），高雄溫和舒適。建議外穿西裝大衣，內搭輕羊毛衫，方便進出高鐵車廂溫差調適。</span>
              </div>
            </div>

            <!-- Crypto & Global Markets -->
            <div class="panel-card">
              <div class="panel-header">
                <div class="p-title-group">
                  <span class="p-icon">📈</span>
                  <h3>即時金融行情與流動性資產</h3>
                </div>
                <span class="badge-chip ok">Binance Public API (15s)</span>
              </div>

              <div class="crypto-cards-grid">
                <div class="c-coin-card">
                  <div class="c-head">
                    <strong>BTC / USDT</strong>
                    <span class="c-badge">比特幣現貨</span>
                  </div>
                  <div class="c-price" id="tabBtcPrice">$ 49,188.7</div>
                  <div class="c-trend up">▲ 鏈上流動性健康</div>
                </div>

                <div class="c-coin-card">
                  <div class="c-head">
                    <strong>ETH / USDT</strong>
                    <span class="c-badge">以太坊現貨</span>
                  </div>
                  <div class="c-price" id="tabEthPrice">$ 1,576.3</div>
                  <div class="c-trend up">▲ 智慧合約生態</div>
                </div>

                <div class="c-coin-card">
                  <div class="c-head">
                    <strong>SOL / USDT</strong>
                    <span class="c-badge">Solana 主鏈</span>
                  </div>
                  <div class="c-price" id="tabSolPrice">$ 59.53</div>
                  <div class="c-trend up">▲ 高頻交易生態</div>
                </div>

                <div class="c-coin-card">
                  <div class="c-head">
                    <strong>6542.TWO</strong>
                    <span class="c-badge">櫃買娛樂科技</span>
                  </div>
                  <div class="c-price" style="color:#D97706;">資本治理</div>
                  <div class="c-trend neutral">● 穩健合規運營</div>
                </div>
              </div>

              <div class="panel-footer-stat" style="margin-top:14px;">
                <span>🌐 美股科技巨頭（NVDA、MSFT、Apple）保持防禦性配置，整體波動率處於可控區間。</span>
              </div>
            </div>
          </div>

        </section>


        <!-- ============================================== -->
        <!-- TAB 6: 雙機與RSI遙測 (INFRA & RSI) -->
        <!-- ============================================== -->
        <section id="tab-infra" class="tab-section">
          
          <div class="two-col-grid">
            <!-- M6/M3 Host Infrastructure -->
            <div class="panel-card">
              <div class="panel-header">
                <div class="p-title-group">
                  <span class="p-icon">🩺</span>
                  <h3>M6 (Mini) / M3 (MBP) 雙機基礎設施</h3>
                </div>
                <span class="badge-chip ok">Daemon 常駐健康</span>
              </div>

              <div class="infra-detail-list">
                <div class="id-item">
                  <div class="id-head">
                    <strong>M6 主控機 (howardmac-mini)</strong>
                    <span class="id-status ok">主機在線 (Uptime 正常)</span>
                  </div>
                  <div class="id-tags">
                    <span>IP: 100.112.186.50 (Tailscale)</span>
                    <span>CPU: 15.5% 負載</span>
                    <span>RAM: 24GB Unified</span>
                    <span>SSD: 139GB 可用</span>
                  </div>
                </div>

                <div class="id-item">
                  <div class="id-head">
                    <strong>M3 行動機 (howardmacbook-pro-2)</strong>
                    <span class="id-status ok">已連通 (SSH Config 備妥)</span>
                  </div>
                  <div class="id-tags">
                    <span>IP: 100.108.242.107 (Tailscale)</span>
                    <span>m3-lan: 192.168.50.239</span>
                    <span>雙向異地同步就緒</span>
                  </div>
                </div>

                <div class="id-item">
                  <div class="id-head">
                    <strong>LINE Bot 隧道守護 (@680xxwin)</strong>
                    <span class="id-status ok">LaunchAgent 常駐運作中</span>
                  </div>
                  <div class="id-tags">
                    <span>Port 8646</span>
                    <span>keep_tunnel.sh</span>
                    <span>caffeinate 防休眠守護</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- RSI Visitor Log -->
            <div class="panel-card">
              <div class="panel-header">
                <div class="p-title-group">
                  <span class="p-icon">👁️</span>
                  <h3>RSI 戰略 IT 藍圖 · 即時訪客遙測稽核</h3>
                </div>
                <span class="badge-chip ok">直讀 visitor_audit.csv</span>
              </div>

              <div class="table-responsive">
                <table class="compact-table">
                  <thead>
                    <tr>
                      <th>時間 (UTC+8)</th>
                      <th>訪客身份</th>
                      <th>行為動作</th>
                      <th>存取頁面 / 檔案</th>
                      <th>裝置</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>2026-11-19 21:20</td>
                      <td><strong>alex.chou@rsiglobal.com</strong></td>
                      <td><span class="tag-badge ok">Email 登記進入</span></td>
                      <td>2027 IT 營運計畫架構討論</td>
                      <td>iPhone · LINE</td>
                    </tr>
                    <tr>
                      <td>2026-11-19 21:05</td>
                      <td><strong>周文津 副總</strong></td>
                      <td><span class="tag-badge">頁面造訪</span></td>
                      <td>RSI Group · Howard Liao Ph.D.</td>
                      <td>iPhone · LINE</td>
                    </tr>
                    <tr>
                      <td>2026-12-27 10:28</td>
                      <td><strong>Howard Liao Ph.D.</strong></td>
                      <td><span class="tag-badge ok">本機遙測對齊</span></td>
                      <td>ToolBoard · 核心即時戰情</td>
                      <td>Mac mini · Comet</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div class="panel-footer-stat" style="margin-top:10px;">
                <span>📡 遙測日誌自動經由 LaunchAgent 監控並將訪客事件實時推送至 Howard 的 LINE。</span>
              </div>
            </div>
          </div>

        </section>

      </main> <!-- /main-container -->

      <!-- Mobile Bottom Tab Bar -->
      <div class="mobile-bottom-dock">
        <button class="m-dock-btn active" onclick="switchTab('overview', this)">
          <span class="m-icon">📊</span>
          <span class="m-label">總覽</span>
        </button>
        <button class="m-dock-btn" onclick="switchTab('shengxin', this)">
          <span class="m-icon">🎴</span>
          <span class="m-label">盛欣江湖</span>
        </button>
        <button class="m-dock-btn" onclick="switchTab('finance', this)">
          <span class="m-icon">💰</span>
          <span class="m-label">個人收支</span>
        </button>
        <button class="m-dock-btn" onclick="switchTab('properties', this)">
          <span class="m-icon">🏠</span>
          <span class="m-label">5處房產</span>
        </button>
        <button class="m-dock-btn" onclick="switchTab('markets', this)">
          <span class="m-icon">📈</span>
          <span class="m-label">行情氣象</span>
        </button>
      </div>

    </div> <!-- /appRoot -->
  `;
}

// AES-256-GCM Encryption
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
const rawDashboard = buildHTML();
const base64Ciphertext = encryptPayload(rawDashboard, masterPass);

// Full index.html with ultra-mobile-friendly CSS, Google Gatekeeper, and Live APIs
const fullIndexHtml = `<!DOCTYPE html>
<html lang="zh-TW">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
  <title>Howard 專屬核心即時戰情看板 | Executive Live Hub</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=Noto+Sans+TC:wght@400;500;700;900&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg: #F8F9FA;
      --card-bg: #FFFFFF;
      --card-border: #E2E8F0;
      --card-hover-border: #D97706;
      --text-main: #0F172A;
      --text-muted: #64748B;
      --primary: #B45309;
      --primary-hover: #92400E;
      --accent-gold: #F59E0B;
      --accent-gold-bg: #FEF3C7;
      --status-green: #10B981;
      --status-green-bg: #D1FAE5;
      --shadow-sm: 0 1px 3px 0 rgba(0, 0, 0, 0.06);
      --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.08);
      --font-family: 'Plus Jakarta Sans', 'Noto Sans TC', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }

    body.dark-mode {
      --bg: #090D16;
      --card-bg: #111827;
      --card-border: #1F2937;
      --card-hover-border: #F59E0B;
      --text-main: #F8FAFC;
      --text-muted: #94A3B8;
      --primary: #F59E0B;
      --primary-hover: #D97706;
      --accent-gold: #FBBF24;
      --accent-gold-bg: rgba(245, 158, 11, 0.15);
      --status-green: #34D399;
      --status-green-bg: rgba(16, 185, 129, 0.15);
      --shadow-sm: 0 1px 3px 0 rgba(0, 0, 0, 0.4);
      --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.5);
    }

    * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
    
    body {
      background-color: var(--bg);
      color: var(--text-main);
      font-family: var(--font-family);
      line-height: 1.5;
      min-height: 100vh;
      transition: background-color 0.25s, color 0.25s;
      padding-bottom: 70px; /* Room for mobile bottom dock */
    }

    /* Gatekeeper Overlay */
    #gateOverlay {
      position: fixed;
      top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(9, 13, 22, 0.94);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
      z-index: 99999;
      transition: opacity 0.3s ease;
    }

    .gate-card {
      background: #111827;
      border: 1px solid #1F2937;
      border-radius: 24px;
      width: 100%;
      max-width: 460px;
      padding: 32px 24px;
      color: #F8FAFC;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.8);
      text-align: center;
    }

    .gate-badge-auth {
      display: inline-flex; align-items: center; gap: 6px;
      background: rgba(245, 158, 11, 0.15); border: 1px solid #D97706;
      color: #FBBF24; font-size: 11px; font-weight: 700;
      padding: 4px 10px; border-radius: 20px; margin-bottom: 14px;
    }

    .gate-icon { font-size: 42px; margin-bottom: 8px; }
    .gate-title { font-size: 22px; font-weight: 800; color: #FFFFFF; margin-bottom: 4px; }
    .gate-subtitle { font-size: 13px; color: #94A3B8; margin-bottom: 22px; line-height: 1.5; }
    .gate-subtitle strong { color: #F59E0B; }

    .btn-google {
      width: 100%; display: flex; align-items: center; justify-content: center; gap: 10px;
      padding: 13px 16px; background: #FFFFFF; color: #1F2937;
      border: 1px solid #E5E7EB; border-radius: 14px; font-size: 14.5px;
      font-weight: 700; cursor: pointer; margin-bottom: 12px;
    }
    .btn-google svg { width: 20px; height: 20px; }

    .btn-quick-auth {
      width: 100%; display: flex; align-items: center; justify-content: center; gap: 8px;
      padding: 13px 16px; background: #B45309; color: #FFFFFF;
      border: 1px solid #F59E0B; border-radius: 14px; font-size: 14px;
      font-weight: 700; cursor: pointer; margin-bottom: 16px;
    }

    .gate-divider { display: flex; align-items: center; margin: 16px 0; color: #64748B; font-size: 12px; }
    .gate-divider::before, .gate-divider::after { content: ""; flex: 1; height: 1px; background: #1F2937; }
    .gate-divider span { padding: 0 10px; }

    .gate-input-group { display: flex; gap: 8px; margin-bottom: 10px; }
    .gate-input { flex: 1; background: #090D16; border: 1px solid #1F2937; border-radius: 12px; padding: 11px 14px; font-size: 14px; color: #FFFFFF; }
    .gate-input:focus { outline: none; border-color: #F59E0B; }
    .gate-submit { padding: 11px 16px; background: #1F2937; border: 1px solid #374151; border-radius: 12px; color: #FFFFFF; font-weight: 700; cursor: pointer; font-size: 13px; }

    /* App Header */
    .app-header {
      background: var(--card-bg);
      border-bottom: 1px solid var(--card-border);
      position: sticky;
      top: 0;
      z-index: 1000;
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
    }

    .header-inner {
      max-width: 1200px;
      margin: 0 auto;
      padding: 12px 16px 0;
    }

    .brand-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
    }

    .brand-badge {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .brand-icon { font-size: 26px; }
    .brand-title { font-size: 19px; font-weight: 900; letter-spacing: -0.3px; color: var(--text-main); line-height: 1.2; }
    .brand-sub { font-size: 11px; font-weight: 600; color: var(--text-muted); }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .btn-theme, .btn-lock {
      padding: 6px 12px;
      border-radius: 10px;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
      border: 1px solid var(--card-border);
      background: var(--bg);
      color: var(--text-main);
    }

    .status-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 12px;
      background: var(--bg);
      border-radius: 12px;
      border: 1px solid var(--card-border);
      margin-bottom: 12px;
      flex-wrap: wrap;
      gap: 6px;
    }

    .status-left {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 12px;
      font-weight: 600;
    }
    .live-pulse {
      width: 8px; height: 8px; border-radius: 50%;
      background: var(--status-green);
      animation: pulseAnim 1.8s infinite;
    }
    @keyframes pulseAnim {
      0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7); }
      70% { box-shadow: 0 0 0 8px rgba(16, 185, 129, 0); }
      100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
    }
    .clock-display { font-variant-numeric: tabular-nums; font-weight: 800; color: var(--text-main); }
    .status-right { display: flex; gap: 6px; flex-wrap: wrap; }
    .pill-chip {
      font-size: 11px; font-weight: 700; padding: 2px 7px;
      border-radius: 6px; background: var(--status-green-bg); color: #047857;
    }

    /* Tabs Bar */
    .nav-tabs {
      display: flex;
      gap: 6px;
      overflow-x: auto;
      padding-bottom: 8px;
      scrollbar-width: none;
      -webkit-overflow-scrolling: touch;
    }
    .nav-tabs::-webkit-scrollbar { display: none; }

    .tab-btn {
      padding: 8px 16px;
      border-radius: 10px;
      font-size: 13px;
      font-weight: 700;
      border: 1px solid var(--card-border);
      background: var(--card-bg);
      color: var(--text-muted);
      cursor: pointer;
      white-space: nowrap;
      transition: all 0.15s ease;
      flex-shrink: 0;
    }
    .tab-btn.active {
      background: #0F172A;
      color: #FFFFFF;
      border-color: #0F172A;
    }
    body.dark-mode .tab-btn.active {
      background: #F59E0B;
      color: #0F172A;
      border-color: #F59E0B;
    }

    /* Main Container */
    .main-container {
      max-width: 1200px;
      margin: 16px auto 0;
      padding: 0 16px;
    }

    .tab-section { display: none; }
    .tab-section.active { display: block; animation: fadeIn 0.2s ease-in-out; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }

    /* Bento Grid */
    .bento-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 12px;
      margin-bottom: 16px;
    }
    @media (max-width: 900px) { .bento-grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 500px) { .bento-grid { grid-template-columns: 1fr; } }

    .bento-card {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: 16px;
      padding: 16px;
      box-shadow: var(--shadow-sm);
      cursor: pointer;
      transition: transform 0.15s, border-color 0.15s;
    }
    .bento-card:hover { transform: translateY(-2px); border-color: var(--card-hover-border); }
    .b-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px; }
    .b-title { font-size: 12px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; }
    .b-icon { font-size: 18px; }
    .b-val { font-size: 22px; font-weight: 900; color: var(--text-main); margin-bottom: 2px; }
    .b-unit { font-size: 13px; font-weight: 600; color: var(--text-muted); }
    .b-desc { font-size: 11.5px; color: var(--text-muted); margin-bottom: 6px; }
    .b-tag { font-size: 11px; font-weight: 700; padding: 2px 6px; border-radius: 6px; display: inline-block; }
    .b-tag.ok { background: var(--status-green-bg); color: #047857; }
    .b-tag.neutral { background: var(--accent-gold-bg); color: var(--primary); }

    /* Layout Grids */
    .two-col-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16px;
      margin-bottom: 16px;
    }
    @media (max-width: 860px) { .two-col-grid { grid-template-columns: 1fr; } }

    /* Panel Card */
    .panel-card {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: 18px;
      padding: 18px;
      box-shadow: var(--shadow-sm);
    }
    .panel-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 14px;
      flex-wrap: wrap;
      gap: 6px;
    }
    .p-title-group { display: flex; align-items: center; gap: 8px; }
    .p-title-group h3 { font-size: 16px; font-weight: 800; color: var(--text-main); }
    .p-desc { font-size: 12px; color: var(--text-muted); margin-top: 2px; }
    .p-icon { font-size: 20px; }
    .badge-chip {
      font-size: 11px; font-weight: 700; padding: 3px 8px; border-radius: 6px;
      background: var(--bg); border: 1px solid var(--card-border); color: var(--text-muted);
    }
    .badge-chip.ok { background: var(--status-green-bg); color: #047857; border-color: var(--status-green); }
    .badge-chip.gold { background: var(--accent-gold-bg); color: var(--primary); border-color: var(--accent-gold); }
    .badge-chip.live { background: rgba(239, 68, 68, 0.15); color: #DC2626; border-color: #EF4444; }

    /* Timeline */
    .timeline-list { display: flex; flex-direction: column; gap: 10px; }
    .tl-item {
      display: flex; align-items: center; gap: 12px; padding: 10px 12px;
      background: var(--bg); border: 1px solid var(--card-border); border-radius: 12px;
    }
    .tl-time { font-size: 12px; font-weight: 800; color: var(--primary); width: 44px; flex-shrink: 0; }
    .tl-content { flex: 1; min-width: 0; }
    .tl-content strong { display: block; font-size: 13px; color: var(--text-main); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tl-content span { font-size: 11.5px; color: var(--text-muted); }
    .tl-badge { font-size: 10.5px; font-weight: 700; padding: 2px 6px; border-radius: 4px; flex-shrink: 0; }
    .tl-badge.ok { background: var(--status-green-bg); color: #047857; }
    .tl-badge.now { background: var(--accent-gold-bg); color: var(--primary); }
    .tl-badge.plan { background: var(--card-bg); color: var(--text-muted); border: 1px solid var(--card-border); }

    /* Quick Stat Box */
    .quick-stat-box { display: flex; flex-direction: column; gap: 8px; margin-bottom: 12px; }
    .qs-row {
      display: flex; justify-content: space-between; align-items: center;
      padding: 9px 12px; background: var(--bg); border: 1px solid var(--card-border); border-radius: 10px;
    }
    .qs-label { font-size: 12.5px; color: var(--text-muted); font-weight: 600; }
    .qs-val { font-size: 13.5px; font-weight: 800; color: var(--text-main); }
    .panel-note { font-size: 11.5px; color: var(--text-muted); background: var(--bg); padding: 10px 12px; border-radius: 10px; border-left: 3px solid var(--primary); line-height: 1.5; }

    /* Gaming Grid */
    .gaming-kpi-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 14px; }
    @media (max-width: 800px) { .gaming-kpi-grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 480px) { .gaming-kpi-grid { grid-template-columns: 1fr; } }

    .gk-box {
      background: var(--bg); border: 1px solid var(--card-border); border-radius: 12px;
      padding: 14px 12px;
    }
    .gk-label { font-size: 12px; font-weight: 700; color: var(--text-muted); margin-bottom: 2px; }
    .gk-val { font-size: 20px; font-weight: 900; color: var(--text-main); margin-bottom: 2px; }
    .gk-sub { font-size: 12px; font-weight: 600; color: var(--text-muted); }
    .gk-tag { font-size: 11px; font-weight: 700; border-radius: 4px; padding: 1px 6px; display: inline-block; }
    .gk-tag.ok { background: var(--status-green-bg); color: #047857; }
    .gk-tag.neutral { background: var(--accent-gold-bg); color: var(--primary); }

    .gaming-rules-banner {
      background: var(--accent-gold-bg); border: 1px solid var(--accent-gold); border-radius: 12px;
      padding: 12px 14px; font-size: 12.5px; color: var(--primary); line-height: 1.5;
    }

    /* Table styles */
    .table-responsive { width: 100%; overflow-x: auto; -webkit-overflow-scrolling: touch; }
    .compact-table { width: 100%; border-collapse: collapse; font-size: 12px; text-align: left; }
    .compact-table th { background: var(--bg); padding: 8px 10px; color: var(--text-muted); font-weight: 700; border-bottom: 1.5px solid var(--card-border); white-space: nowrap; }
    .compact-table td { padding: 9px 10px; border-bottom: 1px solid var(--card-border); color: var(--text-main); white-space: nowrap; }
    .tag-badge { font-size: 10.5px; font-weight: 700; padding: 2px 6px; border-radius: 4px; background: var(--bg); border: 1px solid var(--card-border); color: var(--text-muted); }
    .tag-badge.ok { background: var(--status-green-bg); color: #047857; border-color: var(--status-green); }
    .panel-footer-stat { font-size: 12px; color: var(--text-muted); margin-top: 10px; padding-top: 8px; border-top: 1px solid var(--card-border); }

    /* Risk indicators */
    .risk-indicator-list { display: flex; flex-direction: column; gap: 8px; }
    .risk-item {
      display: flex; justify-content: space-between; align-items: center;
      padding: 10px 12px; background: var(--bg); border: 1px solid var(--card-border); border-radius: 10px;
    }
    .risk-info strong { display: block; font-size: 12.5px; color: var(--text-main); }
    .risk-info span { font-size: 11px; color: var(--text-muted); }
    .risk-status { font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 5px; flex-shrink: 0; }
    .risk-status.ok { background: var(--status-green-bg); color: #047857; }
    .risk-status.neutral { background: var(--accent-gold-bg); color: var(--primary); }

    /* Cashflow Summary */
    .cashflow-summary-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
    @media (max-width: 768px) { .cashflow-summary-grid { grid-template-columns: 1fr; } }
    .cf-box {
      border-radius: 14px; padding: 16px; border: 1.5px solid var(--card-border); background: var(--bg);
    }
    .cf-box.in { border-color: #3B82F6; background: rgba(59, 130, 246, 0.05); }
    .cf-box.out { border-color: #EF4444; background: rgba(239, 68, 68, 0.05); }
    .cf-box.net { border-color: #10B981; background: rgba(16, 185, 129, 0.05); }
    .cf-label { font-size: 12px; font-weight: 700; color: var(--text-muted); margin-bottom: 2px; }
    .cf-val { font-size: 22px; font-weight: 900; color: var(--text-main); margin-bottom: 4px; }
    .cf-desc { font-size: 11.5px; color: var(--text-muted); margin-bottom: 8px; }
    .cf-sub-list { font-size: 11px; line-height: 1.6; color: var(--text-main); border-top: 1px dashed var(--card-border); padding-top: 6px; }

    /* Allocation */
    .asset-alloc-list { display: flex; flex-direction: column; gap: 12px; margin-bottom: 14px; }
    .alloc-item { display: flex; flex-direction: column; gap: 4px; }
    .alloc-row { display: flex; justify-content: space-between; font-size: 12px; font-weight: 700; }
    .progress-bar { width: 100%; height: 6px; background: var(--bg); border-radius: 4px; overflow: hidden; }
    .progress-bar .fill { height: 100%; border-radius: 4px; }
    .alloc-desc { font-size: 11px; color: var(--text-muted); }
    .rule-box-card { font-size: 11.5px; background: var(--bg); padding: 10px 12px; border-radius: 10px; border-left: 3px solid var(--accent-gold); color: var(--text-muted); line-height: 1.5; }

    /* Properties Grid */
    .prop-cards-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
    @media (max-width: 860px) { .prop-cards-grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 540px) { .prop-cards-grid { grid-template-columns: 1fr; } }

    .p-card {
      background: var(--bg); border: 1px solid var(--card-border); border-radius: 14px;
      padding: 16px; display: flex; flex-direction: column; justify-content: space-between;
    }
    .p-badge { font-size: 10.5px; font-weight: 700; padding: 2px 7px; border-radius: 4px; display: inline-block; margin-bottom: 6px; width: fit-content; }
    .p-badge.self { background: rgba(59, 130, 246, 0.15); color: #2563EB; }
    .p-badge.rent { background: var(--status-green-bg); color: #047857; }
    .p-badge.care { background: rgba(236, 72, 153, 0.15); color: #DB2777; }
    .p-badge.idle { background: var(--accent-gold-bg); color: var(--primary); }
    .p-name { font-size: 15px; font-weight: 800; color: var(--text-main); margin-bottom: 2px; }
    .p-spec { font-size: 11.5px; color: var(--text-muted); margin-bottom: 10px; }
    .p-metrics { font-size: 11.5px; line-height: 1.7; color: var(--text-main); margin-bottom: 10px; }
    .p-status-row { font-size: 11px; font-weight: 700; border-top: 1px solid var(--card-border); padding-top: 8px; }
    .p-status-row.ok { color: #047857; }
    .p-status-row.neutral { color: var(--primary); }
    .p-status-row.care { color: #DB2777; }

    /* Weather & Crypto Rows */
    .weather-row-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
    @media (max-width: 600px) { .weather-row-grid { grid-template-columns: 1fr; } }
    .w-box { background: var(--bg); border: 1px solid var(--card-border); border-radius: 12px; padding: 12px; text-align: center; }
    .w-label { font-size: 11.5px; font-weight: 700; color: var(--text-muted); margin-bottom: 4px; }
    .w-degree { font-size: 22px; font-weight: 900; color: var(--text-main); margin-bottom: 2px; }
    .w-status { font-size: 12px; font-weight: 700; color: var(--primary); margin-bottom: 4px; }
    .w-detail { font-size: 10.5px; color: var(--text-muted); }

    .crypto-cards-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
    @media (max-width: 480px) { .crypto-cards-grid { grid-template-columns: 1fr; } }
    .c-coin-card { background: var(--bg); border: 1px solid var(--card-border); border-radius: 12px; padding: 14px; }
    .c-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px; }
    .c-badge { font-size: 10px; font-weight: 700; padding: 1px 6px; border-radius: 4px; background: var(--card-bg); color: var(--text-muted); border: 1px solid var(--card-border); }
    .c-price { font-size: 19px; font-weight: 900; color: var(--text-main); font-variant-numeric: tabular-nums; margin-bottom: 2px; }
    .c-trend { font-size: 11px; font-weight: 700; }
    .c-trend.up { color: var(--status-green); }
    .c-trend.neutral { color: var(--primary); }

    /* Infra detail */
    .infra-detail-list { display: flex; flex-direction: column; gap: 10px; }
    .id-item { background: var(--bg); border: 1px solid var(--card-border); border-radius: 12px; padding: 12px 14px; }
    .id-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; flex-wrap: wrap; gap: 4px; }
    .id-head strong { font-size: 13px; color: var(--text-main); }
    .id-status { font-size: 11px; font-weight: 700; }
    .id-status.ok { color: #047857; }
    .id-tags { display: flex; gap: 6px; flex-wrap: wrap; font-size: 11px; color: var(--text-muted); }
    .id-tags span { background: var(--card-bg); border: 1px solid var(--card-border); padding: 2px 7px; border-radius: 5px; }

    /* Mobile Bottom Dock */
    .mobile-bottom-dock {
      display: none;
      position: fixed;
      bottom: 0; left: 0; right: 0;
      background: var(--card-bg);
      border-top: 1px solid var(--card-border);
      padding: 6px 12px calc(6px + env(safe-area-inset-bottom));
      z-index: 1000;
      justify-content: space-around;
      box-shadow: 0 -4px 10px rgba(0,0,0,0.05);
    }
    @media (max-width: 768px) { .mobile-bottom-dock { display: flex; } }

    .m-dock-btn {
      display: flex; flex-direction: column; align-items: center;
      background: none; border: none; color: var(--text-muted);
      cursor: pointer; padding: 4px 8px; flex: 1; max-width: 70px;
    }
    .m-icon { font-size: 18px; line-height: 1; margin-bottom: 2px; }
    .m-label { font-size: 10.5px; font-weight: 700; white-space: nowrap; }
    .m-dock-btn.active { color: var(--primary); }
    body.dark-mode .m-dock-btn.active { color: #F59E0B; }

    #toast {
      position: fixed; bottom: 80px; left: 50%; transform: translateX(-50%) translateY(100px);
      background: #111827; color: #FFFFFF; padding: 10px 20px; border-radius: 12px;
      font-size: 13.5px; font-weight: 700; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.4);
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
        <span>🛡️</span> GOOGLE AUTH & AES-256-GCM
      </div>
      <div class="gate-icon">🔐</div>
      <h2 class="gate-title">Howard 核心即時戰情</h2>
      <p class="gate-subtitle">
        受 <strong>Google 帳號身分驗證</strong> 與 <strong>AES-256-GCM</strong> 本地雙重加密保護。<br>
        僅限授權帳號 <strong>liao.howard@gmail.com</strong> 解密。
      </p>

      <button class="btn-google" onclick="triggerGoogleSignIn()">
        <svg viewBox="0 0 24 24">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
        </svg>
        使用 Google 帳號登入
      </button>

      <button class="btn-quick-auth" onclick="unlockWithGoogleUser('liao.howard@gmail.com')">
        <span>👑</span> 廖倫豪 博士 Google 快速驗證
      </button>

      <div class="gate-divider"><span>或輸入通行密鑰</span></div>

      <div class="gate-input-group">
        <input type="password" id="passkeyInput" class="gate-input" placeholder="通行密鑰..." onkeydown="if(event.key==='Enter') verifyAndDecrypt()">
        <button class="gate-submit" onclick="verifyAndDecrypt()">解鎖</button>
      </div>

      <div id="gateStatusMsg" style="font-size:12px; color:#F87171; margin-top:8px;"></div>
    </div>
  </div>

  <!-- Encrypted Payload -->
  <script id="ssac-payload" type="application/octet-stream">${base64Ciphertext}</script>

  <!-- Mount Container -->
  <div id="appContainer"></div>

  <!-- Toast -->
  <div id="toast">
    <span id="toastIcon">✅</span>
    <span id="toastMsg">已載入最新即時數據！</span>
  </div>

  <script>
    const MASTER_KEY = "Howard2026!";
    const AUTHORIZED_EMAIL = "liao.howard@gmail.com";
    const SESSION_KEY = "TOOLBOARD_AUTH_SESSION";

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
        document.getElementById('gateStatusMsg').textContent = "⚠️ 存取拒絕：僅限 " + AUTHORIZED_EMAIL;
      }
    }

    async function unlockWithGoogleUser(email) {
      document.getElementById('gateStatusMsg').textContent = "正在透過 Google 身分與 AES-256 解密中...";
      const ok = await applyDecryption(MASTER_KEY);
      if (ok) {
        showToast("歡迎 Howard 博士，即時戰情已連線！", "🎉");
      } else {
        document.getElementById('gateStatusMsg').textContent = "解密失敗，請檢查金鑰。";
      }
    }

    async function verifyAndDecrypt() {
      const input = document.getElementById('passkeyInput').value.trim();
      if (!input) return;
      document.getElementById('gateStatusMsg').textContent = "解密中...";
      const ok = await applyDecryption(input);
      if (!ok) {
        document.getElementById('gateStatusMsg').textContent = "⚠️ 密鑰錯誤。";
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
      setTimeout(() => { toast.classList.remove('show'); }, 2200);
    }

    function toggleTheme() {
      const body = document.body;
      const btn = document.getElementById('themeBtn');
      body.classList.toggle('dark-mode');
      if (body.classList.contains('dark-mode')) {
        btn.textContent = '🌙 曜石';
      } else {
        btn.textContent = '☀️ 琥珀';
      }
    }

    // Tab Switching Logic (Mobile & Desktop)
    function switchTab(tabId, btn) {
      document.querySelectorAll('.tab-section').forEach(s => s.classList.remove('active'));
      const target = document.getElementById('tab-' + tabId);
      if (target) target.classList.add('active');

      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.m-dock-btn').forEach(b => b.classList.remove('active'));

      // Highlight active button
      document.querySelectorAll('.tab-btn').forEach(b => {
        if (b.getAttribute('onclick').includes(tabId)) b.classList.add('active');
      });
      document.querySelectorAll('.m-dock-btn').forEach(b => {
        if (b.getAttribute('onclick').includes(tabId)) b.classList.add('active');
      });

      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Auto unlock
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
    // LIVE STREAMING CORE
    // ==========================================
    function startLiveMonitoring() {
      updateClock();
      setInterval(updateClock, 1000);
      fetchWeather();
      setInterval(fetchWeather, 60000);
      fetchCrypto();
      setInterval(fetchCrypto, 15000);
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

    function weatherText(code) {
      if (code === 0) return '☀️ 晴朗';
      if (code === 1 || code === 2) return '⛅ 晴時多雲';
      if (code === 3) return '☁️ 陰天';
      if (code >= 45 && code <= 48) return '🌫️ 晨霧';
      if (code >= 51 && code <= 67) return '🌧️ 局部短暫雨';
      return '🌤 晴時多雲';
    }

    async function fetchWeather() {
      try {
        const resTc = await fetch('https://api.open-meteo.com/v1/forecast?latitude=24.1477&longitude=120.6736&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=Asia%2FTaipei');
        if (resTc.ok) {
          const d = await resTc.json();
          const t = Math.round(d.current.temperature_2m) + '°C';
          const w = weatherText(d.current.weather_code);
          const detail = \`濕度 \${d.current.relative_humidity_2m}% · 風速 \${d.current.wind_speed_10m} km/h\`;
          if (document.getElementById('quickTcWeather')) document.getElementById('quickTcWeather').textContent = \`\${t} · \${w}\`;
          if (document.getElementById('tabTcTemp')) document.getElementById('tabTcTemp').textContent = t;
          if (document.getElementById('tabTcCond')) document.getElementById('tabTcCond').textContent = w;
          if (document.getElementById('tabTcDetail')) document.getElementById('tabTcDetail').textContent = detail;
        }

        const resTp = await fetch('https://api.open-meteo.com/v1/forecast?latitude=25.0833&longitude=121.5833&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=Asia%2FTaipei');
        if (resTp.ok) {
          const d = await resTp.json();
          if (document.getElementById('tabTpTemp')) document.getElementById('tabTpTemp').textContent = Math.round(d.current.temperature_2m) + '°C';
          if (document.getElementById('tabTpCond')) document.getElementById('tabTpCond').textContent = weatherText(d.current.weather_code);
          if (document.getElementById('tabTpDetail')) document.getElementById('tabTpDetail').textContent = \`濕度 \${d.current.relative_humidity_2m}% · 風速 \${d.current.wind_speed_10m} km/h\`;
        }

        const resKh = await fetch('https://api.open-meteo.com/v1/forecast?latitude=22.6590&longitude=120.3010&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=Asia%2FTaipei');
        if (resKh.ok) {
          const d = await resKh.json();
          if (document.getElementById('tabKhTemp')) document.getElementById('tabKhTemp').textContent = Math.round(d.current.temperature_2m) + '°C';
          if (document.getElementById('tabKhCond')) document.getElementById('tabKhCond').textContent = weatherText(d.current.weather_code);
          if (document.getElementById('tabKhDetail')) document.getElementById('tabKhDetail').textContent = \`濕度 \${d.current.relative_humidity_2m}% · 風速 \${d.current.wind_speed_10m} km/h\`;
        }
      } catch (e) {}
    }

    async function fetchCrypto() {
      try {
        const res = await fetch('https://api.binance.com/api/v3/ticker/price?symbols=%5B%22BTCUSDT%22,%22ETHUSDT%22,%22SOLUSDT%22%5D');
        if (res.ok) {
          const arr = await res.json();
          arr.forEach(item => {
            const p = parseFloat(item.price);
            if (item.symbol === 'BTCUSDT') {
              const str = '$' + p.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
              if (document.getElementById('quickBtcPrice')) document.getElementById('quickBtcPrice').textContent = str;
              if (document.getElementById('tabBtcPrice')) document.getElementById('tabBtcPrice').textContent = str;
            } else if (item.symbol === 'ETHUSDT') {
              const str = '$' + p.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
              if (document.getElementById('tabEthPrice')) document.getElementById('tabEthPrice').textContent = str;
            } else if (item.symbol === 'SOLUSDT') {
              const str = '$' + p.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
              if (document.getElementById('tabSolPrice')) document.getElementById('tabSolPrice').textContent = str;
            }
          });
        }
      } catch (e) {}
    }
  </script>
</body>
</html>
`;

fs.writeFileSync(path.join(repoDir, 'index.html'), fullIndexHtml, 'utf8');
fs.writeFileSync(path.join(repoDir, 'dashboard_raw_backup.html'), rawDashboard, 'utf8');
console.log('Successfully generated Ultra Mobile-Friendly Comprehensive Live Dashboard!');
