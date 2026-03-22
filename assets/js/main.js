/* ============================================================
   煥顏美研所 — main.js
   功能：CTA 點擊追蹤、倒數計時、滾動淡入動畫
============================================================ */

'use strict';

/* ============================================================
   1. 倒數計時器
   目標：設定到今天 23:59:59，製造今日限時緊迫感
============================================================ */
(function initCountdown() {
  // 計算到今日午夜前的剩餘秒數
  function getTargetTime() {
    const now = new Date();
    const target = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      23, 59, 59, 0
    );
    return target;
  }

  // 格式化為兩位數
  function pad(n) {
    return String(n).padStart(2, '0');
  }

  // 更新所有倒數顯示元素
  function updateDisplay(hours, minutes, seconds) {
    const ids = [
      ['countdown-hours',   'countdown-hours-2'],
      ['countdown-minutes', 'countdown-minutes-2'],
      ['countdown-seconds', 'countdown-seconds-2'],
    ];
    const values = [pad(hours), pad(minutes), pad(seconds)];

    ids.forEach((group, i) => {
      group.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = values[i];
      });
    });
  }

  function tick() {
    const now = new Date();
    const target = getTargetTime();
    let diff = Math.max(0, Math.floor((target - now) / 1000));

    const hours   = Math.floor(diff / 3600);
    diff -= hours * 3600;
    const minutes = Math.floor(diff / 60);
    const seconds = diff % 60;

    updateDisplay(hours, minutes, seconds);
  }

  // 初始化並每秒更新
  tick();
  setInterval(tick, 1000);
})();


/* ============================================================
   2. CTA 按鈕點擊追蹤
   說明：收集各 CTA 的點擊次數，可接 GA4 / Meta Pixel
============================================================ */
(function initCtaTracking() {
  // 追蹤資料（存於記憶體，可擴充至 localStorage / API）
  const stats = {};

  document.addEventListener('click', function (e) {
    const btn = e.target.closest('.cta-btn');
    if (!btn) return;

    // 取得按鈕識別名
    const label = btn.dataset.ctaLabel
      || btn.getAttribute('href')
      || btn.textContent.trim().slice(0, 30);

    stats[label] = (stats[label] || 0) + 1;

    // --- 接 Google Analytics 4 ---
    // window.gtag && gtag('event', 'cta_click', {
    //   event_category: 'engagement',
    //   event_label: label,
    //   value: 1,
    // });

    // --- 接 Meta Pixel ---
    // window.fbq && fbq('track', 'InitiateCheckout', { content_name: label });

    console.log('[CTA Click]', label, '| 累計:', stats[label]);
  });

  // 對外暴露，方便 debug
  window.__ctaStats = stats;
})();


/* ============================================================
   3. 滾動淡入動畫（IntersectionObserver）
============================================================ */
(function initFadeIn() {
  const targets = document.querySelectorAll('section, .fade-in');

  if (!window.IntersectionObserver) return; // 瀏覽器不支援則跳過

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // 只觸發一次
        }
      });
    },
    { threshold: 0.1 }
  );

  targets.forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
  });
})();


/* ============================================================
   4. FAQ 手風琴（原生 <details>，額外加平滑動畫）
============================================================ */
(function initFaq() {
  const allDetails = document.querySelectorAll('#faq details');

  allDetails.forEach(detail => {
    detail.addEventListener('toggle', () => {
      if (detail.open) {
        // 可選：關閉其他已展開的項目（手風琴模式）
        // allDetails.forEach(d => { if (d !== detail) d.open = false; });
      }
    });
  });
})();


/* ============================================================
   5. 平滑錨點捲動（備援，for 不支援 scroll-behavior 的瀏覽器）
============================================================ */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();
