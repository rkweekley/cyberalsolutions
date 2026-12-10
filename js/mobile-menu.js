// Mobile navigation toggle.
// Uses document-level delegation because the header is injected asynchronously by
// include-partials.js -- a direct querySelectorAll('#mobile-menu') at DOMContentLoaded
// can run before the header exists and bind nothing.
(function () {
  'use strict';

  // Guard against double-binding: the footer partial (which loads this file) could be
  // injected more than once, and two listeners would toggle twice and cancel out.
  if (window.__cyberalMobileMenu) return;
  window.__cyberalMobileMenu = true;

  var ATTR = 'data-mobile-menu-open';

  function isOpen() {
    return document.body.hasAttribute(ATTR);
  }

  function setOpen(open) {
    var btn = document.getElementById('mobile-menu');
    if (document.body.toggleAttribute) {
      document.body.toggleAttribute(ATTR, open);
    } else if (open) {
      document.body.setAttribute(ATTR, '');
    } else {
      document.body.removeAttribute(ATTR);
    }
    if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  document.addEventListener('click', function (event) {
    var target = event.target;
    if (!target || !target.closest) return;

    var btn = target.closest('#mobile-menu');
    if (btn) {
      setOpen(!isOpen());
      return;
    }

    // Tapping a link inside the panel should close it (matters for same-page anchors,
    // where no navigation occurs to reset the state).
    if (isOpen() && target.closest('#navigation a')) {
      setOpen(false);
    }
  }, true);

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      var btn = document.getElementById('mobile-menu');
      if (btn) btn.focus();
    }
  });
})();
