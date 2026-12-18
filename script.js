(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;

  // Remember an incoming section link, then keep the browser address clean.
  // The target is still brought into view; only the visible URL fragment is removed.
  const initialHash = window.location.hash;
  const cleanCurrentUrl = () => `${window.location.pathname}${window.location.search}`;
  if (initialHash && window.history && window.history.replaceState) {
    window.history.replaceState(window.history.state, '', cleanCurrentUrl());
  }

  // Run the coordinated first-visit hero entrance once per page load.
  // Deep links and reduced-motion preferences bypass the entrance sequence.
  if (!reducedMotion && !initialHash) {
    root.classList.add('nudge-entrance-ready');
  }

  const year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());

  // Resolve an incoming deep link without leaving a fragment in the address bar.
  if (initialHash) {
    const initialTargetId = decodeURIComponent(initialHash.slice(1));
    const initialTarget = document.getElementById(initialTargetId);
    if (initialTarget) {
      window.requestAnimationFrame(() => {
        initialTarget.scrollIntoView({ behavior: 'auto', block: 'start' });
      });
    }
  }

  // Internal links scroll to their section without adding #fragment text to the URL.
  // replaceState keeps the address clean and avoids creating a history entry per section.
  $$('a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => {
      const href = link.getAttribute('href');
      if (!href || href.length < 2) return;

      let targetId;
      try {
        targetId = decodeURIComponent(href.slice(1));
      } catch (_) {
        return;
      }

      const target = document.getElementById(targetId);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start'
      });

      if (window.history && window.history.replaceState) {
        window.history.replaceState(window.history.state, '', cleanCurrentUrl());
      }
    });
  });

  // Enhance the mobile navigation only after its controls are available.
  const menuButton = $('.menu-toggle');
  const navLinks = $('.nav-links');
  const nav = $('.nav');

  const closeMenu = (restoreFocus = false) => {
    if (!menuButton || !navLinks) return;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    navLinks.classList.remove('is-open');
    document.body.classList.remove('menu-open');
    if (restoreFocus) menuButton.focus({ preventScroll: true });
  };

  if (menuButton && navLinks && nav) {
    const navItems = $$('.nav-links a[href^="#"]:not(.nav-download)');

    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') !== 'true';
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      navLinks.classList.toggle('is-open', open);
      document.body.classList.toggle('menu-open', open);
      if (open && navItems[0]) navItems[0].focus({ preventScroll: true });
    });

    navItems.forEach(link => link.addEventListener('click', () => {
      navItems.forEach(item => item.removeAttribute('aria-current'));
      link.setAttribute('aria-current', 'location');
      closeMenu();
    }));
    $$('.nav-links .nav-download').forEach(link => link.addEventListener('click', () => closeMenu()));

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        closeMenu(true);
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 760) closeMenu();
    }, { passive: true });

    nav.classList.add('is-enhanced');
    root.classList.add('nav-enhanced');
    window.requestAnimationFrame(() => nav.classList.add('nav-ready'));
  }

  // Reveal-on-scroll is progressive enhancement: content is visible by default.
  const revealItems = $$('.reveal');
  if ('IntersectionObserver' in window && !reducedMotion && revealItems.length) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });

    revealItems.forEach(item => revealObserver.observe(item));
    root.classList.add('reveal-enhanced');
  }

  // Reading progress and subtle desktop screenshot movement.
  const progressBar = $('.scroll-progress span');
  const parallaxItems = $$('[data-parallax]');
  let ticking = false;

  const updateScrollEffects = () => {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (progressBar) {
      progressBar.style.width = `${Math.min(100, (window.scrollY / maxScroll) * 100)}%`;
    }

    if (!reducedMotion && window.innerWidth > 760) {
      const viewportCenter = window.innerHeight * 0.5;
      parallaxItems.forEach(item => {
        const rect = item.getBoundingClientRect();
        const amount = Number(item.dataset.parallax || 0);
        const offset = Math.max(-22, Math.min(22, -(rect.top + rect.height * 0.5 - viewportCenter) * amount));
        item.style.translate = `0 ${offset}px`;
      });
    }
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollEffects);
      ticking = true;
    }
  }, { passive: true });
  window.addEventListener('resize', updateScrollEffects, { passive: true });
  updateScrollEffects();
})();
