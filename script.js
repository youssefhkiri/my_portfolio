/**
 * Portfolio interactions, written in plain JavaScript (no frameworks):
 * - light / dark theme toggle, saved in localStorage
 * - mobile hamburger menu
 * - smooth scrolling to sections
 * - scroll reveal animations
 * - dynamic copyright year
 */
(function () {
  'use strict';

  const THEME_KEY = 'portfolio-theme';
  const MOBILE_BREAKPOINT = 760; // must match the CSS media query

  const html = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  const yearEl = document.getElementById('year');

  // Tell the CSS that JavaScript is running, so reveal elements start hidden.
  html.classList.add('js');

  /* ---------- Theme toggle ---------- */

  // Update the document theme, the button label and the button icon.
  function applyTheme(theme) {
    const isDark = theme === 'dark';
    html.setAttribute('data-theme', isDark ? 'dark' : 'light');
    themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    themeToggle.querySelector('i').className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  }

  // Read the saved theme. Light is the default. Storage can be blocked, so use try/catch.
  function loadTheme() {
    try {
      return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
    } catch (err) {
      return 'light';
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (err) {
      // Storage is unavailable: the theme still changes for this visit.
    }
  }

  applyTheme(loadTheme());

  themeToggle.addEventListener('click', function () {
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    saveTheme(next);
  });

  /* ---------- Mobile menu ---------- */

  function setMenuOpen(isOpen) {
    navLinks.classList.toggle('is-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  }

  menuToggle.addEventListener('click', function () {
    setMenuOpen(!navLinks.classList.contains('is-open'));
  });

  // Escape closes the menu.
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') setMenuOpen(false);
  });

  // Close the menu when the window becomes wide enough for the desktop navigation.
  window.addEventListener('resize', function () {
    if (window.innerWidth > MOBILE_BREAKPOINT) setMenuOpen(false);
  });

  /* ---------- Smooth scrolling ---------- */

  // Every in-page link (navigation, hero buttons, logo) scrolls smoothly to its section.
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      const target = document.getElementById(link.getAttribute('href').slice(1));
      if (!target) return;

      event.preventDefault();
      setMenuOpen(false); // close the mobile menu after choosing a link
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });

      // Move keyboard focus to the section so screen readers announce the new content.
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });

  /* ---------- Scroll reveal animations ---------- */

  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target); // animate once, then stop watching
        }
      });
    }, { threshold: 0.15 });

    revealElements.forEach(function (el) { observer.observe(el); });
  } else {
    // Old browsers: show everything without animation.
    revealElements.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Dynamic copyright year ---------- */

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
