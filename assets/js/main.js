/**
 * main.js — 知識付費一頁式購物車
 * 功能：
 *  1. CTA 按鈕點擊追蹤
 *  2. 倒數計時（24 小時早鳥優惠）
 */

/* ============================================================
   1. CTA 點擊追蹤
   ============================================================ */
(function initCTATracking() {
  document.addEventListener('click', function (e) {
    const btn = e.target.closest('[data-cta]');
    if (!btn) return;

    const ctaId = btn.dataset.cta;
    const timestamp = new Date().toISOString();

    // 記錄到 localStorage（示範用，實際可替換為 GA / FB Pixel / 自建 API）
    try {
      const log = JSON.parse(localStorage.getItem('cta_clicks') || '[]');
      log.push({ cta: ctaId, time: timestamp, url: location.href });
      localStorage.setItem('cta_clicks', JSON.stringify(log.slice(-100))); // 保留最近 100 筆
    } catch (_) { /* localStorage 不可用時靜默略過 */ }

    // 示範：輸出到 console（上線時可移除）
    console.log('[CTA Click]', ctaId, timestamp);

    // ---- 擴充點：串接 Google Analytics 4 ----
    // if (typeof gtag === 'function') {
    //   gtag('event', 'cta_click', { cta_id: ctaId });
    // }

    // ---- 擴充點：串接 Facebook Pixel ----
    // if (typeof fbq === 'function') {
    //   fbq('trackCustom', 'CTAClick', { cta_id: ctaId });
    // }
  });
})();


/* ============================================================
   2. 倒數計時
   ============================================================
   規則：
   - 以 localStorage 儲存截止時間，確保重新整理後不重置
   - 預設 24 小時
   - 同時更新頁面上所有計時器組（Hero + Final CTA）
   ============================================================ */
(function initCountdown() {
  const STORAGE_KEY = 'shop3_deadline';
  const DURATION_MS = 3 * 24 * 60 * 60 * 1000; // 3 天（招生截止）

  // 取得或設定截止時間
  let deadline = parseInt(localStorage.getItem(STORAGE_KEY), 10);
  if (!deadline || deadline < Date.now()) {
    deadline = Date.now() + DURATION_MS;
    localStorage.setItem(STORAGE_KEY, String(deadline));
  }

  // 選取所有計時器 DOM（支援多組）
  const groups = [
    {
      days:    document.getElementById('cd-days'),
      hours:   document.getElementById('cd-hours'),
      minutes: document.getElementById('cd-minutes'),
      seconds: document.getElementById('cd-seconds'),
    },
    {
      days:    document.getElementById('cd-days-2'),
      hours:   document.getElementById('cd-hours-2'),
      minutes: document.getElementById('cd-minutes-2'),
      seconds: document.getElementById('cd-seconds-2'),
    },
  ];

  function pad(n) { return String(n).padStart(2, '0'); }

  function tick() {
    const remaining = Math.max(0, deadline - Date.now());

    const totalSeconds = Math.floor(remaining / 1000);
    const d = Math.floor(totalSeconds / 86400);
    const h = Math.floor((totalSeconds % 86400) / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;

    groups.forEach(function (g) {
      if (g.days)    g.days.textContent    = pad(d);
      if (g.hours)   g.hours.textContent   = pad(h);
      if (g.minutes) g.minutes.textContent = pad(m);
      if (g.seconds) g.seconds.textContent = pad(s);
    });

    if (remaining === 0) {
      clearInterval(timer);
      // 倒數結束後的處理（例如：隱藏早鳥標籤、更新文案）
      document.querySelectorAll('.countdown-box').forEach(function (el) {
        el.style.opacity = '0.4';
      });
      console.log('[Countdown] 早鳥優惠已結束');
    }
  }

  tick(); // 立即執行一次，避免首秒空白
  var timer = setInterval(tick, 1000);
})();


/* ============================================================
   3. 平滑錨點捲動（補強瀏覽器相容性）
   ============================================================ */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();


/* ============================================================
   4. FAQ 手風琴（增強：同時只開一項）
   ============================================================ */
(function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (this.open) {
        faqItems.forEach(function (other) {
          if (other !== item) other.removeAttribute('open');
        });
      }
    });
  });
})();
