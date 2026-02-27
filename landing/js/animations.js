import { throttle } from './utils.js';

function initHeaderScroll() {
  const header = document.getElementById('header');
  if (!header) return;

  const handleScroll = throttle(() => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 50) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }
  }, 50);

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const headerHeight = document.getElementById('header')?.offsetHeight || 0;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;

        if (window.lenis) {
          window.lenis.scrollTo(targetPosition, {
            offset: 0,
            immediate: false
          });
        } else {
          window.scrollTo({
            top: targetPosition,
            behavior: prefersReducedMotion ? 'auto' : 'smooth'
          });
        }

        const nav = document.getElementById('nav');
        const burger = document.getElementById('burger');
        if (nav?.classList.contains('is-open')) {
          nav.classList.remove('is-open');
          burger?.setAttribute('aria-expanded', 'false');
          burger?.classList.remove('is-active');
        }
      }
    });
  });
}

export function initAnimations() {
  initHeaderScroll();
  initSmoothScroll();
}
