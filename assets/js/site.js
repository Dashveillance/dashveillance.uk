/* Dashveillance country sites. No dependencies beyond Bootstrap's bundle. */
(function () {
  'use strict';

  // Footer year
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  // Close the mobile menu after choosing an in-page link
  var nav = document.getElementById('nav');
  if (nav && window.bootstrap) {
    nav.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function () {
        var c = window.bootstrap.Collapse.getInstance(nav);
        if (c) c.hide();
      });
    });
  }

  // Copy buttons on code blocks (help guides). Shown only where copying works.
  if (navigator.clipboard && navigator.clipboard.writeText) {
    document.querySelectorAll('[data-copy]').forEach(function (btn) {
      var block = btn.closest('.term');
      var pre = block && block.querySelector('pre');
      if (!pre) return;
      btn.hidden = false;
      btn.addEventListener('click', function () {
        navigator.clipboard.writeText(pre.textContent).then(function () {
          btn.textContent = 'copied';
          setTimeout(function () { btn.textContent = 'copy'; }, 1600);
        }).catch(function () {
          // The browser refused: select the text so Ctrl+C / Cmd+C copies it.
          var range = document.createRange();
          range.selectNodeContents(pre);
          var sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
          btn.textContent = 'selected';
        });
      });
    });
  }

  // People who ask their device for less motion get the still frame instead of moving video.
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.panel video').forEach(function (v) { v.removeAttribute('autoplay'); v.pause(); });
  }

  // Help centre: the drivers / requesters switch. Drivers is the default; #requesters in the address opens the other.
  var help = document.querySelector('.help[data-aud]');
  if (help) {
    var showAud = function (aud) {
      help.setAttribute('data-aud', aud);
      help.querySelectorAll('[data-aud-btn]').forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-aud-btn') === aud ? 'true' : 'false');
      });
    };
    help.querySelectorAll('[data-aud-btn]').forEach(function (b) {
      b.addEventListener('click', function () {
        var aud = b.getAttribute('data-aud-btn');
        showAud(aud);
        if (history.replaceState) history.replaceState(null, '', aud === 'requesters' ? '#requesters' : location.pathname);
      });
    });
    if (location.hash === '#requesters') showAud('requesters');
  }
})();
