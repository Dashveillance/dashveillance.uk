/* Theme switch (dark / light) for the Dashveillance country sites.

   Loaded in <head> without defer so the saved choice is applied before the
   page paints. The choice lives in this browser's localStorage only; it is
   never sent to a server. Light is the default. */
(function () {
  'use strict';

  var KEY = 'dv-theme';
  var root = document.documentElement;
  var BAR = { dark: '#050910', light: '#eef5ff' };

  function saved() {
    try {
      var v = window.localStorage.getItem(KEY);
      return v === 'light' || v === 'dark' ? v : null;
    } catch (e) { return null; }
  }

  function apply(theme) {
    root.setAttribute('data-bs-theme', theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', BAR[theme]);
    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      var next = theme === 'dark' ? 'light' : 'dark';
      btn.setAttribute('aria-label', 'Switch to ' + next + ' mode');
      btn.setAttribute('title', 'Switch to ' + next + ' mode');
    });
  }

  apply(saved() || 'light');

  function ready() {
    apply(root.getAttribute('data-bs-theme') === 'dark' ? 'dark' : 'light');
    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = root.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
        try { window.localStorage.setItem(KEY, next); } catch (e) { /* private mode: lasts for this page only */ }
        apply(next);
      });
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ready);
  } else {
    ready();
  }

  // Keep other open tabs in step.
  window.addEventListener('storage', function (e) {
    if (e.key === KEY && (e.newValue === 'light' || e.newValue === 'dark')) apply(e.newValue);
  });
})();
