/* ================================================
   House of Beauty — script.js
   Premium interactions & animations
   ================================================ */

(function () {
  'use strict';

  /* ============ LOADER ============ */
  const loader     = document.getElementById('pageLoader');
  const loaderFill = document.getElementById('loaderFill');
  let fillWidth = 0;

  const fillInterval = setInterval(() => {
    fillWidth += Math.random() * 18 + 6;
    if (fillWidth >= 90) { fillWidth = 90; clearInterval(fillInterval); }
    loaderFill.style.width = fillWidth + '%';
  }, 80);

  window.addEventListener('load', () => {
    clearInterval(fillInterval);
    loaderFill.style.transition = 'width .3s ease';
    loaderFill.style.width = '100%';
    setTimeout(() => {
      loader.classList.add('done');
      initReveal();
    }, 500);
  });

  /* ============ CUSTOM CURSOR ============ */
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  let mx = -100, my = -100, rx = -100, ry = -100;

  if (window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

    (function animCursor() {
      rx += (mx - rx) * 0.14;
      ry += (my - ry) * 0.14;
      dot.style.left  = mx + 'px';
      dot.style.top   = my + 'px';
      ring.style.left = rx + 'px';
      ring.style.top  = ry + 'px';
      requestAnimationFrame(animCursor);
    })();

    document.querySelectorAll('a, button, .cat-card, .rv-card, .gm-item').forEach(el => {
      el.addEventListener('mouseenter', () => ring.classList.add('expand'));
      el.addEventListener('mouseleave', () => ring.classList.remove('expand'));
    });
  }

  /* ============ HEADER ON SCROLL ============ */
  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  /* ============ MOBILE NAV ============ */
  const burger  = document.getElementById('burgerBtn');
  const nav     = document.getElementById('mainNav');

  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    nav.classList.toggle('open');
  });
  nav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      burger.classList.remove('open');
      nav.classList.remove('open');
    });
  });

  /* ============ SMOOTH SCROLL ============ */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = header.offsetHeight + 16;
      window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
    });
  });

  /* ============ SCROLL REVEAL ============ */
  function initReveal() {
    const revealEls = document.querySelectorAll('[data-reveal]');

    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el    = entry.target;
          const delay = parseInt(el.dataset.delay || 0, 10);
          setTimeout(() => el.classList.add('visible'), delay);
          obs.unobserve(el);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -32px 0px' });

    revealEls.forEach(el => obs.observe(el));
  }

  /* ============ COUNT-UP ANIMATION ============ */
  function countUp(el) {
    const target   = parseFloat(el.dataset.target);
    const isDecimal = 'decimal' in el.dataset;
    const duration  = 1600;
    const start     = performance.now();
    const easeOut   = t => 1 - Math.pow(1 - t, 3);

    function tick(now) {
      const p = Math.min((now - start) / duration, 1);
      const v = easeOut(p) * target;
      el.textContent = isDecimal ? v.toFixed(1) : Math.floor(v);
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = isDecimal ? target.toFixed(1) : target;
    }
    requestAnimationFrame(tick);
  }

  const countObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { countUp(e.target); countObs.unobserve(e.target); }
    });
  }, { threshold: 0.6 });

  document.querySelectorAll('.count-up').forEach(el => countObs.observe(el));

  /* ============ HERO PARALLAX ============ */
  const heroBgImg = document.querySelector('.hero-bg-img');
  if (heroBgImg) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y < window.innerHeight * 1.2) {
        heroBgImg.style.transform = `scale(1) translateY(${y * 0.22}px)`;
      }
    }, { passive: true });
  }

  /* ============ CATEGORY CARD TILT ============ */
  document.querySelectorAll('.cat-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r  = card.getBoundingClientRect();
      const x  = (e.clientX - r.left) / r.width  - 0.5;
      const y  = (e.clientY - r.top)  / r.height - 0.5;
      card.style.transform = `translateY(-8px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* ============ MARQUEE PAUSE ON HOVER ============ */
  document.querySelectorAll('.mq-items').forEach(mq => {
    mq.addEventListener('mouseenter', () => mq.style.animationPlayState = 'paused');
    mq.addEventListener('mouseleave', () => mq.style.animationPlayState = 'running');
  });

  /* ============ ACTIVE NAV HIGHLIGHT ============ */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  const navObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(l => l.style.color = '');
        const active = document.querySelector(`.nav-link[href="#${e.target.id}"]`);
        if (active && !active.classList.contains('btn-nav')) active.style.color = 'var(--ink)';
      }
    });
  }, { threshold: 0.45 });
  sections.forEach(s => navObs.observe(s));

  /* ============ GALLERY ITEM STAGGER ============ */
  const galleryItems = document.querySelectorAll('.gm-item');
  const gallObs = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.style.opacity = '1', i * 80);
        gallObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  galleryItems.forEach(el => { el.style.opacity = '0'; el.style.transition = 'opacity .6s ease'; gallObs.observe(el); });

})();