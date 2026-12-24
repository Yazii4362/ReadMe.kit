/* ═══════════════════════════════════════════════════════════════════
   ReadMe.kit — landing.js
   Featured widget cards on the landing page come from templates.js
   (single source of truth) — never hand-written HTML cards.
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const FEATURED_FALLBACK = ['links-01', 'tech-04', 'mbti-enfp'];
  const tr = (k, vars) => (window.RKI18N ? window.RKI18N.t(k, vars) : k);
  const tplTitle = (t) => (window.RKI18N ? window.RKI18N.tplTitle(t) : (t.title || ''));
  const tplDesc = (t) => (window.RKI18N ? window.RKI18N.tplDesc(t) : (t.desc || ''));
  const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  function featured() {
    const all = window.TEMPLATES || [];
    const picked = all.filter(t => t.featured);
    for (const id of FEATURED_FALLBACK) {
      if (picked.length >= 6) break;
      const t = all.find(x => x.id === id);
      if (t && !picked.includes(t)) picked.push(t);
    }
    return picked.slice(0, 6);
  }

  function renderFeatured() {
    const grid = document.getElementById('featured-grid');
    if (!grid) return;
    grid.innerHTML = featured().map(tpl => `
      <a class="tpl-card" href="builder.html?template=${encodeURIComponent(tpl.id)}" data-id="${esc(tpl.id)}" data-type="${esc(tpl.type)}" title="${esc(tplTitle(tpl))}">
        <div class="tpl-thumb">
          <img src="assets/previews/${esc(tpl.id)}.svg" alt="${esc(tplTitle(tpl))} widget preview" loading="lazy" decoding="async" width="480" height="300">
          ${tpl.badge ? `<span class="tpl-badge ${tpl.badge === 'HOT' ? 'hot' : ''}">${esc(tpl.badge)}</span>` : ''}
        </div>
        <div class="tpl-body">
          <div class="tpl-meta"><span class="tpl-cat" data-cat="${esc(tpl.type)}">${esc(tr('cat.' + tpl.type))}</span></div>
          <div class="tpl-title">${esc(tplTitle(tpl))}</div>
          <div class="tpl-desc">${esc(tplDesc(tpl))}</div>
          <span class="tpl-use">${esc(tr('gallery.use'))}</span>
        </div>
      </a>`).join('');
    const n = document.getElementById('tpl-count');
    if (n) n.textContent = String((window.TEMPLATES || []).length);
  }

  document.addEventListener('DOMContentLoaded', renderFeatured);
  document.addEventListener('rmk:lang', renderFeatured);
})();
