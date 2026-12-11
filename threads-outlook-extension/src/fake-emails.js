(() => {
  'use strict';

  const now = Date.now();
  const HOUR = 3600 * 1000;
  const DAY = 24 * HOUR;

  window.TO_FAKE_EMAILS = [
    {
      id: 'boss-1',
      isBossMock: true,
      author: '專案管理系統 PM-Desk',
      email: 'pm-notify@northwind-corp.example',
      avatarLetter: 'P',
      avatarColor: '#1b4d7a',
      subject: '【週報提醒】Q4 客戶服務入口改版進度追蹤（第 49 週）',
      preview: '請各模組負責人於今日 17:00 前更新本週里程碑完成率與下週待辦事項...',
      timestamp: now - 2 * HOUR,
      timeLabel: '上午 09:15',
      fullTimeLabel: '週五 2026/12/11 上午 09:15',
      bucket: '今天',
      unread: true,
      blockedBanner: false,
      bodyHtml: `
        <div class="to-mock-card">
          <div class="to-mock-kicker">專案進度自動通知</div>
          <h3 class="to-mock-heading">Q4 客戶服務入口改版 — 第 49 週進度彙整</h3>
          <p>各位專案成員您好，</p>
          <p>提醒您於今日下午 <strong>17:00</strong> 前至專案看板更新本週工作進度，以便系統於週五晚間自動彙整週報寄送給主管檢閱。</p>
          <div class="to-mock-box">
            <div><strong>專案代號：</strong>NW-2026-Q4-PORTAL</div>
            <div><strong>目前整體完成度：</strong>78%（符合原訂排程）</div>
            <div><strong>下個里程碑：</strong>UAT 整合測試驗收（2026/12/18）</div>
            <div><strong>待確認項目：</strong>報表匯出欄位規格與權限矩陣</div>
          </div>
          <p>若有跨組相依阻礙或時程調整需求，請直接於看板留言標註 PM 協助協調。</p>
          <p class="to-mock-sign">此郵件由內部專案追蹤系統自動發送。<br>專案管理辦公室 (PMO)</p>
        </div>
      `
    },
    {
      id: 'boss-2',
      isBossMock: true,
      author: '雲端維運監控中心 CloudOps',
      email: 'ops-report@northwind-corp.example',
      avatarLetter: 'C',
      avatarColor: '#174e74',
      subject: '[系統通報] 夜間批次報表排程效能最佳化完成報告（回應時間降低 42%）',
      preview: '已完成主資料庫查詢索引重建與快取分層調整，晨間尖峰 CPU 負載穩定維持在 35% 以下...',
      timestamp: now - 20 * HOUR,
      timeLabel: '週四 下午 03:40',
      fullTimeLabel: '週四 2026/12/10 下午 03:40',
      bucket: '昨天',
      unread: true,
      blockedBanner: true,
      bodyHtml: `
        <div class="to-mock-card">
          <div class="to-mock-kicker">基礎設施維運報告 · CloudOps</div>
          <h3 class="to-mock-heading">夜間批次作業與資料庫查詢最佳化結果</h3>
          <p><strong>變更單號：CHG-2026-88412 &nbsp;|&nbsp; 執行狀態：已完成驗證</strong></p>
          <p>維運團隊已於昨日離峰時段完成核心報表叢集之複合索引重建，並將每日對帳批次拆分至獨立唯讀節點執行。</p>
          <div class="to-mock-box">
            <div><strong>觀測指標對比：</strong></div>
            <ul style="margin:6px 0 0 18px; padding:0; line-height:1.8;">
              <li>每日銷售彙總報表產出時間：<strong>48 分鐘 → 19 分鐘</strong></li>
              <li>資料庫 P95 查詢延遲：<strong>310 ms → 178 ms</strong></li>
              <li>上午 09:00 登入尖峰 CPU 使用率：<strong>穩定低於 35%</strong></li>
            </ul>
          </div>
          <p>目前所有服務健康檢查均為正常（HTTP 200），後續將持續觀察 72 小時並納入月度容量規劃報告。</p>
          <p class="to-mock-sign">雲端平台與基礎架構維運組 敬上</p>
        </div>
      `
    },
    {
      id: 'boss-3',
      isBossMock: true,
      author: '財務行政服務台 Finance Desk',
      email: 'finance-desk@northwind-corp.example',
      avatarLetter: 'F',
      avatarColor: '#1c5d58',
      subject: '【行政提醒】12 月份差旅費用與專案採購請款單關帳時程通知',
      preview: '配合年度結算作業，本月各項費用報支單請於 12/22 (週二) 中午 12:00 前送出主管簽核...',
      timestamp: now - 2 * DAY,
      timeLabel: '週三 下午 02:18',
      fullTimeLabel: '週三 2026/12/09 下午 02:18',
      bucket: '本週',
      unread: false,
      blockedBanner: false,
      bodyHtml: `
        <div class="to-mock-card">
          <div class="to-mock-kicker">財務處年度結算公告</div>
          <h3 class="to-mock-heading">12 月份費用報支與請款作業截止日</h3>
          <p>各位同仁好，</p>
          <p>因應 2026 年度財務結帳作業，敬請有差旅交通費、業務交際費或專案零星採購需報銷之同仁留意以下時間點：</p>
          <div class="to-mock-box">
            <div><strong>線上送單截止：</strong>2026/12/22（週二）12:00</div>
            <div><strong>紙本憑證繳交：</strong>2026/12/23（週三）17:00 前送至 6 樓財務櫃台</div>
            <div><strong>預計撥款日期：</strong>2026/12/30（週三）</div>
          </div>
          <p>逾期提交之單據將自動順延至 2027 年 1 月份帳期處理，感謝您的配合。</p>
        </div>
      `
    },
    {
      id: 'boss-4',
      isBossMock: true,
      author: '內部知識庫 Wiki Digest',
      email: 'wiki-digest@northwind-corp.example',
      avatarLetter: 'W',
      avatarColor: '#5c3c6b',
      subject: '本週技術文件更新摘要：API 介面規格書 v2.4 與測試環境部署手冊',
      preview: '您追蹤的 3 份文件有最新修訂：新增 Webhook 簽章驗證範例、修正分頁參數說明...',
      timestamp: now - 3 * DAY,
      timeLabel: '週二 上午 10:50',
      fullTimeLabel: '週二 2026/12/08 上午 10:50',
      bucket: '本週',
      unread: false,
      blockedBanner: true,
      bodyHtml: `
        <div class="to-mock-card">
          <div class="to-mock-kicker">Confluence / 內部知識庫每週摘要</div>
          <h3 class="to-mock-heading">近期修訂文件清單</h3>
          <p>以下為您訂閱空間中近 7 日內更新之重點文件：</p>
          <div class="to-mock-box">
            <div>1. <strong>外部合作夥伴 API 規格書 v2.4</strong> — 補齊 Webhook HMAC-SHA256 驗簽範例</div>
            <div>2. <strong>Staging 測試環境快速部署指南</strong> — 更新容器映像檔標籤與環境變數清單</div>
            <div>3. <strong>客服工單 SLA 分級處理流程</strong> — 調整 P2 事件升級通知門檻</div>
          </div>
          <p>若對文件內容有疑問，歡迎於頁面下方留言區直接標記維護者討論。</p>
        </div>
      `
    },
    {
      id: 'boss-5',
      isBossMock: true,
      author: '人力資源部 HR Portal',
      email: 'hr-learning@northwind-corp.example',
      avatarLetter: 'H',
      avatarColor: '#2c5b8c',
      subject: '【教育訓練】跨部門協作與專案風險管理實務工作坊 — 開放報名',
      preview: '本場線上講座將於下週三 14:00 舉行，全程參與可認列年度學習時數 2 小時...',
      timestamp: now - 4 * DAY,
      timeLabel: '週一 下午 04:05',
      fullTimeLabel: '週一 2026/12/07 下午 04:05',
      bucket: '本週',
      unread: false,
      blockedBanner: false,
      bodyHtml: `
        <div class="to-mock-card">
          <div class="to-mock-kicker">企業學習發展中心</div>
          <h3 class="to-mock-heading">跨部門協作與專案風險管理實務工作坊</h3>
          <p>各位同仁您好，</p>
          <p>12 月份內部職能分享講座現已開放報名，將由資深顧問透過實際案例解析需求變更控管與利害關係人溝通技巧。</p>
          <div class="to-mock-box">
            <div><strong>時間：</strong>2026/12/16（週三）14:00 ~ 16:00</div>
            <div><strong>形式：</strong>線上直播會議（報名成功後自動寄發會議連結）</div>
            <div><strong>學習時數：</strong>2 小時</div>
          </div>
          <p class="to-mock-sign">人力資源部 人才發展組</p>
        </div>
      `
    }
  ];

  window.TO_FAKE_CALENDAR = [
    { time: '09:30 - 10:00', title: '每日站立會議 (Daily Standup)', location: '線上會議室 A', color: '#0f6cbd' },
    { time: '10:30 - 11:30', title: 'Q4 客戶服務入口改版進度同步', location: '會議室 502 / 線上同步', color: '#498205' },
    { time: '14:00 - 15:00', title: '報表系統效能檢討與容量規劃', location: '線上會議室 B', color: '#c4314b' },
    { time: '16:00 - 16:30', title: '跨部門需求確認與測試排程對齊', location: '會議室 301', color: '#8764b8' }
  ];
})();
