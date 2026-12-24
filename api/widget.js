/* ═══════════════════════════════════════════════════════════════════
   ReadMe.kit — api/widget.js
   Vercel Serverless Function (Node runtime, stateless, zero deps)

   GET /api/widget?theme=dark-candy&accent=9B8FE8&emoji=🚀&name=Thea+Im
        &role=Product+Designer&handle=@thea&bio=...&stats=Stars:2.8k,Repos:42
        &b=tech:React;TypeScript;Node.js&links=github:https://github.com/x
        &streak=42:87:1247&order=avatar,name,bio,stats,badge,links&credit=1
   → Content-Type: image/svg+xml; charset=utf-8

   Design goals
   • One deterministic SVG for every template theme (89 themes).
   • Every user string is XML-escaped; colours are strictly validated.
   • Text width is measured per script (Latin / CJK / emoji) so Korean,
     Chinese and emoji pass through without clipping or overlap.
   • Fully self-contained: no external images, fonts or APIs inside the SVG
     (an <img>-embedded SVG cannot fetch them anyway).
   ═══════════════════════════════════════════════════════════════════ */
'use strict';

const W = 480;
const PAD = 28;
const CW = W - PAD * 2; // 424 content width
const RADIUS = 24;
const GAP = 14;

/* ───────────────────────────── helpers ───────────────────────────── */

function esc(s) {
  return String(s == null ? '' : s)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normHex(v, fallback) {
  let s = String(v == null ? '' : v).trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(s)) s = s.split('').map(c => c + c).join('');
  if (/^[0-9a-fA-F]{6}$/.test(s)) return '#' + s.toLowerCase();
  return fallback;
}

function hexRGB(hex) {
  const h = normHex(hex, '#4285f4').slice(1);
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

function rgba(hex, a) {
  const [r, g, b] = hexRGB(hex);
  return `rgba(${r},${g},${b},${a})`;
}

function mix(hexA, hexB, t) {
  const a = hexRGB(hexA), b = hexRGB(hexB);
  const m = a.map((v, i) => Math.round(v + (b[i] - v) * t));
  return '#' + m.map(v => v.toString(16).padStart(2, '0')).join('');
}

function luminance(hex) {
  const [r, g, b] = hexRGB(hex).map(v => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/* Accent adjusted so text keeps contrast on light / dark surfaces. */
function accentOn(dark, hex) {
  const base = normHex(hex, '#4285f4');
  const l = luminance(base);
  if (dark) {
    return l < 0.22 ? mix(base, '#ffffff', 0.55) : l < 0.35 ? mix(base, '#ffffff', 0.25) : base;
  }
  return l > 0.62 ? mix(base, '#000000', Math.min(0.55, (l - 0.62) * 1.8 + 0.18)) : base;
}

/* ── Text metrics: per-script width estimation (in em) ─────────────── */
function isCJK(cp) {
  return (cp >= 0x1100 && cp <= 0x115f) || (cp >= 0x2e80 && cp <= 0xa4cf) ||
    (cp >= 0xac00 && cp <= 0xd7a3) || (cp >= 0xf900 && cp <= 0xfaff) ||
    (cp >= 0xfe30 && cp <= 0xfe4f) || (cp >= 0xff00 && cp <= 0xff60) ||
    (cp >= 0xffe0 && cp <= 0xffe6) || (cp >= 0x20000 && cp <= 0x3fffd);
}
function isEmoji(cp) {
  return (cp >= 0x1f000 && cp <= 0x1faff) || (cp >= 0x2600 && cp <= 0x27bf) ||
    (cp >= 0x2300 && cp <= 0x23ff) || (cp >= 0x2b00 && cp <= 0x2bff) ||
    cp === 0x203c || cp === 0x2049 || cp === 0x2122 || cp === 0x2139;
}
function tw(str, size, bold) {
  let w = 0;
  for (const ch of String(str == null ? '' : str)) {
    const cp = ch.codePointAt(0);
    if (cp === 0x200d || cp === 0xfe0f || cp === 0xfe0e || cp === 0x20e3) continue;
    if (isEmoji(cp)) w += 1.16;
    else if (isCJK(cp)) w += 1.0;
    else if (ch === ' ') w += 0.30;
    else if ("ilI.,:;'|!".includes(ch)) w += 0.32;
    else if ('mwMW@'.includes(ch)) w += 0.88;
    else if (cp >= 48 && cp <= 57) w += 0.58;
    else if (cp >= 65 && cp <= 90) w += 0.68;
    else if (cp > 0x7f) w += 0.78; // other non-Latin scripts
    else w += 0.56;
  }
  return w * size * (bold ? 1.04 : 1);
}

function fitText(str, maxW, size, bold) {
  let s = String(str == null ? '' : str).replace(/\s+/g, ' ').trim();
  if (tw(s, size, bold) <= maxW) return s;
  const chars = [...s];
  while (chars.length && tw(chars.join('') + '…', size, bold) > maxW) chars.pop();
  return chars.join('').trimEnd() + '…';
}

function wrapText(str, maxW, size, bold, maxLines) {
  const words = String(str == null ? '' : str).replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
  const lines = [];
  let cur = '';
  const push = (line) => { if (line) lines.push(line); };
  for (const word of words) {
    const test = cur ? cur + ' ' + word : word;
    if (tw(test, size, bold) <= maxW) { cur = test; continue; }
    if (cur) push(cur);
    cur = '';
    if (tw(word, size, bold) <= maxW) { cur = word; continue; }
    // Very long token (URL / CJK run) → break by character
    let piece = '';
    for (const ch of [...word]) {
      if (tw(piece + ch, size, bold) > maxW && piece) { push(piece); piece = ''; }
      piece += ch;
    }
    cur = piece;
  }
  push(cur);
  if (maxLines && lines.length > maxLines) {
    lines.length = maxLines;
    lines[maxLines - 1] = fitText(lines[maxLines - 1] + '…', maxW, size, bold);
  }
  return lines.length ? lines : [''];
}

/* ───────────────────────── palette & themes ───────────────────────── */

const PAL = {
  light: { fg: '#0d0d16', sub: 'rgba(13,13,22,0.64)', muted: 'rgba(13,13,22,0.42)', panel: 'rgba(255,255,255,0.60)', panelB: 'rgba(13,13,22,0.09)', chip: 'rgba(13,13,22,0.05)', border: 'rgba(13,13,22,0.10)' },
  dark:  { fg: '#f4f1ff', sub: 'rgba(244,241,255,0.68)', muted: 'rgba(244,241,255,0.42)', panel: 'rgba(255,255,255,0.07)', panelB: 'rgba(255,255,255,0.13)', chip: 'rgba(255,255,255,0.09)', border: 'rgba(255,255,255,0.13)' },
  white: { fg: '#0d0d16', sub: 'rgba(13,13,22,0.62)', muted: 'rgba(13,13,22,0.40)', panel: 'rgba(13,13,22,0.04)', panelB: 'rgba(13,13,22,0.07)', chip: 'rgba(13,13,22,0.05)', border: 'rgba(13,13,22,0.08)' },
  black: { fg: '#ffffff', sub: 'rgba(255,255,255,0.68)', muted: 'rgba(255,255,255,0.42)', panel: 'rgba(255,255,255,0.06)', panelB: 'rgba(255,255,255,0.14)', chip: 'rgba(255,255,255,0.08)', border: 'rgba(255,255,255,0.16)' },
};

/* dark: palette kind · bg: color or [stops] · deco: topline|glow|grid|neu|null */
const THEMES = {
  /* ── stats / mix ── */
  'cotton-candy': { d: 0, p: 'light', bg: ['#fff0f7', '#f4c0d1', '#ead9ff'], deco: 'glow' },
  'lavender-sky': { d: 1, p: 'dark',  bg: ['#8f7ff0', '#5aa9d8'], deco: 'glow' },
  'cream-glass':  { d: 0, p: 'light', bg: ['#fff8eb', '#f5dfa0'], deco: 'glow' },
  'aqua-veil':    { d: 1, p: 'dark',  bg: ['#0e3c4a', '#082832'] },
  'dark-candy':   { d: 1, p: 'dark',  bg: ['#1c1038', '#0d0714'], deco: 'glow' },
  'plum-night':   { d: 1, p: 'dark',  bg: ['#33204c', '#1b1030'], deco: 'glow' },
  'dusk-purple':  { d: 1, p: 'dark',  bg: ['#ff8c42', '#c84b9e', '#5c3f9f'] },
  'neu-candy':    { d: 0, p: 'light', bg: '#f5e6ee', border: 'rgba(255,255,255,0.9)', deco: 'neu' },
  'neu-rose':     { d: 0, p: 'light', bg: '#fff0f5', border: 'rgba(255,255,255,0.9)', deco: 'neu' },
  'candy-burst':  { d: 0, p: 'light', bg: '#ffffff', border: 'accent', bw: 2.5 },
  'glass-neon':   { d: 1, p: 'dark',  bg: '#0d0714', border: 'accent55', deco: 'glow' },
  'aurora':       { d: 1, p: 'dark',  bg: ['#0aa7d6', '#27c79d', '#5fd27a'], deco: 'glow' },
  'mono-border':  { d: 0, p: 'white', bg: '#ffffff', border: '#0d0d16', bw: 2.5, radius: 14 },
  'dev-card':     { d: 1, p: 'dark',  bg: ['#171230', '#08080f'], deco: 'topline' },
  'designer':     { d: 0, p: 'light', bg: ['#ffb3c6', '#fecfef', '#c2e9fb'] },
  'engineer':     { d: 1, p: 'dark',  bg: '#0a0f0f', border: 'rgba(52,168,83,0.28)' },
  'tech-light':   { d: 0, p: 'light', bg: '#f8faff' },
  'tech-dark':    { d: 1, p: 'dark',  bg: ['#12202e', '#0f1923'], deco: 'glow' },
  'tech-soft':    { d: 0, p: 'light', bg: ['#eef2ff', '#f0fff4'] },
  'stats-lite':   { d: 0, p: 'white', bg: '#ffffff' },
  'dark-lite':    { d: 1, p: 'dark',  bg: '#0e0e16' },

  /* ── tech / badge ── */
  'badge-minimal':     { d: 0, p: 'white', bg: '#ffffff', bw: 0, border: 'none', deco: 'bottomline' },
  'badge-glass':       { d: 0, p: 'light', bg: ['#eef2ff', '#e6e9ff'], border: 'rgba(255,255,255,0.9)' },
  'badge-soft':        { d: 0, p: 'light', bg: ['#fff5f9', '#f0eeff'] },
  'badge-pastel':      { d: 0, p: 'light', bg: ['#ffd6e7', '#d5ccff', '#bde8f8'] },
  'badge-dark-pro':    { d: 1, p: 'dark',  bg: '#1a1a2e', border: 'accent35' },
  'badge-stack-heavy': { d: 0, p: 'white', bg: '#ffffff', border: '#0d0d16', bw: 2.5, radius: 14 },
  'badge-clean':       { d: 0, p: 'white', bg: '#ffffff' },
  'badge-cloud':       { d: 0, p: 'light', bg: ['#e8f4fd', '#f0e8ff'] },
  'badge-frontend':    { d: 0, p: 'light', bg: ['#f0f4ff', '#fff5f9'] },
  'badge-backend':     { d: 0, p: 'light', bg: ['#f0fff4', '#f5f5f5'] },
  'creator':           { d: 0, p: 'white', bg: '#ffffff', border: '#ff006e', bw: 2.5 },

  /* ── profile ── */
  'profile-minimal':     { d: 0, p: 'white', bg: '#ffffff' },
  'profile-dark-hero':   { d: 1, p: 'dark',  bg: ['#1c1038', '#0d0714'], deco: 'glow' },
  'profile-soft':        { d: 0, p: 'light', bg: ['#fff5f9', '#f0eeff'] },
  'profile-character':   { d: 0, p: 'light', bg: ['#fff0f9', '#f0f0ff'], border: 'accent', bw: 1.5, dash: '7 6' },
  'profile-obsidian':    { d: 1, p: 'black', bg: '#000000' },
  'profile-glass-grid':  { d: 0, p: 'light', bg: ['#f4f8ff', '#e8f0ff'], deco: 'grid' },
  'profile-interactive': { d: 0, p: 'white', bg: ['#ffffff', '#f6f1ff'], border: 'accent55' },
  'profile-portfolio':   { d: 0, p: 'white', bg: '#ffffff', deco: 'topline' },
  'profile-simple-dark': { d: 1, p: 'dark',  bg: '#16161e' },
  'mbti-status':         { d: 0, p: 'light', bg: ['#f8f0ff', '#eef4ff'] },

  /* ── links ── */
  'links-pill-row':      { d: 0, p: 'light', bg: ['#f0f4ff', '#fff0f7'] },
  'links-glass-card':    { d: 0, p: 'light', bg: ['#fff0f7', '#f4c0d1'] },
  'links-dark-row':      { d: 1, p: 'dark',  bg: ['#1a1a2e', '#0d0d1a'] },
  'links-icon-grid':     { d: 0, p: 'light', bg: ['#f0eeff', '#fff0f9'] },
  'links-minimal-list':  { d: 0, p: 'white', bg: '#ffffff' },
  'links-gradient-btns': { d: 0, p: 'light', bg: ['#ffffff', '#f8f0ff'] },
  'links-bordered':      { d: 0, p: 'light', bg: '#f8faff', border: 'accent55' },
  'links-social-pack':   { d: 0, p: 'light', bg: ['#ffffff', '#eef8ff'] },
  'links-contact-card':  { d: 0, p: 'light', bg: ['#eaf3de', '#e8f4fd'] },
  'links-dev-hub':       { d: 0, p: 'white', bg: '#f9f9f9' },

  /* ── creative / banner cards ── */
  'banner-divider-hits':  { d: 0, p: 'light', bg: ['#eef3ff', '#e4ecff'] },
  'banner-typing':        { d: 1, p: 'dark',  bg: '#0d1117' },
  'banner-github-trophy': { d: 0, p: 'light', bg: ['#fff9e6', '#fff0b8'] },
  'premium-hit':          { d: 0, p: 'light', bg: ['#f0f4ff', '#e6eeff'], border: 'rgba(255,255,255,0.9)' },
  'coffee-meter':         { d: 0, p: 'light', bg: ['#fdf9f6', '#f3e6da'] },

  /* ── Y2K speech-bubble stickers ── */
  'sticker-white':        { d: 0, p: 'white', bg: '#ffffff', border: 'rgba(17,17,17,0.10)', bw: 1 },
  'sticker-ivory':        { d: 0, p: 'white', bg: '#fffcf2', border: 'rgba(17,17,17,0.10)', bw: 1 },
  'sticker-blush':        { d: 0, p: 'white', bg: '#fff5fa', border: 'rgba(17,17,17,0.10)', bw: 1 },
};

/* ── Y2K sticker palette / shapes / font stacks ── */
const STICKER_BG = {
  white: '#ffffff', yellow: '#fff6bf', blue: '#c5d9ec', pink: '#ff85c0',
  lightpink: '#ffd6ec', black: '#111111', mint: '#c8f0e0', lilac: '#e1d6ff',
};
const STICKER_SHAPES = ['oval', 'thought', 'heart', 'cloud', 'box', 'ribbon', 'barcode'];
const STICKER_FONTS = {
  sans: "'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR','Noto Sans CJK KR',system-ui,-apple-system,'Segoe UI',sans-serif",
  serif: "'Nanum Myeongjo','AppleMyungjo','Batang','Noto Serif KR','Noto Serif CJK KR',Georgia,'Times New Roman',serif",
  mono: "'D2Coding','NanumGothicCoding','SFMono-Regular',Menlo,Consolas,'Liberation Mono','Courier New',monospace",
};

const BANNER_THEMES = {
  'banner-wave-pink':      ['#ff6b9d', '#c44569'],
  'banner-wave-blue':      ['#4c8dff', '#2f6bd8'],
  'banner-slice-gradient': ['#9b8fe8', '#4285f4', '#ed93b1'],
  'banner-egg':            ['#ed93b1', '#9b8fe8'],
  'banner-cylinder':       ['#00b4cc', '#7ec8e3'],
  'banner-shark':          ['#4a4a4a', '#0a0a0a'],
};

const GRADIENTS = {
  sunset:   ['#ff6b6b', '#ff8e53', '#ffe66d'],
  ocean:    ['#2193b0', '#4ab8d4', '#6dd5ed'],
  forest:   ['#134e5e', '#2d7a5a', '#71b280'],
  candy:    ['#ed93b1', '#c490cc', '#9b8fe8'],
  midnight: ['#0f0c29', '#24243e', '#302b63'],
  aurora:   ['#00c9ff', '#4de8b0', '#92fe9d'],
};

function identityTheme(theme, accent) {
  const isDark = /dark/.test(theme);
  if (isDark) {
    return { d: 1, p: 'dark', bg: ['#1b1636', mix(accent, '#08080f', 0.62)], border: rgba(accent, 0.35), deco: 'glow' };
  }
  return { d: 0, p: 'light', bg: [mix(accent, '#ffffff', 0.92), mix(accent, '#ffffff', 0.76)], border: rgba(accent, 0.25) };
}

/* Named style presets (builder "card style" buttons). */
const STYLE_THEMES = {
  glass:    { d: 0, p: 'light', bg: ['#eef1ff', '#e2e7ff'], border: 'rgba(255,255,255,0.9)', deco: 'glow' },
  dark:     { d: 1, p: 'dark',  bg: ['#1c1038', '#0d0714'], deco: 'glow' },
  neu:      { d: 0, p: 'light', bg: '#efeaf5', border: 'rgba(255,255,255,0.9)', deco: 'neu' },
  border:   { d: 0, p: 'white', bg: '#ffffff', border: 'accent', bw: 2.5 },
  gradient: { d: 1, p: 'dark',  bg: ['#ed93b1', '#c490cc', '#9b8fe8'] },
  minimal:  { d: 0, p: 'white', bg: '#ffffff', deco: 'accentbar' },
};

function resolveTheme(o) {
  const accent = o.accent;
  let def;
  if (o.theme && BANNER_THEMES[o.theme]) def = { d: 1, p: 'dark', bg: BANNER_THEMES[o.theme] };
  else if (o.theme && o.theme.indexOf('identity-') === 0) def = identityTheme(o.theme, accent);
  else if (o.theme && THEMES[o.theme]) def = THEMES[o.theme];
  else if (o.style && STYLE_THEMES[o.style]) def = STYLE_THEMES[o.style];
  else def = STYLE_THEMES.glass;

  if (def === STYLE_THEMES.gradient || (o.style === 'gradient' && !o.theme)) {
    def = Object.assign({}, def, { bg: GRADIENTS[o.grad] || GRADIENTS.candy });
  }
  const pal = PAL[def.p || (def.d ? 'dark' : 'light')] || PAL.light;
  let border = def.border;
  if (border === 'accent') border = rgba(accent, 0.9);
  else if (border === 'accent55') border = rgba(accent, 0.55);
  else if (border === 'accent35') border = rgba(accent, 0.35);
  else if (!border) border = pal.border;
  return {
    dark: !!def.d, pal, bg: def.bg, border, bw: def.bw == null ? 1 : def.bw,
    radius: def.radius == null ? RADIUS : def.radius, deco: def.deco || null, dash: def.dash || null,
  };
}

/* ───────────────────────────── params ───────────────────────────── */

const LINK_BRANDS = {
  github: '#6e7781', blog: '#20c997', email: '#ea4335', linkedin: '#0a66c2', twitter: '#5b7083',
  instagram: '#e1306c', youtube: '#ff0000', discord: '#5865f2', notion: '#8b8b8b', portfolio: '#4285f4',
  kakao: '#fee500', npm: '#cb3837', twitch: '#9146ff', website: '#4285f4',
};
const LINK_LABELS = {
  github: 'GitHub', blog: 'Blog', email: 'Email', linkedin: 'LinkedIn', twitter: 'X / Twitter',
  instagram: 'Instagram', youtube: 'YouTube', discord: 'Discord', notion: 'Notion', portfolio: 'Portfolio',
  kakao: 'KakaoTalk', npm: 'npm', twitch: 'Twitch', website: 'Website',
};
const MBTI_NICK = {
  ENFP: 'Campaigner', ENFJ: 'Protagonist', INFP: 'Mediator', INFJ: 'Advocate',
  ENTP: 'Debater', ENTJ: 'Commander', INTP: 'Logician', INTJ: 'Architect',
  ESFP: 'Entertainer', ESTP: 'Entrepreneur', ISFP: 'Adventurer', ISTP: 'Virtuoso',
  ESFJ: 'Consul', ESTJ: 'Executive', ISFJ: 'Defender', ISTJ: 'Logistician',
};
const MBTI_COLORS = {
  ENFP: '#00c9a7', ENFJ: '#00b4cc', INFP: '#3cb371', INFJ: '#2e8b57', ENTP: '#7b68ee', ENTJ: '#6a5acd',
  INTP: '#9370db', INTJ: '#483d8b', ESFP: '#ff8c00', ESTP: '#ff6347', ISFP: '#daa520', ISTP: '#cd853f',
  ESFJ: '#4285f4', ESTJ: '#1967d2', ISFJ: '#7ec8e3', ISTJ: '#5f9ea0',
};
const FLUENT_EMOJI = {
  person: '🧑‍💻', rocket: '🚀', fire: '🔥', flash: '⚡', star: '⭐', heart: '❤️', code: '👨‍💻',
  laptop: '💻', desktop: '🖥️', phone: '📱', lightbulb: '💡', 'target-arrow': '🎯', trophy: '🏆',
  gift: '🎁', emoji: '😄', sparkle: '✨', 'brain-circuit': '🧠', book: '📚', bookmark: '🔖',
  briefcase: '💼', calendar: '📅', camera: '📷', chat: '💬', cloud: '☁️', color: '🎨',
  compass: '🧭', database: '🗄️', document: '📄', folder: '📁', games: '🎮', globe: '🌐', home: '🏠',
  image: '🖼️', link: '🔗', location: '📍', mail: '📬', megaphone: '📣', music: '🎵', 'paint-brush': '🖌️',
  puzzle: '🧩', shield: '🛡️', settings: '⚙️', video: '🎬', wand: '🪄', 'weather-sunny': '☀️',
  'drink-coffee': '☕', 'drink-beer': '🍺', 'drink-wine': '🍷', 'drink-margarita': '🍹',
};
const DRINK_EMOJI = { 'drink-coffee': '☕', 'drink-beer': '🍺', 'drink-wine': '🍷', 'drink-margarita': '🍹' };

function resolveEmoji(v, fallback) {
  const s = String(v || '').trim();
  if (!s) return fallback || '🧑‍💻';
  if (s.indexOf('fluent:') === 0) return FLUENT_EMOJI[s.slice(7)] || fallback || '✨';
  return s;
}

function clip(s, max) {
  const str = String(s == null ? '' : s);
  return str.length > max ? str.slice(0, max) : str;
}

/* Split "a:1,b:2" honoring a key whitelist so values may contain commas. */
function splitPairs(raw, keyPattern) {
  const out = [];
  const re = new RegExp(',(?=(?:' + keyPattern + '):)', 'g');
  for (const part of String(raw).split(re)) {
    const i = part.indexOf(':');
    if (i <= 0) continue;
    out.push([part.slice(0, i), part.slice(i + 1)]);
  }
  return out;
}

function parseInput(searchParams) {
  const g = (k) => { const v = searchParams.get(k); return v == null ? '' : v; };
  const theme = clip(g('theme'), 48);
  const style = clip(g('style'), 16);
  const accent = normHex(g('accent'), '#4285f4');
  const grad = clip(g('grad'), 16) || 'candy';
  const credit = g('credit') !== '0';

  const data = {};

  const emoji = g('emoji');
  if (emoji) data.avatar = { emoji: resolveEmoji(clip(emoji, 24)) };

  const name = clip(g('name'), 64), role = clip(g('role'), 80), handle = clip(g('handle'), 40);
  if (name || role || handle) data.name = { name, role, handle };

  const bio = clip(g('bio'), 260);
  if (bio) data.bio = { text: bio };

  if (g('stats')) {
    const items = [];
    for (const [label, val] of splitPairs(clip(g('stats'), 300), '[^,:]{1,24}')) {
      if (items.length >= 4) break;
      items.push({ label: clip(label.trim(), 20), val: clip(val.trim(), 14) });
    }
    if (items.length) data.stats = { items };
  }

  if (g('streak')) {
    const [cur, long, total] = g('streak').split(':').map(s => clip(s.trim(), 12));
    data.streak = { cur: cur || '0', long: long || '0', total: total || '0' };
  }

  const badges = [];
  for (const raw of searchParams.getAll('b').slice(0, 8)) {
    const i = raw.indexOf(':');
    if (i <= 0) continue;
    const kind = raw.slice(0, i).trim().toLowerCase();
    const body = raw.slice(i + 1);
    const f = body.split(';').map(s => clip(s.trim(), 48));
    if (kind === 'tech') {
      const techs = f.filter(Boolean).slice(0, 14);
      if (techs.length) badges.push({ kind: 'tech', techs });
    } else if (kind === 'mbti' && MBTI_COLORS[f[0]] ) {
      badges.push({ kind: 'mbti', mbti: f[0] });
    } else if (kind === 'status' || kind === 'role' || kind === 'vibe') {
      badges.push({ kind, emoji: resolveEmoji(f[0], kind === 'status' ? '🟢' : kind === 'role' ? '🌐' : '🦉'),
        label: f[1] || (kind === 'status' ? 'Coding' : kind === 'role' ? 'Developer' : 'Night Owl'),
        color: normHex(f[2], kind === 'status' ? '#34a853' : kind === 'role' ? '#4285f4' : '#1a1a2e') });
    }
  }
  if (!badges.length && g('badges')) {
    const techs = clip(g('badges'), 240).split(',').map(s => s.trim()).filter(Boolean).slice(0, 14);
    if (techs.length) badges.push({ kind: 'tech', techs });
  }
  if (badges.length) data.badge = badges;

  if (g('links')) {
    const items = [];
    const keys = Object.keys(LINK_BRANDS).join('|');
    for (const [type, url] of splitPairs(clip(g('links'), 900), keys)) {
      if (items.length >= 9) break;
      const t = type.trim().toLowerCase();
      items.push({ type: LINK_BRANDS[t] ? t : 'website', url: clip(url.trim(), 220) });
    }
    if (items.length) data.links = { items };
  }

  if (g('coffee')) {
    const [cups, max, drink] = g('coffee').split(';');
    data.coffee = { cups: Math.max(0, Math.min(10, parseInt(cups, 10) || 0)),
      max: Math.max(1, Math.min(10, parseInt(max, 10) || 4)),
      drink: DRINK_EMOJI[drink] || (drink ? resolveEmoji(drink, '☕') : '☕') };
  }

  if (g('hits')) {
    const [user, repo, count] = g('hits').split(';').map(s => clip(s.trim(), 40));
    data.hits = { user: user || '', repo: repo || '', count: (count || '1,247').replace(/[^\d,.kKmM]/g, '') || '1,247' };
  }
  if (g('trophy')) data.trophy = { user: clip(g('trophy').trim(), 39) };
  if (g('snake')) {
    const [user, mode] = g('snake').split(';');
    data.snake = { user: clip((user || '').trim(), 39), dark: mode === 'dark' };
  }
  if (g('banner')) {
    const parts = clip(g('banner'), 200).split(';');
    const type = ['wave', 'slice', 'egg', 'cylinder', 'shark'].includes(parts[0]) ? parts[0] : 'wave';
    data.banner = { type, color: normHex(parts[1], '#ed93b1'), text: clip(parts.slice(2, -1).join(';') || 'Welcome', 60),
      height: Math.max(90, Math.min(240, parseInt(parts[parts.length - 1], 10) || 160)) };
  }
  if (g('typing')) {
    const parts = clip(g('typing'), 240).split(';');
    const lines = (parts[0] || 'Hello World').split('|').map(s => clip(s.trim(), 60)).filter(Boolean).slice(0, 4);
    data.typing = { lines: lines.length ? lines : ['Hello World'], color: normHex(parts[1], '#4285f4'),
      size: Math.max(14, Math.min(40, parseInt(parts[2], 10) || 22)) };
  }
  if (g('sticker')) {
    // sticker=<shape>;<bg-name-or-hex>;<font>;<text, may contain newlines>
    const parts = clip(g('sticker'), 260).split(';');
    const shape = STICKER_SHAPES.indexOf(parts[0]) >= 0 ? parts[0] : 'oval';
    const bgRaw = String(parts[1] || 'white').trim().toLowerCase();
    const hex = /^#?[0-9a-f]{3}([0-9a-f]{3})?$/.test(bgRaw) ? normHex(bgRaw, '#ffffff') : '';
    const bg = STICKER_BG[bgRaw] ? bgRaw : (hex || 'white');
    const font = ['sans', 'serif', 'mono'].indexOf(parts[2]) >= 0 ? parts[2] : 'sans';
    const text = parts.slice(3).join(';').replace(/\r/g, '').split('\n').map(s => s.slice(0, 48)).slice(0, 3).join('\n').trim();
    data.sticker = { shape, bg, font, text };
  }

  let order = null;
  if (g('order')) order = g('order').split(',').map(s => s.trim()).filter(Boolean).slice(0, 16);
  const digits = g('d'); // divider marker
  if (digits === '1' || order && order.includes('divider')) data.divider = {};

  return { theme, style, accent, grad, credit, data, order, host: '' };
}

/* ───────────────────────────── svg parts ───────────────────────────── */

/* Sticker text wrapping: breaks at spaces / explicit newlines first (Korean word units,
   kaomoji stay whole), and only breaks a word by character when it is wider than the bubble. */
function stickerWrap(str, maxW, size, bold) {
  const lines = [];
  const paras = String(str == null ? '' : str).split(/\n/);
  for (const para of paras) {
    const text = para.replace(/\s+/g, ' ').trim();
    if (!text) { lines.push(''); continue; }
    let cur = '';
    for (const word of text.split(' ')) {
      const cand = cur ? cur + ' ' + word : word;
      if (tw(cand, size, bold) <= maxW) { cur = cand; continue; }
      if (cur) { lines.push(cur); cur = ''; }
      if (tw(word, size, bold) <= maxW) { cur = word; continue; }
      let piece = '';
      for (const ch of [...word]) {
        if (tw(piece + ch, size, bold) > maxW && piece) { lines.push(piece); piece = ''; }
        piece += ch;
      }
      cur = piece;
    }
    if (cur || !lines.length) lines.push(cur);
  }
  return lines.length ? lines : [''];
}

function stickerText(str, maxW, maxLines) {
  const sizes = [30, 27, 24, 22, 20, 18, 16];
  // With explicit line breaks, first try to keep every paragraph on its own line.
  const paras = String(str == null ? '' : str).split('\n').filter(s => s.trim()).length;
  const passes = paras > 1 ? [Math.min(paras, maxLines), maxLines] : [maxLines];
  for (const limit of passes) {
    for (const size of sizes) {
      const lines = stickerWrap(str, maxW, size, true);
      const widest = lines.reduce((m, l) => Math.max(m, tw(l, size, true)), 0);
      if (lines.length <= limit && widest <= maxW) return { lines, size, widest, lh: Math.round(size * 1.3) };
    }
  }
  const lines = stickerWrap(str, maxW, 16, true).slice(0, maxLines);
  const widest = lines.reduce((m, l) => Math.max(m, tw(l, 16, true)), 0);
  return { lines, size: 16, widest, lh: 21 };
}

function stickerTextSvg(txt, cx, cy, font, fill, weight) {
  if (!txt.lines.some(Boolean)) return '';
  const n = txt.lines.length;
  const start = cy - ((n - 1) * txt.lh) / 2 + txt.size * 0.35;
  return txt.lines.map((ln, i) => ln
    ? `<text x="${cx.toFixed(1)}" y="${(start + i * txt.lh).toFixed(1)}" text-anchor="middle" font-family="${STICKER_FONTS[font] || STICKER_FONTS.sans}" font-size="${txt.size}" font-weight="${weight}" fill="${fill}" letter-spacing="-0.01em">${esc(ln)}</text>`
    : '').filter(Boolean).join('\n');
}

function fontAttr() {
  return "font-family=\"'Inter','Segoe UI',system-ui,-apple-system,'Helvetica Neue',Arial,'Liberation Sans','Apple SD Gothic Neo','Noto Sans KR','Noto Sans SC','PingFang SC','Microsoft YaHei','Noto Sans CJK KR','Malgun Gothic',sans-serif\"";
}
function emojiFontAttr() {
  return "font-family=\"'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji','Noto Color Emoji SVGinOT','Segoe UI Symbol',sans-serif\"";
}

function defs(o, t) {
  const bg = t.bg;
  const parts = [];
  if (Array.isArray(bg)) {
    const stops = bg.map((c, i) => `<stop offset="${Math.round((i / (bg.length - 1)) * 100)}%" stop-color="${c}"/>`).join('');
    parts.push(`<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">${stops}</linearGradient>`);
  }
  if (t.deco === 'glow') {
    parts.push(`<radialGradient id="glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0%" stop-color="${o.accent}" stop-opacity="0.42"/><stop offset="100%" stop-color="${o.accent}" stop-opacity="0"/></radialGradient>`);
  }
  if (t.deco === 'grid') {
    parts.push(`<pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="${o.accent}" stroke-opacity="0.16" stroke-width="1"/></pattern>`);
  }
  if (t.deco === 'neu') {
    parts.push(`<linearGradient id="neu" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff" stop-opacity="0.85"/><stop offset="55%" stop-color="#ffffff" stop-opacity="0"/></linearGradient>`);
  }
  return parts.join('');
}

function frame(H, o, t) {
  const bgFill = Array.isArray(t.bg) ? 'url(#bg)' : t.bg;
  let s = `<rect width="${W}" height="${H}" rx="${t.radius}" fill="${bgFill}"/>`;
  if (t.deco === 'glow') s += `<circle cx="${W - 40}" cy="0" r="230" fill="url(#glow)"/>`;
  if (t.deco === 'grid') s += `<rect width="${W}" height="${H}" fill="url(#grid)"/>`;
  if (t.deco === 'neu') s += `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="${t.radius - 1}" fill="url(#neu)"/>`;
  if (t.deco === 'topline' || t.deco === 'accentbar') s += `<rect x="0" y="0" width="${W}" height="4" fill="${o.accent}"/>`;
  if (t.deco === 'bottomline') s += `<rect x="0" y="${H - 4}" width="${W}" height="4" fill="${o.accT}"/>`;
  return s;
}

/* ── block renderers: each returns {svg, h} drawn at y ── */

function circleAvatar(emoji, cx, cy, r) {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="rgba(128,128,150,0.14)"/>
<text x="${cx}" y="${(cy + r * 0.34).toFixed(1)}" text-anchor="middle" font-size="${Math.round(r * 0.94)}" ${emojiFontAttr()}>${esc(emoji)}</text>`;
}

function drawHeader(avatar, name, y, t, o) {
  const cx = PAD + 32, r = 32;
  const tx = PAD + 76;
  const maxW = W - PAD - tx;
  // stack: name 23px / role 13.5px / handle 11.5px, vertically centred on the 64px avatar
  const rows = [];
  if (name.name) rows.push({ txt: name.name, size: 23, bold: true, lh: 27, fill: t.pal.fg, weight: 800 });
  if (name.role) rows.push({ txt: name.role, size: 13.5, bold: false, lh: 19, fill: t.pal.sub, weight: 400 });
  if (name.handle) rows.push({ txt: name.handle, size: 11.5, bold: false, lh: 17, fill: t.pal.muted, weight: 500 });
  const total = rows.reduce((a, b) => a + b.lh, 0);
  let ly = y + 32 - total / 2;
  let svg = circleAvatar(avatar.emoji, cx, y + 32, r);
  for (const row of rows) {
    // baseline sits ~0.82 of the line box below its top
    const baseline = ly + row.lh - (row.lh - row.size) * 0.55 - 1;
    svg += `\n<text x="${tx}" y="${baseline.toFixed(1)}" ${fontAttr()} font-size="${row.size}" font-weight="${row.weight}" fill="${row.fill}"${row.weight === 800 ? ' letter-spacing="-0.02em"' : ''}>${esc(fitText(row.txt, maxW, row.size, row.bold))}</text>`;
    ly += row.lh;
  }
  return { svg, h: 64 };
}

function drawName(name, y, t, o) {
  const maxW = CW;
  const rows = [];
  if (name.name) rows.push({ f: 24, c: t.pal.fg, w: 800, t: fitText(name.name, maxW, 24, true), s: 24 });
  if (name.role) rows.push({ f: 13.5, c: t.pal.sub, w: 400, t: fitText(name.role, maxW, 13.5, false), s: 13.5 });
  if (name.handle) rows.push({ f: 11.5, c: t.pal.muted, w: 500, t: fitText(name.handle, maxW, 11.5, false), s: 11.5 });
  let ly = y + 6;
  let svg = '';
  for (const r of rows) {
    ly += r.f;
    svg += `<text x="${PAD}" y="${ly.toFixed(1)}" ${fontAttr()} font-size="${r.s}" font-weight="${r.w}" fill="${r.c}" ${r.w === 800 ? 'letter-spacing="-0.02em"' : ''}>${esc(r.t)}</text>`;
    ly += 4;
  }
  return { svg, h: Math.max(0, ly - y - 4) };
}

function drawAvatar(emoji, y) {
  return { svg: circleAvatar(emoji, PAD + 32, y + 32, 32), h: 64 };
}

function drawBio(bio, y, t) {
  const lines = wrapText(bio.text, CW, 13.5, false, 2);
  const svg = lines.map((l, i) =>
    `<text x="${PAD}" y="${(y + 15 + i * 20).toFixed(1)}" ${fontAttr()} font-size="13.5" fill="${t.pal.sub}">${esc(l)}</text>`).join('');
  return { svg, h: lines.length * 20 };
}

function drawStats(stats, y, t, o) {
  const items = stats.items.slice(0, 4);
  const n = items.length;
  const gap = 10;
  const cw = (CW - gap * (n - 1)) / n;
  const h = 68;
  const svg = items.map((s, i) => {
    const x = PAD + i * (cw + gap);
    return `<rect x="${x.toFixed(1)}" y="${y}" width="${cw.toFixed(1)}" height="${h}" rx="14" fill="${t.pal.panel}" stroke="${t.pal.panelB}" stroke-width="1"/>
<text x="${(x + cw / 2).toFixed(1)}" y="${y + 32}" text-anchor="middle" ${fontAttr()} font-size="21" font-weight="800" fill="${o.accT}" letter-spacing="-0.02em">${esc(fitText(s.val, cw - 14, 21, true))}</text>
<text x="${(x + cw / 2).toFixed(1)}" y="${y + 51}" text-anchor="middle" ${fontAttr()} font-size="9.5" font-weight="700" fill="${t.pal.muted}" letter-spacing="0.8">${esc(fitText(s.label.toUpperCase(), cw - 12, 9.5, true))}</text>`;
  }).join('');
  return { svg, h };
}

function drawStreak(st, y, t, o) {
  const bw = (CW - 10) / 2;
  return {
    h: 122,
    svg: `<text x="${W / 2}" y="${y + 42}" text-anchor="middle" ${fontAttr()} font-size="46" font-weight="800" fill="${o.accT}" letter-spacing="-0.03em">${esc(fitText(st.cur, 200, 46, true))}</text>
<text x="${W / 2}" y="${y + 62}" text-anchor="middle" ${fontAttr()} font-size="10.5" font-weight="700" fill="${t.pal.muted}" letter-spacing="1.4">DAY STREAK 🔥</text>
<rect x="${PAD}" y="${y + 74}" width="${bw}" height="48" rx="12" fill="${t.pal.panel}" stroke="${t.pal.panelB}" stroke-width="1"/>
<text x="${PAD + bw / 2}" y="${y + 95}" text-anchor="middle" ${fontAttr()} font-size="17" font-weight="800" fill="${t.pal.fg}">${esc(fitText(st.long, bw - 16, 17, true))}</text>
<text x="${PAD + bw / 2}" y="${y + 112}" text-anchor="middle" ${fontAttr()} font-size="9" font-weight="700" fill="${t.pal.muted}" letter-spacing="1">LONGEST</text>
<rect x="${PAD + bw + 10}" y="${y + 74}" width="${bw}" height="48" rx="12" fill="${t.pal.panel}" stroke="${t.pal.panelB}" stroke-width="1"/>
<text x="${PAD + bw + 10 + bw / 2}" y="${y + 95}" text-anchor="middle" ${fontAttr()} font-size="17" font-weight="800" fill="${t.pal.fg}">${esc(fitText(st.total, bw - 16, 17, true))}</text>
<text x="${PAD + bw + 10 + bw / 2}" y="${y + 112}" text-anchor="middle" ${fontAttr()} font-size="9" font-weight="700" fill="${t.pal.muted}" letter-spacing="1">TOTAL</text>`,
  };
}

/* Flow layout for chips (badges, links). */
function chipFlow(items, y, t, o) {
  const gapX = 8, gapY = 8;
  const rows = [];
  let row = [], x = 0;
  for (const it of items) {
    if (x + it.w > CW && row.length) { rows.push(row); row = []; x = 0; }
    row.push(Object.assign({ x }, it));
    x += it.w + gapX;
  }
  if (row.length) rows.push(row);
  let svg = '';
  rows.forEach((r, ri) => {
    const ry = y + ri * (it_h(0) + gapY);
    r.forEach((it) => {
      svg += it.svg(PAD + it.x, ry);
    });
  });
  return { svg, h: rows.length * 38 - gapY };
}
function it_h() { return 30; }

function drawBadges(badges, y, t, o) {
  // tech badges = chip flow, identity badges = 38px pills; mix keeps order
  let cur = y;
  let svg = '';
  let group = [];
  const flush = () => {
    if (!group.length) return;
    const r = chipFlow(group, cur, t, o);
    svg += r.svg; cur += r.h + 10; group = [];
  };
  for (const b of badges) {
    if (b.kind === 'tech') {
      for (const tech of b.techs) {
        const label = fitText(tech, 150, 12.5, true);
        const w = Math.min(CW, tw(label, 12.5, true) + 26);
        group.push({
          w, h: 30,
          svg: (x, yy) => `<rect x="${x.toFixed(1)}" y="${yy}" width="${w.toFixed(1)}" height="30" rx="15" fill="${rgba(o.accent, 0.14)}" stroke="${rgba(o.accent, 0.34)}" stroke-width="1"/>` +
            `<text x="${(x + w / 2).toFixed(1)}" y="${yy + 19.5}" text-anchor="middle" ${fontAttr()} font-size="12.5" font-weight="700" fill="${o.accT}">${esc(label)}</text>`,
        });
      }
    } else {
      flush();
      let label, color, emoji = '';
      if (b.kind === 'mbti') { label = `${b.mbti} · ${MBTI_NICK[b.mbti] || 'MBTI'}`; color = MBTI_COLORS[b.mbti]; }
      else { label = b.label; color = b.color; emoji = b.emoji; }
      const txt = emoji ? `${emoji}  ${label}` : label;
      const fit = fitText(txt, CW - 58, 14, true);
      const w = Math.min(CW, tw(fit, 14, true) + 54);
      const col = accentOn(t.dark, color);
      svg += `<rect x="${PAD}" y="${cur}" width="${w.toFixed(1)}" height="38" rx="19" fill="${rgba(color, 0.16)}" stroke="${rgba(color, 0.42)}" stroke-width="1"/>
<circle cx="${PAD + 17}" cy="${cur + 19}" r="4.5" fill="${col}"/>
<text x="${PAD + 30}" y="${cur + 24}" ${fontAttr()} font-size="14" font-weight="700" fill="${col}">${esc(fit)}</text>`;
      cur += 48;
    }
  }
  flush();
  return { svg, h: cur - y - 10 };
}

function drawLinks(links, y, t, o) {
  const items = links.items.map(l => {
    const brand = LINK_BRANDS[l.type] || o.accent;
    const label = fitText(LINK_LABELS[l.type] || l.type, 120, 12.5, true);
    const w = Math.min(CW, tw(label, 12.5, true) + 30);
    const col = accentOn(t.dark, brand);
    return {
      w, h: 34,
      svg: (x, yy) => `<rect x="${x.toFixed(1)}" y="${yy}" width="${w.toFixed(1)}" height="34" rx="17" fill="${rgba(brand, 0.16)}" stroke="${rgba(brand, 0.40)}" stroke-width="1"/>` +
        `<text x="${(x + w / 2).toFixed(1)}" y="${yy + 21.5}" text-anchor="middle" ${fontAttr()} font-size="12.5" font-weight="700" fill="${col}">${esc(label)}</text>`,
    };
  });
  // custom flow that handles 34px height
  const gapX = 8, gapY = 8, H = 34;
  const rows = []; let row = [], x = 0;
  for (const it of items) {
    if (x + it.w > CW && row.length) { rows.push(row); row = []; x = 0; }
    row.push(Object.assign({ x }, it)); x += it.w + gapX;
  }
  if (row.length) rows.push(row);
  let svg = '';
  rows.forEach((r, ri) => r.forEach(it => { svg += it.svg(PAD + it.x, y + ri * (H + gapY)); }));
  return { svg, h: rows.length * (H + gapY) - gapY };
}

function drawDivider(y, o) {
  return { svg: `<rect x="${PAD}" y="${y + 1}" width="${CW}" height="1.5" fill="${o.accent}" opacity="0.3"/>`, h: 3 };
}

function drawCoffee(cf, y, t, o) {
  const n = Math.min(cf.max, 10);
  const size = 28, cw = 34;
  const totalW = n * cw;
  let x0 = (W - totalW) / 2 + (cw - size) / 2;
  let svg = '';
  for (let i = 0; i < n; i++) {
    svg += `<text x="${(x0 + i * cw + size / 2).toFixed(1)}" y="${y + 30}" text-anchor="middle" font-size="26" opacity="${i < cf.cups ? 1 : 0.18}" ${emojiFontAttr()}>${esc(cf.drink)}</text>`;
  }
  svg += `<text x="${W / 2}" y="${y + 56}" text-anchor="middle" ${fontAttr()} font-size="11" font-weight="800" fill="${o.accT}" letter-spacing="1.4">${cf.cups} / ${cf.max} CUPS</text>`;
  return { svg, h: 62 };
}

function drawHits(h, y, t, o) {
  const svg = `<text x="${W / 2}" y="${y + 42}" text-anchor="middle" ${fontAttr()} font-size="42" font-weight="800" fill="${o.accT}" letter-spacing="-0.03em">${esc(fitText(h.count, 300, 42, true))}</text>
<text x="${W / 2}" y="${y + 62}" text-anchor="middle" ${fontAttr()} font-size="10.5" font-weight="700" fill="${t.pal.muted}" letter-spacing="1.6">👁 PROFILE VIEWS</text>`;
  return { svg, h: 70 };
}

function drawTrophy(tr, y, t, o) {
  const name = tr.user ? '@' + tr.user : '@yourhandle';
  const medals = [
    { e: '🏆', c: '#ffb020', l: 'TOP DEV' }, { e: '⭐', c: '#f59e0b', l: 'STARS' },
    { e: '🚀', c: '#7c8cff', l: 'REPOS' }, { e: '💎', c: '#22c1c3', l: 'COMMITS' },
  ];
  const gap = 8, w = (CW - gap * 3) / 4, h = 64;
  let svg = `<text x="${W / 2}" y="${y + 14}" text-anchor="middle" ${fontAttr()} font-size="11" font-weight="700" fill="${t.pal.muted}" letter-spacing="1.2">${esc(fitText('GITHUB TROPHY · ' + name.toUpperCase(), CW, 11, true))}</text>`;
  medals.forEach((m, i) => {
    const x = PAD + i * (w + gap);
    svg += `<rect x="${x.toFixed(1)}" y="${y + 24}" width="${w.toFixed(1)}" height="${h}" rx="14" fill="${t.pal.panel}" stroke="${t.pal.panelB}" stroke-width="1"/>
<text x="${(x + w / 2).toFixed(1)}" y="${y + 54}" text-anchor="middle" font-size="24" ${emojiFontAttr()}>${m.e}</text>
<text x="${(x + w / 2).toFixed(1)}" y="${y + 76}" text-anchor="middle" ${fontAttr()} font-size="8.5" font-weight="800" fill="${t.pal.sub}" letter-spacing="0.9">${m.l}</text>`;
  });
  return { svg, h: 92 };
}

function drawSnake(sn, y, t, o) {
  const cols = 26, rows = 7, cell = 13, gap = 3;
  const gw = cols * (cell + gap) - gap;
  const gx = (W - gw) / 2;
  // deterministic pseudo-random contribution levels
  const lv = (c, r) => {
    const v = Math.abs(Math.sin(c * 12.9898 + r * 78.233 + (sn.user ? sn.user.length * 3.1 : 0)) * 43758.5453) % 1;
    return v < 0.34 ? 0 : v < 0.55 ? 1 : v < 0.74 ? 2 : v < 0.9 ? 3 : 4;
  };
  const alphas = [0, 0.2, 0.42, 0.68, 1];
  let svg = '';
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const l = lv(c, r);
    svg += `<rect x="${(gx + c * (cell + gap)).toFixed(1)}" y="${y + r * (cell + gap)}" width="${cell}" height="${cell}" rx="3" fill="${l === 0 ? t.pal.panel : o.accent}" opacity="${l === 0 ? 1 : alphas[l]}"/>`;
  }
  // snake body (lime) crossing the middle rows
  const body = [[5, 3], [6, 3], [7, 3], [8, 3], [8, 4], [8, 5], [9, 5], [10, 5], [11, 5], [12, 5], [12, 4], [12, 3], [13, 3], [14, 3], [15, 3], [16, 3], [16, 2], [17, 2], [18, 2]];
  body.forEach(([c, r], i) => {
    const isHead = i === body.length - 1;
    svg += `<rect x="${(gx + c * (cell + gap)).toFixed(1)}" y="${y + r * (cell + gap)}" width="${cell}" height="${cell}" rx="3.5" fill="${isHead ? '#f43f5e' : '#d4f53c'}"/>`;
  });
  svg += `<text x="${W / 2}" y="${y + rows * (cell + gap) + 14}" text-anchor="middle" ${fontAttr()} font-size="10" font-weight="700" fill="${t.pal.muted}" letter-spacing="1.2">CONTRIBUTION SNAKE${sn.user ? ' · @' + esc(sn.user.toUpperCase()) : ''}</text>`;
  return { svg, h: rows * (cell + gap) + 20 };
}

/* ── Y2K speech bubble / sticker block ── */
function drawSticker(st, y, o, uid) {
  const CX = W / 2;
  const fill = STICKER_BG[st.bg] || normHex(st.bg, '#ffffff');
  const lum = luminance(fill);
  const fg = lum < 0.28 ? '#ffffff' : '#111111';
  const ink = '#111111';
  const sw = 2.2;
  const weight = st.font === 'sans' ? 800 : 700;
  const F = (v) => Number(v).toFixed(1);
  const text = String(st.text == null ? '' : st.text).trim();
  const blank = !text;
  // Every shape sits in the same 480×202 stage, so a blank sticker card is always 480×300 (16:10)
  // and the gallery / builder thumbnails line up; shapes shorter than the stage are centred in it.
  const STAGE_H = 202;
  const place = (hs, draw) => {
    const h = Math.max(STAGE_H, Math.ceil(hs));
    const oy = Math.round((h - hs) / 2);
    return { svg: draw(y + oy), h };
  };

  if (st.shape === 'barcode') {
    const inner = CW - 40;
    const txt = stickerText(text, inner, 2);
    const lines = blank ? 0 : txt.lines.length;
    const padTop = 26, padBot = 22, barH = 68, stripH = 10, gap = 14;
    // A blank barcode label keeps only the stripes, code and colour strip — no empty headline or divider.
    const textH = lines * txt.lh;
    const Hc = padTop + textH + (blank ? 0 : gap) + barH + gap + stripH + padBot;
    return place(Hc, (ty) => {
      const x0 = PAD, x1 = W - PAD;
      let svg = `<rect x="${x0}" y="${ty}" width="${CW}" height="${Hc}" rx="10" fill="${fill}" stroke="${ink}" stroke-width="2"/>`;
      const headSvg = blank ? '' : stickerTextSvg(txt, CX, ty + padTop + textH / 2, st.font, fg, weight);
      if (headSvg) svg += '\n' + headSvg;
      const lineY = ty + padTop + textH + 5;
      if (!blank) svg += `\n<rect x="${x0 + 20}" y="${lineY}" width="${CW - 40}" height="1.2" fill="${fg}" opacity="0.35"/>`;
      const barTop = blank ? ty + padTop : lineY + 9;
      const barsEnd = x0 + 22 + Math.round(inner * 0.64);
      let hash = 2166136261;
      for (const ch of [...String(text)]) { hash ^= ch.codePointAt(0); hash = Math.imul(hash, 16777619) >>> 0; }
      let seed = (hash || 1) >>> 0;
      const rnd = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
      let bx = x0 + 22, bars = '';
      while (bx < barsEnd - 2) {
        const bw = Math.min(1.6 + Math.floor(rnd() * 4) * 1.1, barsEnd - bx);
        bars += `<rect x="${bx.toFixed(1)}" y="${barTop}" width="${bw.toFixed(1)}" height="${barH}" fill="${fg}"/>`;
        bx += bw + 2.2 + Math.floor(rnd() * 2) * 1.3;
      }
      svg += '\n' + bars;
      const code = String(1000 + (hash % 9000));
      svg += `\n<text x="${x1 - 22}" y="${barTop + barH - 4}" text-anchor="end" font-family="${STICKER_FONTS.mono}" font-size="22" font-weight="700" fill="${fg}">${code}</text>`;
      const stripY = barTop + barH + gap;
      const stripW = CW - 44;
      const cid = `bk${uid}`;
      svg += `\n<clipPath id="${cid}"><rect x="${x0 + 22}" y="${stripY}" width="${stripW}" height="${stripH}" rx="3"/></clipPath>`
        + `<g clip-path="url(#${cid})"><rect x="${x0 + 22}" y="${stripY}" width="${F(stripW * 0.28)}" height="${stripH}" fill="#2f6fdb"/><rect x="${F(x0 + 22 + stripW * 0.28)}" y="${stripY}" width="${F(stripW * 0.72)}" height="${stripH}" fill="#00a651"/></g>`;
      return svg;
    });
  }

  if (st.shape === 'oval' || st.shape === 'thought') {
    const txt = stickerText(text, 250, 3);
    const textH = blank ? 0 : txt.lines.length * txt.lh;
    const rx = Math.min(198, Math.max(152, Math.ceil(txt.widest / 2) + 58));
    const ry = Math.max(st.shape === 'oval' ? 84 : 80, Math.ceil(textH / 2) + 34);
    const tail = st.shape === 'oval' ? 34 : 42;
    return place(2 * ry + tail, (ty) => {
      const cy = ty + ry;
      let svg = '';
      if (st.shape === 'oval') {
        const pt = (deg) => { const a = deg * Math.PI / 180; return [CX + rx * Math.cos(a), cy + ry * Math.sin(a)]; };
        const a1 = pt(116), a2 = pt(64), tip = [CX + rx * 0.46, cy + ry + tail];
        svg += `<path d="M ${F(a1[0])} ${F(a1[1])} A ${rx} ${ry} 0 1 1 ${F(a2[0])} ${F(a2[1])} L ${F(tip[0])} ${F(tip[1])} Z" fill="${fill}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round"/>`;
      } else {
        svg += `<ellipse cx="${CX}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${ink}" stroke-width="${sw}"/>`
          + `\n<circle cx="${F(CX - rx * 0.6)}" cy="${F(cy + ry + 9)}" r="9" fill="${fill}" stroke="${ink}" stroke-width="${sw}"/>`
          + `<circle cx="${F(CX - rx * 0.6 - 20)}" cy="${F(cy + ry + 25)}" r="6" fill="${fill}" stroke="${ink}" stroke-width="${sw}"/>`
          + `<circle cx="${F(CX - rx * 0.6 - 35)}" cy="${F(cy + ry + 36)}" r="3.6" fill="${fill}" stroke="${ink}" stroke-width="${sw}"/>`;
      }
      const labelSvg = stickerTextSvg(txt, CX, cy, st.font, fg, weight);
      if (labelSvg) svg += '\n' + labelSvg;
      return svg;
    });
  }

  if (st.shape === 'heart') {
    const txt = stickerText(text, 210, 3);
    const rx = Math.min(198, Math.max(150, Math.ceil(txt.widest / 2) + 64));
    const hh = Math.round(rx * 1.32);
    return place(hh + 4, (ty) => {
      const x0 = CX - rx;
      const u = (ux) => F(x0 + (ux / 100) * 2 * rx);
      const v = (vy) => F(ty + (vy / 88) * hh);
      const d = `M ${u(50)} ${v(88)} C ${u(20)} ${v(64)} ${u(0)} ${v(44)} ${u(0)} ${v(26)} C ${u(0)} ${v(10)} ${u(12)} ${v(0)} ${u(26)} ${v(0)} C ${u(37)} ${v(0)} ${u(46)} ${v(7)} ${u(50)} ${v(17)} C ${u(54)} ${v(7)} ${u(63)} ${v(0)} ${u(74)} ${v(0)} C ${u(88)} ${v(0)} ${u(100)} ${v(10)} ${u(100)} ${v(26)} C ${u(100)} ${v(44)} ${u(80)} ${v(64)} ${u(50)} ${v(88)} Z`;
      const labelSvg = stickerTextSvg(txt, CX, ty + hh * 0.46, st.font, fg, weight);
      return `<path d="${d}" fill="${fill}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round"/>`
        + (labelSvg ? '\n' + labelSvg : '');
    });
  }

  if (st.shape === 'cloud') {
    const txt = stickerText(text, 216, 3);
    const rx = Math.min(200, Math.max(160, Math.ceil(txt.widest / 2) + 72));
    const hh = Math.round(rx * 1.24);
    return place(hh + 4, (ty) => {
      const x0 = CX - rx;
      const u = (ux) => F(x0 + (ux / 100) * 2 * rx);
      const v = (vy) => F(ty + (vy / 100) * hh);
      const d = `M ${u(24)} ${v(94)} C ${u(10)} ${v(94)} ${u(1)} ${v(82)} ${u(2)} ${v(66)} C ${u(3)} ${v(48)} ${u(14)} ${v(38)} ${u(27)} ${v(40)} C ${u(30)} ${v(20)} ${u(42)} ${v(4)} ${u(56)} ${v(5)} C ${u(70)} ${v(6)} ${u(79)} ${v(20)} ${u(81)} ${v(38)} C ${u(86)} ${v(34)} ${u(96)} ${v(37)} ${u(99)} ${v(52)} C ${u(102)} ${v(70)} ${u(96)} ${v(90)} ${u(82)} ${v(92)} C ${u(76)} ${v(98)} ${u(66)} ${v(96)} ${u(61)} ${v(92)} C ${u(52)} ${v(99)} ${u(40)} ${v(98)} ${u(34)} ${v(92)} C ${u(30)} ${v(95)} ${u(26)} ${v(95)} ${u(24)} ${v(94)} Z`;
      const labelSvg = stickerTextSvg(txt, CX, ty + hh * 0.52, st.font, fg, weight);
      return `<path d="${d}" fill="${fill}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round"/>`
        + (labelSvg ? '\n' + labelSvg : '');
    });
  }

  if (st.shape === 'box') {
    const txt = stickerText(text, CW - 60, 3);
    const lines = blank ? 0 : txt.lines.length;
    const w = Math.min(CW, Math.max(300, Math.ceil(txt.widest) + 68));
    const Hc = Math.max(140, lines * txt.lh + 52);
    return place(Hc, (ty) => {
      const labelSvg = stickerTextSvg(txt, CX, ty + Hc / 2, st.font, fg, weight);
      return `<rect x="${F(CX - w / 2)}" y="${ty}" width="${w}" height="${Hc}" rx="10" fill="${fill}" stroke="${ink}" stroke-width="3"/>`
        + (labelSvg ? '\n' + labelSvg : '');
    });
  }

  if (st.shape === 'ribbon') {
    const fold = 34;
    const x0 = PAD, x3 = W - PAD, x1 = PAD + fold, x2 = W - PAD - fold;
    const txt = stickerText(text, (x2 - x1) - 40, 3);
    const lines = blank ? 0 : txt.lines.length;
    const Hc = Math.max(112, lines * txt.lh + 40);
    return place(Hc, (ty) => {
      const y2 = ty + Hc, mid = ty + Hc / 2, notch = 22;
      const d = `M ${x1} ${ty} L ${x0} ${ty} L ${x0 + notch} ${mid} L ${x0} ${y2} L ${x1} ${y2} L ${x2} ${y2} L ${x3} ${y2} L ${x3 - notch} ${mid} L ${x3} ${ty} L ${x2} ${ty} Z`;
      const shade = lum < 0.3 ? mix(fill, '#ffffff', 0.16) : mix(fill, '#000000', 0.14);
      const cid = `rb${uid}`;
      const svg = `<clipPath id="${cid}"><path d="${d}"/></clipPath>\n<path d="${d}" fill="${fill}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round"/>`
        + `\n<g clip-path="url(#${cid})"><rect x="${x0}" y="${ty}" width="${fold}" height="${Hc}" fill="${shade}"/><rect x="${x2}" y="${ty}" width="${fold}" height="${Hc}" fill="${shade}"/></g>`
        + `\n<path d="${d}" fill="none" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round"/>`;
      const labelSvg = stickerTextSvg(txt, CX, ty + Hc / 2, st.font, fg, weight);
      return labelSvg ? svg + '\n' + labelSvg : svg;
    });
  }

  // unknown shape → simple oval fallback
  const txt = stickerText(text, 250, 3);
  const textH = blank ? 0 : txt.lines.length * txt.lh;
  const rx = Math.min(198, Math.max(152, Math.ceil(txt.widest / 2) + 58));
  const ry = Math.max(84, Math.ceil(textH / 2) + 34);
  return place(2 * ry, (ty) => {
    const fallbackLabel = stickerTextSvg(txt, CX, ty + ry, st.font, fg, weight);
    return `<ellipse cx="${CX}" cy="${ty + ry}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${ink}" stroke-width="${sw}"/>`
      + (fallbackLabel ? '\n' + fallbackLabel : '');
  });
}

/* ── full-bleed SVG modes ── */

function bannerSVG(b, o) {
  const H = b.height;
  const cols = BANNER_THEMES[o.theme] || GRADIENT_STOPS(b.color);
  const stops = cols.map((c, i) => `<stop offset="${Math.round((i / (cols.length - 1)) * 100)}%" stop-color="${c}"/>`).join('');
  const id = 'bn';
  let shape = '';
  if (b.type === 'wave') {
    shape = `<path d="M0 ${H * 0.74} C ${W * 0.22} ${H * 0.56}, ${W * 0.42} ${H * 0.95}, ${W * 0.68} ${H * 0.74} S ${W * 0.92} ${H * 0.62}, ${W} ${H * 0.72} V ${H} H 0 Z" fill="rgba(255,255,255,0.18)"/>
<path d="M0 ${H * 0.86} C ${W * 0.28} ${H * 0.72}, ${W * 0.5} ${H * 1.02}, ${W * 0.78} ${H * 0.84} S ${W * 0.95} ${H * 0.8}, ${W} ${H * 0.86} V ${H} H 0 Z" fill="rgba(255,255,255,0.14)"/>`;
  } else if (b.type === 'slice') {
    shape = `<polygon points="0,${H} 0,${H * 0.55} ${W * 0.55},${H} " fill="rgba(255,255,255,0.12)"/>
<polygon points="${W},${H} ${W},${H * 0.42} ${W * 0.45},0 ${W * 0.72},0 ${W},${H * 0.3}" fill="rgba(255,255,255,0.10)"/>
<circle cx="${W * 0.86}" cy="${H * 0.24}" r="${H * 0.2}" fill="rgba(255,255,255,0.14)"/>`;
  } else if (b.type === 'egg') {
    shape = `<ellipse cx="${W / 2}" cy="${H * 0.92}" rx="${W * 0.62}" ry="${H * 0.62}" fill="rgba(255,255,255,0.14)"/>
<ellipse cx="${W / 2}" cy="${H * 0.98}" rx="${W * 0.48}" ry="${H * 0.44}" fill="rgba(255,255,255,0.10)"/>`;
  } else if (b.type === 'cylinder') {
    shape = `<rect x="0" y="0" width="${W}" height="${H * 0.16}" fill="rgba(255,255,255,0.20)"/>
<ellipse cx="${W / 2}" cy="${H}" rx="${W * 0.6}" ry="${H * 0.18}" fill="rgba(0,0,0,0.12)"/>
<rect x="${W * 0.08}" y="0" width="${W * 0.16}" height="${H}" fill="rgba(255,255,255,0.10)"/>`;
  } else if (b.type === 'shark') {
    shape = `<polygon points="${W * 0.6},${H} ${W * 0.78},${H * 0.32} ${W * 0.9},${H}" fill="rgba(255,255,255,0.10)"/>
<path d="M0 ${H * 0.8} C ${W * 0.3} ${H * 0.66}, ${W * 0.6} ${H * 0.94}, ${W} ${H * 0.74} V ${H} H 0 Z" fill="rgba(0,0,0,0.28)"/>
<circle cx="${W * 0.84}" cy="${H * 0.22}" r="4" fill="rgba(212,245,60,0.9)"/>`;
  }
  const fs = Math.max(24, Math.min(40, Math.round(H * 0.24)));
  const text = fitText(b.text, W - 64, fs, true);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(text)}">
<title>${esc(text)}</title>
<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">${stops}</linearGradient>
<clipPath id="bc"><rect width="${W}" height="${H}" rx="16"/></clipPath></defs>
<g clip-path="url(#bc)"><rect width="${W}" height="${H}" fill="url(#${id})"/>${shape}
<text x="${W / 2}" y="${H / 2 + fs * 0.36}" text-anchor="middle" ${fontAttr()} font-size="${fs}" font-weight="800" fill="#ffffff" letter-spacing="-0.02em" style="paint-order:stroke" stroke="rgba(0,0,0,0.18)" stroke-width="1">${esc(text)}</text></g>
</svg>`;
}
function GRADIENT_STOPS(hex) { return [mix(hex, '#ffffff', 0.18), mix(hex, '#000000', 0.22)]; }

function typingSVG(tp, o) {
  const H = 56;
  const fs = tp.size;
  const lines = tp.lines.slice(0, 4);
  const dur = (lines.length * 2.4).toFixed(1);
  const col = normHex(tp.color, '#4285f4');
  const hasDarkBg = o.theme === 'banner-typing';
  const maxW = W - PAD * 2 - 22;
  let svg = '';
  lines.forEach((ln, i) => {
    const fit = fitText(ln, maxW, fs, true);
    const begin = (i * 2.4).toFixed(1);
    svg += `<text x="${PAD}" y="${H / 2 + fs * 0.34}" ${fontAttr()} font-size="${fs}" font-weight="700" fill="${col}" opacity="${i === 0 ? 1 : 0}">${esc(fit)}<animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;0.03;0.40;0.43;1" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/></text>`;
  });
  const last = lines.reduce((a, b) => (tw(b, fs, true) > tw(a, fs, true) ? b : a), lines[0]);
  const cx = PAD + Math.min(maxW, tw(last, fs, true)) + 4;
  svg += `<rect x="${cx.toFixed(1)}" y="${H / 2 - fs * 0.52}" width="2.5" height="${(fs * 1.1).toFixed(1)}" fill="${col}"><animate attributeName="opacity" values="1;0;1" dur="1s" repeatCount="indefinite"/></rect>`;
  const bg = hasDarkBg ? `<rect width="${W}" height="${H}" rx="14" fill="#0d1117"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(lines[0])}">
<title>${esc(lines[0])}</title>${bg}${svg}
</svg>`;
}

function creditBlock(y, o) {
  if (!o.credit) return { svg: '', h: 0 };
  const text = 'Made with ReadMe.kit';
  const fs = 10.5;
  const w = tw(text, fs, true) + 34;
  const x = (W - w) / 2;
  const href = esc(o.site || 'https://github.com/Yazii4362/ReadMe.kit');
  const pal = o.t.pal;
  return {
    h: 30,
    svg: `<a href="${href}" target="_blank" rel="noopener"><rect x="${x.toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="22" rx="11" fill="${pal.chip}" stroke="${pal.panelB}" stroke-width="1"/>
<circle cx="${(x + 12).toFixed(1)}" cy="${y + 11}" r="3" fill="${o.accent}"/>
<text x="${(x + 19).toFixed(1)}" y="${y + 14.5}" ${fontAttr()} font-size="${fs}" font-weight="700" fill="${pal.sub}" letter-spacing="0.1">${esc(text)}</text>
<text x="${(x + w - 9).toFixed(1)}" y="${y + 14.5}" text-anchor="end" ${emojiFontAttr()} font-size="10">⚡</text></a>`,
  };
}

/* ───────────────────────────── main build ───────────────────────────── */

const CANON_ORDER = ['avatar', 'name', 'bio', 'stats', 'streak', 'badge', 'links', 'sticker', 'divider', 'coffee', 'hits', 'trophy', 'snake'];

function buildCardSVG(o) {
  const t = resolveTheme(o);
  const accT = accentOn(t.dark, o.accent);
  o.accT = accT;
  o.t = t;
  const d = o.data;

  // Build ordered block list from `order` (falling back to canonical order)
  const order = (o.order || CANON_ORDER).filter(x => CANON_ORDER.indexOf(x) >= 0);
  const seen = {};
  const blocks = [];
  for (const type of order) {
    if (type === 'badge') { if (d.badge && !seen.badge) { blocks.push(type); seen.badge = 1; } continue; }
    if (d[type] && !seen[type]) { blocks.push(type); seen[type] = 1; }
  }

  const parts = [];
  let y = PAD;
  for (let i = 0; i < blocks.length; i++) {
    const type = blocks[i];
    let r = null;
    if (type === 'avatar' && blocks[i + 1] === 'name') {
      r = drawHeader(d.avatar, d.name, y, t, o); i++;
    } else if (type === 'avatar') r = drawAvatar(d.avatar.emoji, y);
    else if (type === 'name') r = drawName(d.name, y, t, o);
    else if (type === 'bio') r = drawBio(d.bio, y, t);
    else if (type === 'stats') r = drawStats(d.stats, y, t, o);
    else if (type === 'streak') r = drawStreak(d.streak, y, t, o);
    else if (type === 'badge') r = drawBadges(d.badge, y, t, o);
    else if (type === 'links') r = drawLinks(d.links, y, t, o);
    else if (type === 'sticker') r = drawSticker(d.sticker, y, o, i);
    else if (type === 'divider') r = drawDivider(y, o);
    else if (type === 'coffee') r = drawCoffee(d.coffee, y, t, o);
    else if (type === 'hits') r = drawHits(d.hits, y, t, o);
    else if (type === 'trophy') r = drawTrophy(d.trophy, y, t, o);
    else if (type === 'snake') r = drawSnake(d.snake, y, t, o);
    if (!r) continue;
    parts.push(r.svg);
    y += r.h;
    if (i < blocks.length - 1) y += GAP;
  }

  // credit badge
  const cr = creditBlock(y + (blocks.length ? 12 : 0), o);
  if (cr.h) { parts.push(cr.svg); y += 12 + cr.h; }
  y += PAD;

  const H = Math.max(112, Math.ceil(y));
  const svgParts = parts.join('\n');
  const stTitle = d.sticker ? String(d.sticker.text || '').replace(/\s+/g, ' ').trim().slice(0, 40) : '';
  const title = (d.name && d.name.name) ? `${d.name.name} — ReadMe.kit widget` :
    (d.sticker ? (stTitle ? `${stTitle} — ReadMe.kit sticker` : 'ReadMe.kit Y2K sticker') : 'ReadMe.kit widget');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(title)}">
<title>${esc(title)}</title>
<defs>${defs(o, t)}<clipPath id="cc"><rect width="${W}" height="${H}" rx="${t.radius}"/></clipPath></defs>
<g clip-path="url(#cc)">${frame(H, o, t)}</g>
${t.bw > 0 ? `<rect x="${t.bw / 2}" y="${t.bw / 2}" width="${W - t.bw}" height="${H - t.bw}" rx="${t.radius}" fill="none" stroke="${t.border}" stroke-width="${t.bw}"${t.dash ? ` stroke-dasharray="${t.dash}"` : ''}/>` : ''}
${svgParts}
</svg>`;
}

/* Render full SVG string from a parsed input. */
function renderSVG(input) {
  const o = input;
  if (o.data.banner) return bannerSVG(o.data.banner, o);
  if (o.data.typing) return typingSVG(o.data.typing, o);
  return buildCardSVG(o);
}

/* Parse raw query string → SVG string (used by handler + build script). */
function renderFromQuery(qs, opts) {
  const sp = new URLSearchParams(qs || '');
  const input = parseInput(sp);
  input.site = (opts && opts.site) || '';
  return renderSVG(input);
}

/* ───────────────────────────── handler ───────────────────────────── */

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Cross-Origin-Resource-Policy': 'cross-origin',
};

module.exports = async function handler(req, res) {
  const method = (req.method || 'GET').toUpperCase();
  if (method === 'OPTIONS') {
    res.writeHead(204, Object.assign({ 'Access-Control-Max-Age': '86400' }, CORS));
    res.end();
    return;
  }
  if (method !== 'GET' && method !== 'HEAD') {
    res.writeHead(405, Object.assign({ 'Content-Type': 'text/plain; charset=utf-8' }, CORS));
    res.end('Method Not Allowed');
    return;
  }

  const host = (req.headers && (req.headers['x-forwarded-host'] || req.headers.host)) || '';
  const proto = (req.headers && req.headers['x-forwarded-proto']) || 'https';
  const safeHost = String(host).split(',')[0].trim();
  const site = /^[a-z0-9.-]+(:\d+)?$/i.test(safeHost) ? `${proto}://${safeHost}/` : 'https://github.com/Yazii4362/ReadMe.kit';

  let svg;
  try {
    const u = new URL(req.url || '/', 'http://localhost');
    svg = renderFromQuery(u.search || '', { site });
  } catch (e) {
    svg = renderFromQuery('', { site }); // never return a broken image
  }

  res.writeHead(200, Object.assign({
    'Content-Type': 'image/svg+xml; charset=utf-8',
    'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800',
    'X-Content-Type-Options': 'nosniff',
  }, CORS));
  res.end(method === 'HEAD' ? undefined : svg);
};

module.exports.renderFromQuery = renderFromQuery;
module.exports.renderSVG = renderSVG;
module.exports.parseInput = parseInput;
module.exports._internals = { tw, esc, fitText, resolveTheme, THEMES, stickerWrap, STICKER_BG, STICKER_SHAPES };
