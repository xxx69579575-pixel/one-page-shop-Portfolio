/**
 * 淨居家 — 居家清潔一頁式銷售頁
 * main.js — CTA 點擊追蹤 + 倒數計時
 */

/* ============================================================
   1. CTA 點擊追蹤
   追蹤所有 .cta-btn 的點擊，記錄 data-cta 屬性與時間戳
   ============================================================ */

(function initCtaTracking() {
  /**
   * 送出追蹤事件至分析平台
   * @param {string} ctaName - 按鈕識別名稱（來自 data-cta）
   * @param {string} href     - 目標連結
   */
  function trackCtaClick(ctaName, href) {
    const payload = {
      event:     'cta_click',
      cta_name:  ctaName,
      href:      href,
      timestamp: new Date().toISOString(),
      page:      window.location.pathname,
    };

    // — 主控台日誌（開發用）—
    console.log('[CTA Track]', payload);

    // — Google Analytics 4（GA4）事件 —
    if (typeof gtag === 'function') {
      gtag('event', 'cta_click', {
        cta_name: ctaName,
        page_location: window.location.href,
      });
    }

    // — Meta Pixel 事件 —
    if (typeof fbq === 'function') {
      fbq('trackCustom', 'CTAClick', { cta_name: ctaName });
    }

    // — 自訂後端追蹤（選用）—
    // fetch('/api/track', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(payload),
    //   keepalive: true,
    // }).catch(() => {});
  }

  // 委派事件：監聽所有 .cta-btn 的點擊
  document.addEventListener('click', function (e) {
    const btn = e.target.closest('.cta-btn');
    if (!btn) return;
    const ctaName = btn.dataset.cta || 'unknown';
    const href    = btn.href || btn.getAttribute('href') || '#';
    trackCtaClick(ctaName, href);
  });
})();


/* ============================================================
   2. 倒數計時器
   計算距離下一個午夜（00:00:00）的剩餘時間
   ============================================================ */

(function initCountdown() {
  /**
   * 取得距離今日午夜的剩餘秒數
   * @returns {number}
   */
  function getSecondsUntilMidnight() {
    const now      = new Date();
    const midnight = new Date(now);
    midnight.setHours(24, 0, 0, 0);
    return Math.floor((midnight - now) / 1000);
  }

  /**
   * 將秒數格式化為 HH:MM:SS 字串
   * @param {number} totalSeconds
   * @returns {string}
   */
  function formatTime(totalSeconds) {
    if (totalSeconds <= 0) return '00:00:00';
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    return [h, m, s].map(n => String(n).padStart(2, '0')).join(':');
  }

  // 所有倒數顯示元素
  const timerEls = [
    document.getElementById('countdown-timer'),
    document.getElementById('countdown-timer-2'),
    document.getElementById('countdown-timer-3'),
  ].filter(Boolean);

  if (timerEls.length === 0) return;

  let remaining = getSecondsUntilMidnight();

  // 立即渲染一次
  timerEls.forEach(el => { el.textContent = formatTime(remaining); });

  const interval = setInterval(function () {
    remaining -= 1;
    if (remaining < 0) {
      remaining = getSecondsUntilMidnight(); // 重置為下一天
    }
    const formatted = formatTime(remaining);
    timerEls.forEach(el => { el.textContent = formatted; });
  }, 1000);

  // 頁面卸載時清除計時器
  window.addEventListener('beforeunload', function () {
    clearInterval(interval);
  });
})();


/* ============================================================
   3. FAQ 手風琴展開 / 收合
   ============================================================ */

/**
 * 切換 FAQ 項目展開狀態
 * @param {HTMLElement} btn - 觸發的按鈕元素
 */
function toggleFaq(btn) {
  const content = btn.nextElementSibling;
  const icon    = btn.querySelector('.faq-icon');
  const isOpen  = content.classList.contains('open');

  // 收合所有其他項目
  document.querySelectorAll('.faq-content.open').forEach(function (el) {
    el.classList.remove('open');
    el.classList.add('hidden');
    const siblingIcon = el.previousElementSibling.querySelector('.faq-icon');
    if (siblingIcon) siblingIcon.classList.remove('rotate');
  });

  // 展開目前項目（若之前是收合狀態）
  if (!isOpen) {
    content.classList.remove('hidden');
    content.classList.add('open');
    if (icon) icon.classList.add('rotate');
  }
}


/* ============================================================
   4. 平滑捲動至錨點（補強舊版瀏覽器）
   ============================================================ */

(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      const targetId = link.getAttribute('href').slice(1);
      if (!targetId) return;
      const target = document.getElementById(targetId);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();


/* ============================================================
   5. 頁面載入完成日誌
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {
  console.log('[淨居家] 頁面初始化完成。');
});
