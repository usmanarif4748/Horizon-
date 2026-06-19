/* ROZGAAR HUB — Interactivity */
(function () {
  'use strict';

  // Categories dropdown
  const catBtn = document.getElementById('categories-btn');
  const catMenu = document.getElementById('categories-menu');

  if (catBtn && catMenu) {
    catBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = catMenu.classList.toggle('open');
      catBtn.setAttribute('aria-expanded', open);
    });

    document.addEventListener('click', (e) => {
      if (!catMenu.contains(e.target) && !catBtn.contains(e.target)) {
        catMenu.classList.remove('open');
        catBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Mobile menu
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const overlay = document.getElementById('mobile-nav-overlay');
  const closeBtn = document.getElementById('mobile-nav-close');

  function openMobileMenu() {
    menuBtn.classList.add('active');
    mobileNav.classList.add('open');
    overlay.classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    menuBtn.classList.remove('active');
    mobileNav.classList.remove('open');
    overlay.classList.remove('show');
    document.body.style.overflow = '';
  }

  if (menuBtn) menuBtn.addEventListener('click', openMobileMenu);
  if (closeBtn) closeBtn.addEventListener('click', closeMobileMenu);
  if (overlay) overlay.addEventListener('click', closeMobileMenu);

  // Categories scroll arrows
  const track = document.getElementById('categories-track');
  const leftArrow = document.getElementById('cat-scroll-left');
  const rightArrow = document.getElementById('cat-scroll-right');
  const scrollAmount = 240;

  if (leftArrow && track) {
    leftArrow.addEventListener('click', () => {
      track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });
  }

  if (rightArrow && track) {
    rightArrow.addEventListener('click', () => {
      track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });
  }

  // Cart badge demo interaction
  const cartBadge = document.getElementById('cart-badge');
  let cartCount = 0;

  document.querySelectorAll('.btn--primary, .text-link').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      cartCount++;
      if (cartBadge) {
        cartBadge.textContent = cartCount;
        cartBadge.classList.remove('bump');
        void cartBadge.offsetWidth; // force reflow
        cartBadge.classList.add('bump');
      }
    });
  });

  // Entrance animations
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll('.hero-card, .cat-item').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = `opacity 0.6s ease ${i * 0.08}s, transform 0.6s ease ${i * 0.08}s`;
    observer.observe(el);
  });
})();
