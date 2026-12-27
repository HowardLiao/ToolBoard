# Howard Liao Ph.D. - Executive Action Board (工具看板)

> 專為 Howard Liao Ph.D. 量身打造的 C-Level 核心決策、維運監控、AI 研究與資產治理行動看板。

## 🔐 安全防護與加密架構 (Zero Raw DOM in Source)

本看板依據 `static-site-access-control` 高階安全標準構建，確保部署於靜態網頁（GitHub Pages）時無任何敏感明文外洩：

1. **Google 身分認證 (Google Identity Services)**：
   * 嚴格限定授權帳號 `liao.howard@gmail.com` 進行身分驗證。
   * 拒絕非授權 Google 帳號存取並觸發即時防護告警。
2. **端對端 AES-256-GCM 本地加密 (Web Crypto Subtle API)**：
   * 原始網頁內容於編譯時期轉換為高強度密文酬載（PBKDF2 100,000 次疊代、SHA-256、12-byte IV 與 16-byte GCM 認證標籤）。
   * 公開之 `index.html` 原始碼中完全不含任何明文 DOM 結構與機密內容。
3. **即時遙測與資安稽核 (Real-Time Telemetry Audit)**：
   * 登入嘗試、授權解鎖、Prompt 複製與指令執行事件自動透過 `sendBeacon` 發送至遙測日誌，並連動 LINE Bot 告警。
4. **雙主題自適應**：
   * 支援 **☀️ 埃及琥珀 (Egyptian Pharaoh)** 與 **🌙 曜石黑金 (Deep Obsidian)** 自由切換。

## 🌐 部署位址

* **GitHub Pages**: [https://howardliao.github.io/ToolBoard/](https://howardliao.github.io/ToolBoard/)
* **安全存取參數**: 支援已授權裝置 `localStorage` 離線快取與 URL 直通解密 (`?key=...`)。
