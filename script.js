(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;

  // Run the coordinated first-visit hero entrance once per page load.
  // Deep links and reduced-motion preferences bypass the entrance sequence.
  if (!reducedMotion && !window.location.hash) {
    root.classList.add('nudge-entrance-ready');
  }

  const year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());

  // Keep APK buttons and the release-notes link aligned with the latest
  // published stable GitHub Release. The direct /releases/latest/download URL
  // is also a working fallback if the GitHub API is unavailable.
  const githubReleaseApi = 'https://api.github.com/repos/LuckyLogos/Nudge/releases/latest';
  const githubLatestReleasePage = 'https://github.com/LuckyLogos/Nudge/releases/latest';
  const githubLatestApk = 'https://github.com/LuckyLogos/Nudge/releases/latest/download/Nudge.apk';

  const updateLatestRelease = async () => {
    const downloadLinks = $$('[data-latest-download]');
    const releaseLinks = $$('[data-latest-release]');

    // Set robust defaults immediately. These links follow the newest stable
    // release even when the API request fails or the visitor is offline.
    downloadLinks.forEach(link => { link.href = githubLatestApk; });
    releaseLinks.forEach(link => { link.href = githubLatestReleasePage; });

    try {
      const response = await fetch(githubReleaseApi, {
        headers: { Accept: 'application/vnd.github+json' },
        cache: 'default'
      });
      if (!response.ok) throw new Error(`GitHub Releases returned ${response.status}`);

      const release = await response.json();
      const apk = Array.isArray(release.assets)
        ? release.assets.find(asset => typeof asset.name === 'string' && asset.name.toLowerCase() === 'nudge.apk')
        : null;
      const apkUrl = apk && typeof apk.browser_download_url === 'string'
        ? apk.browser_download_url
        : githubLatestApk;
      const releaseUrl = typeof release.html_url === 'string' && release.html_url
        ? release.html_url
        : githubLatestReleasePage;

      downloadLinks.forEach(link => { link.href = apkUrl; });
      releaseLinks.forEach(link => { link.href = releaseUrl; });
    } catch (error) {
      // Keep the latest-release redirect as the fallback.
      console.warn('Nudge latest release details could not be loaded; using GitHub latest-release links.', error);
    }
  };

  updateLatestRelease();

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
