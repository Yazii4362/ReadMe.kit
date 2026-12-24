/* ═══════════════════════════════════════════════════════════════════
   ReadMe.kit — widget-engine.js  (Widget Studio)
   The live preview IS the /api/widget SVG, so what you see is exactly
   what lands in the README. All 121 templates, every block, editable.
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const RK = () => window.RKI18N || { t: (k) => k, tplTitle: (t) => (t && t.title) || '', tplDesc: (t) => (t && t.desc) || '' };
  const tr = (k) => RK().t(k);

  const API_BASE = '/api/widget';
  const apiOrigin = () => { try { return window.location.origin; } catch (e) { return ''; } };
  const STYLES = ['glass', 'dark', 'neu', 'border', 'gradient', 'minimal'];
  const GRADS = {
    sunset: ['#ff6b6b', '#ff8e53', '#ffe66d'],
    ocean: ['#2193b0', '#4ab8d4', '#6dd5ed'],
    forest: ['#134e5e', '#2d7a5a', '#71b280'],
    candy: ['#ed93b1', '#c490cc', '#9b8fe8'],
    midnight: ['#0f0c29', '#24243e', '#302b63'],
    aurora: ['#00c9ff', '#4de8b0', '#92fe9d'],
  };
  const ACCENTS = ['#A78BFA', '#D4F53C', '#4285F4', '#ED93B1', '#7EC8E3', '#34A853', '#FF8C00', '#F4F4F8'];
  const EMOJIS = ['🧑‍💻', '👩‍💻', '👨‍💻', '🚀', '🔥', '⚡', '⭐', '❤️', '✨', '🎨', '🎧', '🎯', '💼', '📚', '🌙', '🦉', '☕', '🐱', '🐛', '🌊', '🧠', '💡', '🎮', '📷', '🌐', '🔗', '🛠️', '🧪', '📈', '🏆', '🌈', '🍀'];

  /* styles used for instant swatch backgrounds before preview SVGs are loaded */
  const THEME_SWATCH = {
    'cotton-candy': 'linear-gradient(135deg,#fff0f7,#f4c0d1,#ead9ff)', 'lavender-sky': 'linear-gradient(135deg,#8f7ff0,#5aa9d8)',
    'cream-glass': 'linear-gradient(135deg,#fff8eb,#f5dfa0)', 'aqua-veil': 'linear-gradient(135deg,#0e3c4a,#082832)',
    'dark-candy': 'linear-gradient(135deg,#1c1038,#0d0714)', 'plum-night': 'linear-gradient(135deg,#33204c,#1b1030)',
    'dusk-purple': 'linear-gradient(135deg,#ff8c42,#c84b9e,#5c3f9f)', 'neu-candy': '#f5e6ee', 'neu-rose': '#fff0f5',
    'candy-burst': '#ffffff', 'glass-neon': '#0d0714', 'aurora': 'linear-gradient(135deg,#0aa7d6,#27c79d,#5fd27a)',
    'mono-border': '#ffffff', 'dev-card': 'linear-gradient(135deg,#171230,#08080f)', 'designer': 'linear-gradient(135deg,#ffb3c6,#fecfef,#c2e9fb)',
    'engineer': '#0a0f0f', 'tech-light': '#f8faff', 'tech-dark': 'linear-gradient(135deg,#12202e,#0f1923)', 'tech-soft': 'linear-gradient(135deg,#eef2ff,#f0fff4)',
    'stats-lite': '#ffffff', 'dark-lite': '#0e0e16', 'badge-minimal': '#ffffff', 'badge-glass': 'linear-gradient(135deg,#eef2ff,#e6e9ff)',
    'badge-soft': 'linear-gradient(135deg,#fff5f9,#f0eeff)', 'badge-pastel': 'linear-gradient(135deg,#ffd6e7,#d5ccff,#bde8f8)',
    'badge-dark-pro': '#1a1a2e', 'badge-stack-heavy': '#ffffff', 'badge-clean': '#ffffff', 'badge-cloud': 'linear-gradient(135deg,#e8f4fd,#f0e8ff)',
    'badge-frontend': 'linear-gradient(135deg,#f0f4ff,#fff5f9)', 'badge-backend': 'linear-gradient(135deg,#f0fff4,#f5f5f5)', 'creator': '#ffffff',
    'profile-minimal': '#ffffff', 'profile-dark-hero': 'linear-gradient(135deg,#1c1038,#0d0714)', 'profile-soft': 'linear-gradient(135deg,#fff5f9,#f0eeff)',
    'profile-character': 'linear-gradient(135deg,#fff0f9,#f0f0ff)', 'profile-obsidian': '#000000', 'profile-glass-grid': 'linear-gradient(135deg,#f4f8ff,#e8f0ff)',
    'profile-interactive': 'linear-gradient(135deg,#ffffff,#f6f1ff)', 'profile-portfolio': '#ffffff', 'profile-simple-dark': '#16161e',
    'mbti-status': 'linear-gradient(135deg,#f8f0ff,#eef4ff)', 'links-pill-row': 'linear-gradient(135deg,#f0f4ff,#fff0f7)',
    'links-glass-card': 'linear-gradient(135deg,#fff0f7,#f4c0d1)', 'links-dark-row': 'linear-gradient(135deg,#1a1a2e,#0d0d1a)',
    'links-icon-grid': 'linear-gradient(135deg,#f0eeff,#fff0f9)', 'links-minimal-list': '#ffffff', 'links-gradient-btns': 'linear-gradient(135deg,#fff,#f8f0ff)',
    'links-bordered': '#f8faff', 'links-social-pack': 'linear-gradient(135deg,#fff,#eef8ff)', 'links-contact-card': 'linear-gradient(135deg,#eaf3de,#e8f4fd)',
    'links-dev-hub': '#f9f9f9', 'banner-divider-hits': 'linear-gradient(135deg,#eef3ff,#e4ecff)', 'banner-typing': '#0d1117',
    'banner-github-trophy': 'linear-gradient(135deg,#fff9e6,#fff0b8)', 'premium-hit': 'linear-gradient(135deg,#f0f4ff,#e6eeff)',
    'coffee-meter': 'linear-gradient(135deg,#fdf9f6,#f3e6da)', 'banner-wave-pink': 'linear-gradient(135deg,#ff6b9d,#c44569)',
    'banner-wave-blue': 'linear-gradient(135deg,#4c8dff,#2f6bd8)', 'banner-slice-gradient': 'linear-gradient(135deg,#9b8fe8,#4285f4,#ed93b1)',
    'banner-egg': 'linear-gradient(135deg,#ed93b1,#9b8fe8)', 'banner-cylinder': 'linear-gradient(135deg,#00b4cc,#7ec8e3)', 'banner-shark': 'linear-gradient(135deg,#4a4a4a,#0a0a0a)',
    'sticker-white': '#ffffff', 'sticker-ivory': '#fffcf2', 'sticker-blush': '#fff5fa',
  };
  const swatchFor = (tpl) => THEME_SWATCH[tpl.theme] || `linear-gradient(135deg,${hexA(tpl.accentColor || '#a78bfa', 0.45)}, ${hexA(tpl.accentColor || '#a78bfa', 0.14)})`;

  const BLOCK_ICON = { avatar: '😀', name: '🔤', bio: '💬', stats: '📊', badge: '🏷️', streak: '🔥', links: '🔗', divider: '➖', banner: '🎨', typing: '⌨️', hits: '👁️', trophy: '🏆', snake: '🐍', coffee: '☕', sticker: '💬' };
  const BLOCK_CATS = {
    core: ['avatar', 'name', 'bio', 'stats'],
    badge: ['badge', 'streak'],
    links: ['links', 'divider'],
    extra: ['banner', 'typing', 'sticker', 'hits', 'trophy', 'snake', 'coffee'],
  };
  const BLOCK_LABEL_KEY = {
    avatar: 'b.blk.avatar', name: 'b.blk.name', bio: 'b.blk.bio', stats: 'b.blk.stats', badge: 'b.blk.badge',
    streak: 'b.blk.streak', links: 'b.blk.links', divider: 'b.blk.divider', banner: 'b.blk.banner',
    typing: 'b.blk.typing', hits: 'b.blk.hits', trophy: 'b.blk.trophy', snake: 'b.blk.snake', coffee: 'b.blk.coffee', sticker: 'b.blk.sticker',
  };
  const STICKER_SHAPES = ['oval', 'thought', 'heart', 'cloud', 'box', 'ribbon', 'barcode'];
  const STICKER_BGS = ['white', 'yellow', 'blue', 'pink', 'lightpink', 'black', 'mint', 'lilac'];
  const STICKER_FONTS = ['sans', 'serif', 'mono'];
  const BADGE_TYPES = ['tech', 'mbti', 'status', 'role', 'vibe'];
  const MBTI = { ENFP: '#00c9a7', ENFJ: '#00b4cc', INFP: '#3cb371', INFJ: '#2e8b57', ENTP: '#7b68ee', ENTJ: '#6a5acd', INTP: '#9370db', INTJ: '#483d8b', ESFP: '#ff8c00', ESTP: '#ff6347', ISFP: '#daa520', ISTP: '#cd853f', ESFJ: '#4285f4', ESTJ: '#1967d2', ISFJ: '#7ec8e3', ISTJ: '#5f9ea0' };
  const LINK_TYPES = ['github', 'blog', 'portfolio', 'email', 'linkedin', 'twitter', 'instagram', 'youtube', 'discord', 'notion', 'kakao', 'npm', 'twitch', 'website'];
  const LINK_LABEL = { github: 'GitHub', blog: 'Blog', portfolio: 'Portfolio', email: 'Email', linkedin: 'LinkedIn', twitter: 'X / Twitter', instagram: 'Instagram', youtube: 'YouTube', discord: 'Discord', notion: 'Notion', kakao: 'KakaoTalk', npm: 'npm', twitch: 'Twitch', website: 'Website' };
  const STATUS_PRESETS = [['🟢', 'Coding', '#34a853'], ['🎧', 'Deep Focus', '#7b68ee'], ['☕', 'Coffee Break', '#8b5a2b'], ['🌙', 'Night Shift', '#2d1f42'], ['🐛', 'Debugging', '#ea4335'], ['🚀', 'Shipping', '#ff8c00'], ['📝', 'Code Review', '#4285f4'], ['💤', 'AFK', '#64748b']];
  const ROLE_PRESETS = [['🌐', 'Frontend Dev', '#4285f4'], ['⚙️', 'Backend Dev', '#34a853'], ['💫', 'Full Stack Dev', '#7b68ee'], ['🎨', 'UX Designer', '#ed93b1'], ['🔧', 'DevOps Eng.', '#ff8c00'], ['🤖', 'ML Engineer', '#ea4335'], ['📱', 'Mobile Dev', '#00b4cc'], ['🛡️', 'Security Eng.', '#2d1f42']];
  const VIBE_PRESETS = [['🦉', 'Night Owl', '#1a1a2e'], ['🏡', 'Remote Worker', '#00c9a7'], ['❤️', 'Open Source', '#ff8c00'], ['☕', 'Coffee Addict', '#8b5a2b'], ['🌑', 'Dark Mode Only', '#000000'], ['⌨️', 'Keyboard Warrior', '#64748b'], ['🌿', 'Git Addict', '#f05032']];

  const DEFAULT_BLOCKS = () => ([
    { type: 'avatar', data: { emoji: '🚀' } },
    { type: 'name', data: { name: 'Your Name', role: 'Developer', handle: '@yourhandle' } },
    { type: 'stats', data: { items: [{ label: 'Stars', val: '2.8k' }, { label: 'Repos', val: '142' }, { label: 'Active', val: '98%' }] } },
    { type: 'badge', data: { type: 'tech', techs: ['React', 'TypeScript', 'Node.js'] } },
  ]);

  const WE = {
    templateId: null, theme: null, style: 'glass', accent: '#A78BFA', grad: 'candy',
    useTheme: true, credit: true, blocks: [], _uid: 1000,
    presetFilter: 'all', blockTab: 'core', mobileTab: 'templates', fmt: 'md',
  };

  /* ── tiny utils ─────────────────────────────────────── */
  function hexA(hex, a) {
    const h = String(hex || '').replace('#', '');
    if (!/^[0-9a-f]{6}$/i.test(h)) return `rgba(167,139,250,${a})`;
    return `rgba(${parseInt(h.slice(0, 2), 16)},${parseInt(h.slice(2, 4), 16)},${parseInt(h.slice(4, 6), 16)},${a})`;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  const uid = () => 'b' + (++WE._uid);
  const $ = (sel) => document.querySelector(sel);
  const qsa = (sel) => Array.prototype.slice.call(document.querySelectorAll(sel));

  /* ── template / state ───────────────────────────────── */
  function applyTemplate(id, opts) {
    const tpl = window.getById ? window.getById(id) : null;
    if (!tpl) return;
    WE.templateId = id;
    WE.theme = tpl.theme;
    WE.useTheme = true;
    WE.style = (tpl.style || 'glass');
    WE.accent = (tpl.accentColor || '#A78BFA').toUpperCase();
    WE.blocks = tpl.blocks.map(b => ({ id: uid(), type: b.type, data: JSON.parse(JSON.stringify(b.data)), collapsed: false }));
    WE.blockTab = hasStickerBlock(tpl) ? 'extra' : 'core';
    syncURL(id);
    renderPresetActive();
    renderStyleUI();
    renderBlockList();
    renderBlockTabs();
    if (!opts || !opts.keepCode) updatePreview();
  }

  function syncURL(id) {
    try {
      const url = new URL(window.location.href);
      if (id) url.searchParams.set('template', id); else url.searchParams.delete('template');
      window.history.replaceState({}, '', url.toString());
    } catch (e) { /* ignore */ }
  }

  /* ── preset grid ────────────────────────────────────── */
  function renderPresetFilters() {
    const box = $('#preset-filters');
    if (!box) return;
    const types = ['all'].concat(window.TEMPLATE_TYPES || []);
    box.innerHTML = types.map(t => `<button class="preset-filter ${WE.presetFilter === t ? 'on' : ''}" data-type="${t}">${esc(tr('cat.' + t))}</button>`).join('');
    box.onclick = (e) => {
      const b = e.target.closest('.preset-filter');
      if (!b) return;
      WE.presetFilter = b.getAttribute('data-type');
      renderPresetFilters();
      renderPresetGrid();
    };
  }

  function renderPresetGrid() {
    const grid = $('#preset-grid');
    if (!grid) return;
    const list = WE.presetFilter === 'all' ? window.TEMPLATES : window.TEMPLATES.filter(t => t.type === WE.presetFilter);
    grid.innerHTML = list.map(tpl => `
      <button class="preset-thumb ${WE.templateId === tpl.id ? 'on' : ''}" data-id="${tpl.id}" title="${esc(RK().tplTitle(tpl))}">
        <span class="preset-swatch" style="background:${swatchFor(tpl)}">
          <img src="assets/previews/${tpl.id}.svg" alt="" loading="lazy" decoding="async" onerror="this.remove()">
        </span>
        <span class="preset-thumb-name">${esc(RK().tplTitle(tpl))}</span>
        ${tpl.badge ? `<span class="preset-badge" style="${tpl.badge === 'HOT' ? 'background:#ff5c8a;color:#fff' : ''}">${tpl.badge}</span>` : ''}
      </button>`).join('');
    grid.onclick = (e) => {
      const b = e.target.closest('.preset-thumb');
      if (!b) return;
      const id = b.getAttribute('data-id');
      applyTemplate(id);
      if (window.innerWidth <= 980) {
        switchMobileTab('blocks');
        if (hasStickerBlock(window.getById ? window.getById(id) : null)) revealStickerField();
      }
    };
  }

  function hasStickerBlock(tpl) {
    return !!(tpl && (tpl.type === 'sticker' || (tpl.blocks || []).some(b => b.type === 'sticker')));
  }
  // Mobile: bring the sticker message textarea into view so a blank bubble can be typed into right away.
  function revealStickerField() {
    setTimeout(() => {
      const ta = document.querySelector('.block-item[data-type="sticker"] textarea');
      if (ta && ta.scrollIntoView) ta.scrollIntoView({ block: 'center' });
    }, 90);
  }

  function renderPresetActive() {
    qsa('.preset-thumb').forEach(p => p.classList.toggle('on', p.getAttribute('data-id') === WE.templateId));
    const label = $('#preview-tpl');
    if (label) {
      const tpl = window.getById ? window.getById(WE.templateId) : null;
      label.textContent = tpl ? RK().tplTitle(tpl) : '';
    }
  }

  /* ── style / accent UI ──────────────────────────────── */
  function renderStyleUI() {
    const grid = $('#style-grid');
    if (grid) {
      grid.innerHTML = STYLES.map(s => `<button class="style-btn ${(!WE.useTheme && WE.style === s) ? 'on' : ''}" data-style="${s}"><span>${styleEmoji(s)}</span>${esc(tr('b.style.' + s))}</button>`).join('');
      grid.onclick = (e) => {
        const b = e.target.closest('.style-btn');
        if (!b) return;
        WE.style = b.getAttribute('data-style');
        WE.useTheme = false;
        renderStyleUI();
        updatePreview();
      };
    }
    const gradRow = $('#grad-row');
    if (gradRow) {
      gradRow.innerHTML = Object.keys(GRADS).map(g => `<button class="grad-opt ${WE.grad === g ? 'on' : ''}" data-grad="${g}" title="${esc(tr('b.grad.' + g))}" style="background:linear-gradient(135deg,${GRADS[g].join(',')})"><span>${esc(tr('b.grad.' + g))}</span></button>`).join('');
      gradRow.classList.toggle('is-off', WE.useTheme || WE.style !== 'gradient');
      gradRow.onclick = (e) => {
        const b = e.target.closest('.grad-opt');
        if (!b) return;
        WE.grad = b.getAttribute('data-grad');
        WE.style = 'gradient';
        WE.useTheme = false;
        renderStyleUI();
        updatePreview();
      };
    }
    const row = $('#accent-row');
    if (row) {
      row.innerHTML = ACCENTS.map(c => `<button class="sw ${WE.accent.toUpperCase() === c ? 'on' : ''}" data-accent="${c}" style="background:${c}" title="${c}" aria-label="${c}"></button>`).join('') +
        `<label class="sw-custom" title="${esc(tr('b.accent'))}"><input type="color" id="accent-custom" value="${esc(WE.accent)}" aria-label="${esc(tr('b.accent'))}">🎨</label>`;
      row.onclick = (e) => {
        const b = e.target.closest('.sw');
        if (!b) return;
        WE.accent = b.getAttribute('data-accent').toUpperCase();
        renderStyleUI();
        updatePreview();
      };
      const custom = $('#accent-custom');
      if (custom) custom.addEventListener('input', () => { WE.accent = custom.value.toUpperCase(); qsa('.sw').forEach(s => s.classList.toggle('on', s.getAttribute('data-accent') === WE.accent)); updatePreview(); });
    }
    const credit = $('#credit-toggle');
    if (credit) credit.checked = WE.credit;
  }
  function styleEmoji(s) { return { glass: '🪟', dark: '🌑', neu: '🫧', border: '⬜', gradient: '🌈', minimal: '◻️' }[s] || '▪'; }

  /* ── block tabs + add grid ──────────────────────────── */
  function renderBlockTabs() {
    const tabs = $('#block-tabs');
    if (!tabs) return;
    tabs.innerHTML = Object.keys(BLOCK_CATS).map(c => `<button class="block-tab-btn ${WE.blockTab === c ? 'on' : ''}" data-cat="${c}">${esc(tr('b.block.' + c))}</button>`).join('');
    tabs.onclick = (e) => {
      const b = e.target.closest('.block-tab-btn');
      if (!b) return;
      WE.blockTab = b.getAttribute('data-cat');
      renderBlockTabs();
      renderBlockAddGrid();
    };
    renderBlockAddGrid();
  }
  function renderBlockAddGrid() {
    const grid = $('#block-add-grid');
    if (!grid) return;
    const list = BLOCK_CATS[WE.blockTab] || BLOCK_CATS.core;
    grid.innerHTML = list.map(type => `<button class="block-add-btn" data-add="${type}"><span>${BLOCK_ICON[type] || '▪'}</span>${esc(tr(BLOCK_LABEL_KEY[type] || type))}</button>`).join('');
    grid.onclick = (e) => {
      const b = e.target.closest('.block-add-btn');
      if (b) addBlock(b.getAttribute('data-add'));
    };
  }

  const DEFAULTS = {
    avatar: () => ({ emoji: '😀' }),
    name: () => ({ name: 'Your Name', role: 'Developer', handle: '@yourhandle' }),
    bio: () => ({ text: 'Building amazing things with code ✨' }),
    stats: () => ({ items: [{ label: 'Stars', val: '2.8k' }, { label: 'Repos', val: '142' }, { label: 'Active', val: '98%' }] }),
    badge: () => ({ type: 'tech', techs: ['React', 'TypeScript'], mbti: 'ENFP', statusEmoji: '🟢', statusMsg: 'Coding', statusColor: '#34a853', roleIcon: '🌐', roleMsg: 'Frontend Dev', roleColor: '#4285f4', vibeEmoji: '🦉', vibeMsg: 'Night Owl', vibeColor: '#1a1a2e' }),
    streak: () => ({ current: '42', longest: '87', total: '1,247' }),
    links: () => ({ items: [{ type: 'github', url: '' }, { type: 'blog', url: '' }] }),
    divider: () => ({}),
    banner: () => ({ bannerType: 'wave', text: 'Hi! Welcome!', color: 'ED93B1', height: '160' }),
    typing: () => ({ lines: "I'm a Developer;I love Open Source", color: '61DAFB', size: '22' }),
    hits: () => ({ username: '', repo: '', count: '1,247' }),
    trophy: () => ({ username: 'octocat' }),
    snake: () => ({ username: 'octocat', dark: false }),
    coffee: () => ({ cups: '2', maxCups: '4', drinkEmoji: '☕' }),
    sticker: () => ({ shape: 'oval', bg: 'white', font: 'sans', text: '' }),
  };

  function addBlock(type) {
    WE.blocks.push({ id: uid(), type, data: DEFAULTS[type] ? DEFAULTS[type]() : {}, collapsed: false });
    renderBlockList();
    updatePreview();
    if (window.innerWidth <= 980) {
      const el = document.querySelector('.block-item:last-child');
      if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }
  function removeBlock(id) { WE.blocks = WE.blocks.filter(b => b.id !== id); renderBlockList(); updatePreview(); }
  function moveBlock(id, dir) {
    const i = WE.blocks.findIndex(b => b.id === id);
    const j = i + dir;
    if (i < 0 || j < 0 || j >= WE.blocks.length) return;
    const tmp = WE.blocks[i]; WE.blocks[i] = WE.blocks[j]; WE.blocks[j] = tmp;
    renderBlockList(); updatePreview();
  }
  function toggleBlock(id) {
    const b = WE.blocks.find(x => x.id === id);
    if (b) b.collapsed = !b.collapsed;
    renderBlockList();
  }
  function setData(id, key, val) {
    const b = WE.blocks.find(x => x.id === id);
    if (!b) return;
    b.data[key] = val;
    updatePreview();
  }
  function setItem(id, i, key, val) {
    const b = WE.blocks.find(x => x.id === id);
    if (b && b.data.items && b.data.items[i]) { b.data.items[i][key] = val; updatePreview(); }
  }
  function addStatItem(id) {
    const b = WE.blocks.find(x => x.id === id);
    if (b) { b.data.items.push({ label: 'Label', val: '0' }); renderBlockList(); updatePreview(); }
  }
  function removeStatItem(id, i) {
    const b = WE.blocks.find(x => x.id === id);
    if (b) { b.data.items.splice(i, 1); renderBlockList(); updatePreview(); }
  }
  function addLinkItem(id) {
    const b = WE.blocks.find(x => x.id === id);
    if (b) { b.data.items.push({ type: 'github', url: '' }); renderBlockList(); updatePreview(); }
  }
  function removeLinkItem(id, i) {
    const b = WE.blocks.find(x => x.id === id);
    if (b) { b.data.items.splice(i, 1); renderBlockList(); updatePreview(); }
  }
  function addTech(e, id, input) {
    if (e.key !== 'Enter' && e.key !== ',') return;
    e.preventDefault();
    const val = input.value.trim().replace(/[,;:|]/g, ' ');
    if (!val) return;
    const b = WE.blocks.find(x => x.id === id);
    if (b) { if (!b.data.techs) b.data.techs = []; if (b.data.techs.length < 14) b.data.techs.push(val); input.value = ''; renderBlockList(); updatePreview(); }
  }
  function removeTech(id, i) {
    const b = WE.blocks.find(x => x.id === id);
    if (b && b.data.techs) { b.data.techs.splice(i, 1); renderBlockList(); updatePreview(); }
  }
  function applyPresetBadge(id, field, idx) {
    const b = WE.blocks.find(x => x.id === id);
    if (!b) return;
    if (field === 'status') { const p = STATUS_PRESETS[+idx]; if (p) { b.data.statusEmoji = p[0]; b.data.statusMsg = p[1]; b.data.statusColor = p[2]; } }
    if (field === 'role') { const p = ROLE_PRESETS[+idx]; if (p) { b.data.roleIcon = p[0]; b.data.roleMsg = p[1]; b.data.roleColor = p[2]; } }
    if (field === 'vibe') { const p = VIBE_PRESETS[+idx]; if (p) { b.data.vibeEmoji = p[0]; b.data.vibeMsg = p[1]; b.data.vibeColor = p[2]; } }
    renderBlockList(); updatePreview();
  }
  function setBadgeType(id, type) {
    const b = WE.blocks.find(x => x.id === id);
    if (!b) return;
    b.data.type = type;
    renderBlockList(); updatePreview();
  }
  function applyAccentFromBadge(id) {
    const b = WE.blocks.find(x => x.id === id);
    if (b && b.data.accentHex) { WE.accent = b.data.accentHex.toUpperCase(); renderStyleUI(); updatePreview(); }
  }

  /* ── block field forms ──────────────────────────────── */
  function field(labelKey, inner) { return `<div class="field-row"><label class="field-label">${esc(tr(labelKey))}</label>${inner}</div>`; }
  function input(id, key, val, ph, phKey) {
    return `<input class="field-input" value="${esc(val == null ? '' : val)}" placeholder="${esc(phKey ? tr(phKey) : (ph || ''))}" oninput="weSet('${id}','${key}',this.value)">`;
  }

  function fieldsHtml(b) {
    const d = b.data;
    switch (b.type) {
      case 'avatar': {
        const cur = d.emoji || '🧑‍💻';
        return `<div class="field-row"><label class="field-label">${esc(tr('b.f.emoji'))}</label>
          <div class="field-item-row"><input class="field-input" value="${esc(cur)}" placeholder="${esc(tr('b.f.avatarPh'))}" oninput="weSet('${b.id}','emoji',this.value)">
          <button class="btn-icon-sm" onclick="wePickEmoji('${b.id}')" title="${esc(tr('b.pickEmoji'))}">🎲</button></div>
          <div class="emoji-grid">${EMOJIS.map(e => `<button class="emoji-opt ${cur === e ? 'on' : ''}" onclick="weSetEmoji('${b.id}','${e}')">${e}</button>`).join('')}</div>
        </div>`;
      }
      case 'name':
        return field('b.f.name', input(b.id, 'name', d.name, 'Your Name')) +
          field('b.f.role', input(b.id, 'role', d.role, 'Developer / Designer')) +
          field('b.f.handle', input(b.id, 'handle', d.handle, '@yourhandle'));
      case 'bio':
        return `<div class="field-row"><label class="field-label">${esc(tr('b.f.bio'))}</label>
          <textarea class="field-input" rows="2" placeholder="${esc(tr('b.f.bio'))}" oninput="weSet('${b.id}','text',this.value)">${esc(d.text || '')}</textarea></div>`;
      case 'stats':
        return (d.items || []).map((it, i) => `<div class="field-item-row">
            <input class="field-input" value="${esc(it.label)}" placeholder="${esc(tr('b.f.label'))}" oninput="weSetItem('${b.id}',${i},'label',this.value)">
            <input class="field-input" value="${esc(it.val)}" placeholder="${esc(tr('b.f.value'))}" oninput="weSetItem('${b.id}',${i},'val',this.value)">
            <button class="btn-icon-sm" onclick="weRemoveStat('${b.id}',${i})" aria-label="remove">✕</button>
          </div>`).join('') +
          `<button class="btn-add-row" onclick="weAddStat('${b.id}')">${esc(tr('b.f.addItem'))}</button>`;
      case 'streak':
        return field('b.f.current', input(b.id, 'current', d.current, '42')) +
          field('b.f.longest', input(b.id, 'longest', d.longest, '87')) +
          field('b.f.total', input(b.id, 'total', d.total, '1,247'));
      case 'links':
        return (d.items || []).map((it, i) => `<div class="field-item-row">
            <select class="field-select" style="flex:0 0 122px" onchange="weSetItem('${b.id}',${i},'type',this.value)">
              ${LINK_TYPES.map(t => `<option value="${t}" ${it.type === t ? 'selected' : ''}>${LINK_LABEL[t]}</option>`).join('')}
            </select>
            <input class="field-input" value="${esc(it.url || '')}" placeholder="${esc(tr('b.f.url'))}" oninput="weSetItem('${b.id}',${i},'url',this.value)">
            <button class="btn-icon-sm" onclick="weRemoveLink('${b.id}',${i})" aria-label="remove">✕</button>
          </div>`).join('') +
          `<button class="btn-add-row" onclick="weAddLink('${b.id}')">${esc(tr('b.f.addLink'))}</button>`;
      case 'divider':
        return `<p class="hint">${esc(tr('b.blk.divider'))}</p>`;
      case 'banner': {
        const types = ['wave', 'slice', 'egg', 'cylinder', 'shark'];
        return field('b.f.bannerText', input(b.id, 'text', d.text, 'Hi! Welcome!')) +
          `<div class="field-row"><label class="field-label">${esc(tr('b.f.bannerType'))}</label>
            <select class="field-select" onchange="weSet('${b.id}','bannerType',this.value)">${types.map(t => `<option value="${t}" ${(d.bannerType || 'wave') === t ? 'selected' : ''}>${esc(tr('b.banner.' + t))}</option>`).join('')}</select></div>` +
          field('b.f.bannerColor', input(b.id, 'color', d.color, 'ED93B1')) +
          field('b.f.height', input(b.id, 'height', d.height, '160'));
      }
      case 'typing':
        return field('b.f.typingLines', input(b.id, 'lines', d.lines, "I'm a Developer;I love Open Source")) +
          field('b.f.fontColor', input(b.id, 'color', d.color, '61DAFB')) +
          field('b.f.fontSize', input(b.id, 'size', d.size, '22'));
      case 'hits':
        return field('b.f.username', input(b.id, 'username', d.username, 'octocat')) +
          field('b.f.repo', input(b.id, 'repo', d.repo, 'octocat')) +
          field('b.f.count', input(b.id, 'count', d.count, '1,247'));
      case 'trophy':
        return field('b.f.username', input(b.id, 'username', d.username, 'octocat'));
      case 'snake':
        return field('b.f.username', input(b.id, 'username', d.username, 'octocat')) +
          `<div class="field-row"><label class="field-label">${esc(tr('b.f.color'))}</label>
            <select class="field-select" onchange="weSet('${b.id}','dark',this.value==='dark')">
              <option value="light" ${!d.dark ? 'selected' : ''}>Light</option><option value="dark" ${d.dark ? 'selected' : ''}>Dark</option>
            </select></div>`;
      case 'coffee':
        return field('b.f.cups', input(b.id, 'cups', d.cups, '2')) +
          field('b.f.maxCups', input(b.id, 'maxCups', d.maxCups, '4')) +
          `<div class="field-row"><label class="field-label">${esc(tr('b.f.drink'))}</label>
            <select class="field-select" onchange="weSet('${b.id}','drinkEmoji',this.value)">
              ${[['☕', 'Coffee'], ['🍺', 'Beer'], ['🍷', 'Wine'], ['🍹', 'Cocktail']].map(([e, n]) => `<option value="${e}" ${(d.drinkEmoji || '☕') === e ? 'selected' : ''}>${e} ${n}</option>`).join('')}
            </select></div>`;
      case 'sticker':
        return `<div class="field-row"><label class="field-label">${esc(tr('b.f.stickerText'))}</label>
            <textarea class="field-input" rows="2" placeholder="${esc(tr('b.f.stickerPh'))}" oninput="weSet('${b.id}','text',this.value)">${esc(d.text || '')}</textarea></div>` +
          `<div class="field-row"><label class="field-label">${esc(tr('b.f.shape'))}</label>
            <select class="field-select" onchange="weSet('${b.id}','shape',this.value)">${STICKER_SHAPES.map(s => `<option value="${s}" ${(d.shape || 'oval') === s ? 'selected' : ''}>${esc(tr('b.shape.' + s))}</option>`).join('')}</select></div>` +
          `<div class="field-row"><label class="field-label">${esc(tr('b.f.bg'))}</label>
            <select class="field-select" onchange="weSet('${b.id}','bg',this.value)">${STICKER_BGS.map(s => `<option value="${s}" ${(d.bg || 'white') === s ? 'selected' : ''}>${esc(tr('b.sbg.' + s))}</option>`).join('')}</select></div>` +
          `<div class="field-row"><label class="field-label">${esc(tr('b.f.font'))}</label>
            <select class="field-select" onchange="weSet('${b.id}','font',this.value)">${STICKER_FONTS.map(s => `<option value="${s}" ${(d.font || 'sans') === s ? 'selected' : ''}>${esc(tr('b.font.' + s))}</option>`).join('')}</select></div>`;
      case 'badge': return badgeFields(b);
      default: return '';
    }
  }

  function badgeFields(b) {
    const d = b.data;
    const type = d.type || 'tech';
    let sub = '';
    if (type === 'tech') {
      sub = `<div class="tag-wrap">${(d.techs || []).map((t, i) => `<span class="tag">${esc(t)}<button onclick="weRemoveTech('${b.id}',${i})" aria-label="remove">×</button></span>`).join('')}</div>
        <input class="field-input" placeholder="${esc(tr('b.f.techAdd'))}" onkeydown="weAddTech(event,'${b.id}',this)">`;
    } else if (type === 'mbti') {
      sub = `<div class="field-row"><label class="field-label">${esc(tr('b.f.mbti'))}</label>
        <select class="field-select" onchange="weSet('${b.id}','mbti',this.value)">${Object.keys(MBTI).map(m => `<option value="${m}" ${(d.mbti || 'ENFP') === m ? 'selected' : ''}>${m}</option>`).join('')}</select></div>`;
    } else if (type === 'status') {
      sub = badgePresetRow(b.id, 'status', STATUS_PRESETS) +
        field('b.f.emoji', `<input class="field-input" value="${esc(d.statusEmoji || '🟢')}" oninput="weSet('${b.id}','statusEmoji',this.value)">`) +
        field('b.f.msg', input(b.id, 'statusMsg', d.statusMsg, 'Coding')) +
        field('b.f.color', `<input type="color" class="field-color" value="${esc(d.statusColor || '#34a853')}" oninput="weSet('${b.id}','statusColor',this.value)">`);
    } else if (type === 'role') {
      sub = badgePresetRow(b.id, 'role', ROLE_PRESETS) +
        field('b.f.emoji', `<input class="field-input" value="${esc(d.roleIcon || '🌐')}" oninput="weSet('${b.id}','roleIcon',this.value)">`) +
        field('b.f.msg', input(b.id, 'roleMsg', d.roleMsg, 'Frontend Dev')) +
        field('b.f.color', `<input type="color" class="field-color" value="${esc(d.roleColor || '#4285f4')}" oninput="weSet('${b.id}','roleColor',this.value)">`);
    } else if (type === 'vibe') {
      sub = badgePresetRow(b.id, 'vibe', VIBE_PRESETS) +
        field('b.f.emoji', `<input class="field-input" value="${esc(d.vibeEmoji || '🦉')}" oninput="weSet('${b.id}','vibeEmoji',this.value)">`) +
        field('b.f.msg', input(b.id, 'vibeMsg', d.vibeMsg, 'Night Owl')) +
        field('b.f.color', `<input type="color" class="field-color" value="${esc(d.vibeColor || '#1a1a2e')}" oninput="weSet('${b.id}','vibeColor',this.value)">`);
    }
    return `<div class="field-row"><label class="field-label">${esc(tr('b.f.badgeType'))}</label>
        <select class="field-select" onchange="weBadgeType('${b.id}',this.value)">${BADGE_TYPES.map(t => `<option value="${t}" ${type === t ? 'selected' : ''}>${esc(tr('b.btype.' + t))}</option>`).join('')}</select></div>${sub}`;
  }
  function badgePresetRow(id, field, list) {
    return `<div class="field-row"><label class="field-label">Presets</label><div class="tag-wrap">${list.map((p, i) => `<button type="button" class="btn-add-row" style="min-height:36px;padding:0 10px;border-style:solid;white-space:nowrap" onclick="wePresetBadge('${id}','${field}',${i})">${p[0]} ${esc(p[1])}</button>`).join('')}</div></div>`;
  }

  function renderBlockList() {
    const list = $('#block-list');
    if (!list) return;
    if (!WE.blocks.length) {
      list.innerHTML = `<div class="gal-empty" style="padding:22px 14px;font-size:13px">＋</div>`;
      return;
    }
    list.innerHTML = WE.blocks.map((b, i) => `
      <div class="block-item" data-id="${b.id}" data-type="${b.type}">
        <div class="block-item-head">
          <span class="block-item-icon">${BLOCK_ICON[b.type] || '▪'}</span>
          <span class="block-item-label">${esc(tr(BLOCK_LABEL_KEY[b.type] || b.type))}</span>
          <button class="block-move" onclick="weMove('${b.id}',-1)" ${i === 0 ? 'disabled' : ''} aria-label="up">↑</button>
          <button class="block-move" onclick="weMove('${b.id}',1)" ${i === WE.blocks.length - 1 ? 'disabled' : ''} aria-label="down">↓</button>
          <button class="block-toggle-btn" onclick="weToggle('${b.id}')" aria-label="toggle">${b.collapsed ? '▸' : '▾'}</button>
          <button class="block-remove" onclick="weRemove('${b.id}')" aria-label="remove">✕</button>
        </div>
        <div class="block-fields ${b.collapsed ? 'hidden' : ''}">${b.collapsed ? '' : fieldsHtml(b)}</div>
      </div>`).join('');
  }

  /* ── query build (state → /api/widget params) ────────── */
  const clean = (s, max) => String(s == null ? '' : s).replace(/[,;:|]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max || 120);

  function buildParams() {
    const p = new URLSearchParams();
    if (WE.useTheme && WE.theme) p.set('theme', WE.theme);
    else {
      p.set('style', WE.style);
      if (WE.style === 'gradient') p.set('grad', WE.grad);
    }
    p.set('accent', String(WE.accent).replace('#', '').toLowerCase());
    if (!WE.credit) p.set('credit', '0');

    const order = [];
    let hasBanner = false;
    for (const b of WE.blocks) {
      const d = b.data;
      switch (b.type) {
        case 'avatar': order.push('avatar'); p.set('emoji', (d.emoji || '🧑‍💻').slice(0, 16)); break;
        case 'name': order.push('name'); p.set('name', clean(d.name, 64)); if (d.role) p.set('role', clean(d.role, 80)); if (d.handle) p.set('handle', clean(d.handle, 40)); break;
        case 'bio': order.push('bio'); p.set('bio', clean(d.text, 240)); break;
        case 'stats': {
          order.push('stats');
          const items = (d.items || []).slice(0, 4).map(it => `${clean(it.label, 20) || 'Stat'}:${clean(it.val, 12) || '0'}`);
          if (items.length) p.set('stats', items.join(',')); else order.pop();
          break;
        }
        case 'streak': order.push('streak'); p.set('streak', `${clean(d.current, 10) || '0'}:${clean(d.longest, 10) || '0'}:${clean(d.total, 12) || '0'}`); break;
        case 'badge': {
          const t = d.type || 'tech';
          if (t === 'tech') {
            const techs = (d.techs || []).map(x => clean(x, 24)).filter(Boolean).slice(0, 14);
            if (techs.length) { order.push('badge'); p.append('b', 'tech:' + techs.join(';')); }
          } else if (t === 'mbti') {
            order.push('badge'); p.append('b', 'mbti:' + (d.mbti || 'ENFP'));
          } else if (t === 'status') {
            order.push('badge'); p.append('b', `status:${(d.statusEmoji || '🟢').slice(0, 6)};${clean(d.statusMsg, 32) || 'Coding'};${d.statusColor || '#34a853'}`);
          } else if (t === 'role') {
            order.push('badge'); p.append('b', `role:${(d.roleIcon || '🌐').slice(0, 6)};${clean(d.roleMsg, 32) || 'Developer'};${d.roleColor || '#4285f4'}`);
          } else if (t === 'vibe') {
            order.push('badge'); p.append('b', `vibe:${(d.vibeEmoji || '🦉').slice(0, 6)};${clean(d.vibeMsg, 32) || 'Night Owl'};${d.vibeColor || '#1a1a2e'}`);
          }
          break;
        }
        case 'links': {
          order.push('links');
          const items = (d.items || []).map(it => `${it.type}:${String(it.url || '').trim().replace(/\s/g, '%20').slice(0, 220)}`);
          if (items.length) p.set('links', items.join(',')); else order.pop();
          break;
        }
        case 'divider': order.push('divider'); p.set('d', '1'); break;
        case 'banner': {
          order.push('banner'); hasBanner = true;
          p.set('banner', `${d.bannerType || 'wave'};${(d.color || 'ED93B1').replace('#', '')};${clean(d.text, 60) || 'Welcome'};${parseInt(d.height, 10) || 160}`);
          break;
        }
        case 'typing': order.push('typing'); p.set('typing', `${String(d.lines || "I'm a Developer").replace(/;/g, '|').replace(/[|]{3,}/g, '|').slice(0, 220)};${(d.color || '61DAFB').replace('#', '')};${parseInt(d.size, 10) || 22}`); break;
        case 'hits': order.push('hits'); p.set('hits', `${clean(d.username, 40)};${clean(d.repo, 40)};${clean(d.count, 12) || '1,247'}`); break;
        case 'trophy': order.push('trophy'); p.set('trophy', clean(d.username, 39)); break;
        case 'snake': order.push('snake'); p.set('snake', `${clean(d.username, 39)};${d.dark ? 'dark' : 'light'}`); break;
        case 'coffee': order.push('coffee'); p.set('coffee', `${parseInt(d.cups, 10) || 0};${parseInt(d.maxCups, 10) || 4};${d.drinkEmoji || '☕'}`); break;
        case 'sticker': {
          order.push('sticker');
          const txt = String(d.text == null ? '' : d.text).replace(/\r/g, '').replace(/;/g, ' ').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim().slice(0, 140);
          p.set('sticker', `${d.shape || 'oval'};${d.bg || 'white'};${d.font || 'sans'};${txt}`);
          break;
        }
      }
    }
    p.set('order', order.join(','));
    return p;
  }

  function widgetURL(withBust) {
    const p = buildParams();
    if (withBust) p.set('_', String(Date.now()));
    return `${apiOrigin()}${API_BASE}?${p.toString()}`;
  }

  /* ── preview ────────────────────────────────────────── */
  let previewTimer = null;
  let previewSeq = 0;
  function updatePreview() {
    clearTimeout(previewTimer);
    previewTimer = setTimeout(loadPreview, 180);
    updateCode();
  }
  function loadPreview() {
    const img = $('#widget-preview');
    const loading = $('#preview-loading');
    if (!img) return;
    const seq = ++previewSeq;
    img.classList.add('loading');
    if (loading) loading.classList.add('show');
    const probe = new Image();
    probe.onload = () => {
      if (seq !== previewSeq) return;
      img.src = probe.src;
      img.classList.remove('loading');
      img.classList.remove('is-hidden');
      if (loading) { loading.classList.remove('show'); loading.textContent = tr('b.previewRendering'); }
    };
    probe.onerror = () => {
      if (seq !== previewSeq) return;
      img.classList.remove('loading');
      img.classList.add('is-hidden');
      if (loading) { loading.textContent = tr('b.previewError'); loading.classList.add('show'); }
    };
    probe.src = widgetURL(true);
  }

  /* ── code generation ────────────────────────────────── */
  function siteURL() {
    try { return window.location.origin + '/'; } catch (e) { return '/'; }
  }
  function buildCode(fmt) {
    const url = widgetURL(false);
    const nameBlock = WE.blocks.find(b => b.type === 'name');
    const tpl = window.getById ? window.getById(WE.templateId) : null;
    const title = (nameBlock && nameBlock.data.name) ? nameBlock.data.name : (tpl ? RK().tplTitle(tpl) : 'ReadMe.kit widget');
    const alt = `${title} — ReadMe.kit`;
    const site = siteURL();
    if (fmt === 'html') {
      return `<a href="${esc(site)}" target="_blank" rel="noopener">\n  <img src="${esc(url)}" alt="${esc(alt)}" width="480" />\n</a>`;
    }
    return `[![${alt.replace(/[\[\]]/g, '')}](${url})](${site})`;
  }
  function updateCode() {
    const pre = $('#code-pre');
    if (!pre) return;
    pre.textContent = buildCode(WE.fmt);
    const cta = $('#mcta-copy-label');
    if (cta) cta.textContent = tr(WE.fmt === 'html' ? 'b.copyHtml' : 'b.copyMd');
  }

  function copyCurrent() {
    const text = buildCode(WE.fmt);
    const done = () => {
      showToast('✓ ' + tr('b.toastCopied'));
      const b1 = $('#copy-inline'), b2 = $('#mcta-copy');
      if (b1) { b1.classList.add('copied'); b1.textContent = '✓ ' + tr('common.copied'); setTimeout(() => { b1.classList.remove('copied'); b1.textContent = tr('common.copy'); }, 1800); }
      if (b2) { b2.classList.add('copied'); setTimeout(() => b2.classList.remove('copied'), 1200); }
      const ad = $('#ad-b2');
      if (ad && !ad.classList.contains('show')) {
        ad.classList.add('show');
        try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) { /* ignore */ }
      }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else fallbackCopy(text, done);
  }
  function fallbackCopy(text, done) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;left:-999px;top:0;opacity:0';
      document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length);
      const ok = document.execCommand('copy');
      ta.remove();
      if (ok) done(); else showToast(tr('b.toastCopyFail'));
    } catch (e) { showToast(tr('b.toastCopyFail')); }
  }
  function showToast(msg) {
    if (window.rkToast) { window.rkToast(msg); return; }
    let el = document.getElementById('rk-toast');
    if (!el) { el = document.createElement('div'); el.id = 'rk-toast'; document.body.appendChild(el); }
    el.className = 'rk-toast show'; el.textContent = msg;
    clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('show'), 2000);
  }

  /* ── mobile tabs / code sheet / preview collapse ────── */
  function switchMobileTab(tab) {
    WE.mobileTab = tab;
    qsa('.mlt-tab').forEach(b => b.classList.toggle('on', b.getAttribute('data-tab') === tab));
    qsa('.bsec').forEach(s => s.classList.toggle('active', s.getAttribute('data-panel') === tab));
    const panel = $('#panel-left');
    if (panel) panel.scrollTop = 0;
    // The AdSense unit inside the Style panel must only be pushed once it has layout (width > 0),
    // otherwise AdSense throws "No slot size for availableWidth=0".
    if (tab === 'style') setTimeout(ensureBuilderAd, 60);
  }

  let _builderAdPushed = false;
  function ensureBuilderAd() {
    if (_builderAdPushed) return;
    const box = document.querySelector('.ad-slot-left');
    const ins = box && box.querySelector('.adsbygoogle');
    if (!box || !ins) return;
    const r = box.getBoundingClientRect();
    if (r.width < 50 || r.height < 20) return;
    _builderAdPushed = true;
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) { /* ignore */ }
  }
  function openCodeSheet(open) {
    document.body.classList.toggle('code-open', open);
  }
  function togglePreview() {
    const col = $('#preview-col');
    if (!col) return;
    const collapsed = col.classList.toggle('collapsed');
    const btn = $('#preview-toggle');
    if (btn) btn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
  }

  /* ── init ───────────────────────────────────────────── */
  function bind() {
    qsa('.mlt-tab').forEach(b => b.addEventListener('click', () => { switchMobileTab(b.getAttribute('data-tab')); if (b.getAttribute('data-tab') === 'style') renderStyleUI(); }));
    const q = new URLSearchParams(window.location.search);
    qsa('.ctab').forEach(b => b.addEventListener('click', () => {
      WE.fmt = b.getAttribute('data-fmt');
      qsa('.ctab').forEach(x => x.classList.toggle('on', x === b));
      updateCode();
    }));
    const ci = $('#copy-inline'); if (ci) ci.addEventListener('click', copyCurrent);
    const mc = $('#mcta-copy'); if (mc) mc.addEventListener('click', copyCurrent);
    const mk = $('#mcta-code'); if (mk) mk.addEventListener('click', () => openCodeSheet(!document.body.classList.contains('code-open')));
    const sc = $('#sheet-close'); if (sc) sc.addEventListener('click', () => openCodeSheet(false));
    const dim = $('#sheet-dim'); if (dim) dim.addEventListener('click', () => openCodeSheet(false));
    const pt = $('#preview-toggle'); if (pt) pt.addEventListener('click', togglePreview);
    const cred = $('#credit-toggle'); if (cred) cred.addEventListener('change', () => { WE.credit = cred.checked; updatePreview(); });
    const reset = $('#reset-btn'); if (reset) reset.addEventListener('click', () => { applyTemplate(WE.templateId || 'stats-05'); if (window.innerWidth <= 980) switchMobileTab('templates'); });
    if (window.innerWidth <= 980) switchMobileTab('templates'); else setTimeout(ensureBuilderAd, 80);
  }

  function init() {
    if (!window.TEMPLATES) { console.error('[ReadMe.kit] TEMPLATES not loaded'); return; }
    bind();
    renderPresetFilters();
    renderBlockTabs();
    renderStyleUI();
    const params = new URLSearchParams(window.location.search);
    const wanted = params.get('template') || params.get('preset');
    const start = (wanted && window.getById(wanted)) ? wanted : 'stats-05';
    applyTemplate(start);
    if (window.innerWidth <= 980 && hasStickerBlock(window.getById ? window.getById(start) : null)) {
      switchMobileTab('blocks');
      revealStickerField();
    }
    renderPresetGrid();
    loadPreview();
  }

  document.addEventListener('DOMContentLoaded', init);
  document.addEventListener('rmk:lang', () => {
    renderPresetFilters(); renderPresetGrid(); renderBlockTabs(); renderStyleUI(); renderBlockList(); updateCode(); renderPresetActive();
  });

  /* global hooks used by inline handlers */
  Object.assign(window, {
    weSet: setData, weSetItem: setItem, weAddStat: addStatItem, weRemoveStat: removeStatItem,
    weAddLink: addLinkItem, weRemoveLink: removeLinkItem, weAddTech: addTech, weRemoveTech: removeTech,
    wePresetBadge: applyPresetBadge, weBadgeType: setBadgeType, weMove: moveBlock, weRemove: removeBlock, weToggle: toggleBlock,
    weSetEmoji: (id, e) => { const b = WE.blocks.find(x => x.id === id); if (b) { b.data.emoji = e; renderBlockList(); updatePreview(); } },
    wePickEmoji: (id) => { const b = WE.blocks.find(x => x.id === id); if (b) { b.data.emoji = EMOJIS[Math.floor(Math.random() * EMOJIS.length)]; renderBlockList(); updatePreview(); } },
    weApplyTemplate: applyTemplate,
  });

  window.RKBuilder = { WE, applyTemplate, buildCode, widgetURL, updatePreview, loadPreview, copyCurrent };
})();
