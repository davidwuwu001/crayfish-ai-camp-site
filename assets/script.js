/* ============================================================
   小龙虾 AI 编程营 · interactions
   - nav scrolled state + mobile toggle
   - intersection reveal (staggered)
   - FAQ accordion (single-open)
   - enroll form 前端占位提示
   - footer year
   ============================================================ */

(function () {
  'use strict';

  /* ---------------- Nav scroll state ---------------- */
  const nav = document.getElementById('nav');
  const onScroll = () => {
    if (!nav) return;
    nav.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------- Mobile menu toggle ---------------- */
  const toggleBtn = document.getElementById('navToggle');
  if (toggleBtn && nav) {
    toggleBtn.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggleBtn.setAttribute('aria-expanded', String(open));
    });

    nav.querySelectorAll('.nav__links a').forEach((a) => {
      a.addEventListener('click', () => {
        nav.classList.remove('is-open');
        toggleBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------------- Reveal on scroll ---------------- */
  const revealTargets = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && revealTargets.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const siblings = el.parentElement
              ? Array.from(el.parentElement.querySelectorAll(':scope > [data-reveal]'))
              : [];
            const idx = siblings.indexOf(el);
            if (idx > -1) {
              el.style.setProperty('--reveal-delay', `${idx * 80}ms`);
            }
            el.classList.add('is-in');
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-in'));
  }

  /* ---------------- FAQ accordion ---------------- */
  const faqItems = document.querySelectorAll('.faq__item');
  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq__q');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      faqItems.forEach((other) => {
        other.classList.remove('is-open');
        const otherBtn = other.querySelector('.faq__q');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------------- Enroll form (前端占位) ---------------- */
  const form = document.getElementById('enrollForm');
  const status = document.getElementById('enrollStatus');
  if (form && status) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = (data.get('name') || '').toString().trim();
      const phone = (data.get('phone') || '').toString().trim();
      const stage = (data.get('stage') || '').toString().trim();

      if (!name || !phone || !stage) {
        status.style.color = '#FFE4D3';
        status.textContent = '→ 请完整填写以上三项，我们才能把课表发给您';
        return;
      }
      const phoneOk = /^(1\d{10}|[\w.\-@]+)$/.test(phone);
      if (!phoneOk) {
        status.style.color = '#FFE4D3';
        status.textContent = '→ 手机号或微信号格式似乎不对，请再检查一下';
        return;
      }

      status.style.color = '#FFC83D';
      status.textContent = `→ 收到，${name} 家长。课表 PDF 与名额信息将发送到您留下的联系方式。`;
      form.reset();
    });
  }

  /* ---------------- Footer year ---------------- */
  const y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());

})();
