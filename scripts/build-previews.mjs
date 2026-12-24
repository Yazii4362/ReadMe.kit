#!/usr/bin/env node
/* ═══════════════════════════════════════════════════════════════════
   scripts/build-previews.mjs
   Renders every template through api/widget.js and writes the static
   gallery thumbnails to assets/previews/<id>.svg (free, build-time).
   Usage: node scripts/build-previews.mjs
   ═══════════════════════════════════════════════════════════════════ */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const require = createRequire(import.meta.url);

/* ── load templates.js with a browser-ish global ── */
globalThis.window = globalThis;
const templatesSrc = fs.readFileSync(path.join(ROOT, 'assets/data/templates.js'), 'utf8');
// eslint-disable-next-line no-eval
eval(templatesSrc);
const TEMPLATES = globalThis.TEMPLATES;

const widget = require(path.join(ROOT, 'api/widget.js'));

const clean = (s, max) => String(s == null ? '' : s).replace(/[,;:|]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max || 120);

function queryFor(tpl) {
  const p = new URLSearchParams();
  p.set('theme', tpl.theme);
  p.set('accent', String(tpl.accentColor || '#4285F4').replace('#', '').toLowerCase());
  const order = [];
  for (const b of tpl.blocks) {
    const d = b.data || {};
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
        } else if (t === 'mbti') { order.push('badge'); p.append('b', 'mbti:' + (d.mbti || 'ENFP')); }
        else if (t === 'status') { order.push('badge'); p.append('b', `status:${(d.statusEmoji || '🟢').slice(0, 6)};${clean(d.statusMsg, 32) || 'Coding'};${d.statusColor || '#34a853'}`); }
        else if (t === 'role') { order.push('badge'); p.append('b', `role:${(d.roleIcon || '🌐').slice(0, 6)};${clean(d.roleMsg, 32) || 'Developer'};${d.roleColor || '#4285f4'}`); }
        else if (t === 'vibe') { order.push('badge'); p.append('b', `vibe:${(d.vibeEmoji || '🦉').slice(0, 6)};${clean(d.vibeMsg, 32) || 'Night Owl'};${d.vibeColor || '#1a1a2e'}`); }
        break;
      }
      case 'links': {
        order.push('links');
        const items = (d.items || []).map(it => `${it.type}:${String(it.url || '').trim().replace(/\s/g, '%20').slice(0, 220)}`);
        if (items.length) p.set('links', items.join(',')); else order.pop();
        break;
      }
      case 'divider': order.push('divider'); p.set('d', '1'); break;
      case 'banner': order.push('banner'); p.set('banner', `${d.bannerType || 'wave'};${(d.color || 'ED93B1').replace('#', '')};${clean(d.text, 60) || 'Welcome'};${parseInt(d.height, 10) || 160}`); break;
      case 'typing': order.push('typing'); p.set('typing', `${String(d.lines || "I'm a Developer").replace(/;/g, '|').replace(/[|]{3,}/g, '|').slice(0, 220)};${(d.color || '61DAFB').replace('#', '')};${parseInt(d.size, 10) || 22}`); break;
      case 'sticker': {
        order.push('sticker');
        const txt = String(d.text == null ? '' : d.text).replace(/\r/g, '').replace(/;/g, ' ').trim().slice(0, 140);
        p.set('sticker', `${d.shape || 'oval'};${d.bg || 'white'};${d.font || 'sans'};${txt || '모하세요?'}`);
        break;
      }
      case 'hits': order.push('hits'); p.set('hits', `${clean(d.username, 40)};${clean(d.repo, 40)};${clean(d.count, 12) || '1,247'}`); break;
      case 'trophy': order.push('trophy'); p.set('trophy', clean(d.username, 39)); break;
      case 'snake': order.push('snake'); p.set('snake', `${clean(d.username, 39)};${d.dark ? 'dark' : 'light'}`); break;
      case 'coffee': order.push('coffee'); p.set('coffee', `${parseInt(d.cups, 10) || 0};${parseInt(d.maxCups, 10) || 4};${d.drinkEmoji || '☕'}`); break;
    }
  }
  p.set('order', order.join(','));
  return p.toString();
}

const outDir = path.join(ROOT, 'assets/previews');
fs.mkdirSync(outDir, { recursive: true });

let ok = 0, fail = 0;
const manifest = [];
for (const tpl of TEMPLATES) {
  const qs = queryFor(tpl);
  let svg = widget.renderFromQuery(qs, { site: '' });
  if (!/^<svg[\s>]/.test(svg) || !svg.includes('</svg>')) { console.error('BAD SVG for', tpl.id); fail++; continue; }
  fs.writeFileSync(path.join(outDir, `${tpl.id}.svg`), svg);
  manifest.push({ id: tpl.id, type: tpl.type, theme: tpl.theme, bytes: svg.length });
  ok++;
}
fs.writeFileSync(path.join(outDir, '_manifest.json'), JSON.stringify({ generated: new Date().toISOString(), count: ok, items: manifest }, null, 1));
console.log(`previews: ${ok} written, ${fail} failed → ${outDir}`);
if (fail) process.exitCode = 1;
