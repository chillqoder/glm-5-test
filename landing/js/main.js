import { initAnimations } from './animations.js';
import { initForms } from './forms.js';
import { calculateTokens, formatNumber } from './utils.js';

function initMobileMenu() {
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');

  if (!burger || !nav) return;

  burger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', isOpen.toString());
    burger.classList.toggle('is-active', isOpen);
  });

  nav.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
      burger.classList.remove('is-active');
    });
  });

  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !burger.contains(e.target) && nav.classList.contains('is-open')) {
      nav.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
      burger.classList.remove('is-active');
    }
  });
}

function initTokenCalculation() {
  const tokenCalcEl = document.getElementById('token-calc');
  if (!tokenCalcEl) return;

  const tokens = calculateTokens(990);
  tokenCalcEl.textContent = `${formatNumber(tokens)} токенов`;
}

function initLenis() {
  if (typeof Lenis === 'undefined') return;

  window.lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);
}

function init() {
  initMobileMenu();
  initTokenCalculation();
  initAnimations();
  initForms();

  if (window.innerWidth > 1024) {
    initLenis();
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
