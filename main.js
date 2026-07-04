/* =========================================================
   Fofa Portfolio — main.js
   Shared behavior across every page:
   - Mobile nav toggle
   - Active nav link highlighting
   - Dynamic footer year
   - Scroll-reveal animations
   - Hero typewriter effect (homepage only)
   - Animated skill bars (about page only)
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {
  initMobileNav();
  highlightActiveNav();
  setFooterYear();
  initScrollReveal();
  initTypewriter();
  initSkillBars();
});

// ---- Mobile nav toggle ----
function initMobileNav() {
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('main-nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', function () {
    const isOpen = nav.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close the menu automatically once a link is tapped (mobile UX)
  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      nav.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ---- Active nav link highlighting ----
function highlightActiveNav() {
  const links = document.querySelectorAll('.main-nav a, .footer-nav a');
  let currentPage = window.location.pathname.split('/').pop();
  if (currentPage === '') currentPage = 'index.html';

  links.forEach(function (link) {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    }
  });
}

// ---- Dynamic footer year ----
function setFooterYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

// ---- Scroll reveal using IntersectionObserver ----
function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  if (!('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
    return;
  }

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(function (el) { observer.observe(el); });
}

// ---- Typewriter effect for the hero role text (homepage only) ----
function initTypewriter() {
  const el = document.getElementById('role-text');
  if (!el) return;

  const roles = [
    'Computer Science Student',
    'Aspiring Software Engineer',
    'Frontend Web Developer',
    'Lifelong Learner'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const currentRole = roles[roleIndex];

    if (!deleting) {
      charIndex++;
      el.textContent = currentRole.substring(0, charIndex);
      if (charIndex === currentRole.length) {
        deleting = true;
        setTimeout(tick, 1400);
        return;
      }
    } else {
      charIndex--;
      el.textContent = currentRole.substring(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }
    setTimeout(tick, deleting ? 40 : 80);
  }

  tick();
}

// ---- Animated skill bars (about page only) ----
function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar-fill');
  if (!bars.length) return;

  if (!('IntersectionObserver' in window)) {
    bars.forEach(function (bar) { bar.style.width = bar.dataset.width + '%'; });
    return;
  }

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.width + '%';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  bars.forEach(function (bar) { observer.observe(bar); });
}
