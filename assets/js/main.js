/**
 * 生活好物精選 — main.js
 * 功能：CTA 點擊追蹤、倒數計時、漸入動畫
 */

/* ================================================
   1. 倒數計時
   目標：優惠結束時間（從現在起 +24 小時）
   ================================================ */
(function initCountdown() {
  const STORAGE_KEY = 'lifestyle_deadline';

  // 若已有儲存的截止時間就沿用，否則新建 +24h
  let deadline = localStorage.getItem(STORAGE_KEY);
  if (!deadline) {
    deadline = Date.now() + 24 * 60 * 60 * 1000;
    localStorage.setItem(STORAGE_KEY, deadline);
  }
  deadline = Number(deadline);

  const hoursEl   = document.getElementById('cd-hours');
  const minutesEl = document.getElementById('cd-minutes');
  const secondsEl = document.getElementById('cd-seconds');

  if (!hoursEl || !minutesEl || !secondsEl) return;

  function pad(n) {
    return String(Math.max(0, n)).padStart(2, '0');
  }

  function tick() {
    const remaining = deadline - Date.now();

    if (remaining <= 0) {
      hoursEl.textContent   = '00';
      minutesEl.textContent = '00';
      secondsEl.textContent = '00';
      return;
    }

    const totalSeconds = Math.floor(remaining / 1000);
    const hours   = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    hoursEl.textContent   = pad(hours);
    minutesEl.textContent = pad(minutes);
    secondsEl.textContent = pad(seconds);
  }

  tick();
  setInterval(tick, 1000);
})();


/* ================================================
   2. CTA 點擊追蹤
   支援 GA4 / 自訂 dataLayer，不強依賴外部腳本
   ================================================ */
(function initCtaTracking() {
  const ctaButtons = document.querySelectorAll('.cta-btn');

  ctaButtons.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      const label  = btn.textContent.trim().slice(0, 50);
      const section = btn.closest('section')?.id || 'unknown';
      const href   = btn.getAttribute('href') || '';

      // --- Google Analytics 4 ---
      if (typeof gtag === 'function') {
        gtag('event', 'cta_click', {
          event_category: 'engagement',
          event_label: label,
          section: section,
          destination: href,
        });
      }

      // --- 自訂 dataLayer（GTM 相容） ---
      if (typeof dataLayer !== 'undefined') {
        dataLayer.push({
          event: 'cta_click',
          ctaLabel: label,
          ctaSection: section,
          ctaHref: href,
        });
      }

      // --- 開發模式 console log ---
      if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
        console.log('[CTA Click]', { label, section, href });
      }
    });
  });
})();


/* ================================================
   3. 漸入動畫（Intersection Observer）
   ================================================ */
(function initFadeIn() {
  const targets = document.querySelectorAll(
    '#pain .bg-white, #benefits .bg-brand-cream, #trust .bg-white, .fade-in-up'
  );

  if (!window.IntersectionObserver) return; // 舊瀏覽器降級

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  targets.forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
})();


/* ================================================
   4. 平滑捲動（補強原生 scroll-behavior）
   ================================================ */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = anchor.getAttribute('href').slice(1);
      const target   = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();


/* ================================================
   5. FAQ details 動畫（關閉其他已展開項目）
   ================================================ */
(function initFaqAccordion() {
  const allDetails = document.querySelectorAll('#faq details');

  allDetails.forEach(function (detail) {
    detail.addEventListener('toggle', function () {
      if (detail.open) {
        allDetails.forEach(function (other) {
          if (other !== detail && other.open) {
            other.removeAttribute('open');
          }
        });
      }
    });
  });
})();
