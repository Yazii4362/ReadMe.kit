/* ═══════════════════════════════════════════════════════════════════
   ReadMe.kit — common.js
   Mobile navigation drawer · toast · copy helper
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  function initNav() {
    const toggle = document.getElementById('nav-mobile-toggle');
    const menu = document.getElementById('nav-menu');
    if (!toggle || !menu) return;

    let overlay = document.getElementById('nav-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.className = 'nav-overlay';
      overlay.id = 'nav-overlay';
      document.body.appendChild(overlay);
    }

    const setOpen = (open) => {
      toggle.classList.toggle('active', open);
      menu.classList.toggle('active', open);
      overlay.classList.toggle('active', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.documentElement.style.overflow = open ? 'hidden' : '';
    };
    toggle.addEventListener('click', () => setOpen(!menu.classList.contains('active')));
    overlay.addEventListener('click', () => setOpen(false));
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
    window.addEventListener('resize', () => { if (window.innerWidth > 860) setOpen(false); });
  }

  function rkToast(msg, duration) {
    let el = document.getElementById('rk-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'rk-toast';
      el.className = 'rk-toast';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), duration || 2000);
  }

  async function copyText(text, label) {
    const ok = () => rkToast('✓ ' + (label || 'Copied'));
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(text); ok(); return true; }
    } catch (e) { /* fall through */ }
    try {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.cssText = 'position:fixed;left:-999px;top:0;opacity:0';
      document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); ok(); return true;
    } catch (e) { rkToast('Copy failed'); return false; }
  }

  window.rkToast = rkToast;
  window.copyText = copyText;
  document.addEventListener('DOMContentLoaded', initNav);
})();
