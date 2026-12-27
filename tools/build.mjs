// Generates index.html + STORYBOARD.md for the Royal Gaming / Tờ Nhân Gear 5 Shop promo.
// Run: node tools/build.mjs
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { GROUPS, COMBO, ADVICE, CTA, INTRO, TIMING, SHOP } from './data.mjs';
import { icon, character, balloon } from './parts.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const r3 = (n) => Math.round(n * 1000) / 1000;
const pad = (n) => String(n).padStart(2, '0');

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rnd = mulberry32(20261227);

// ================= world =================
const LAMP_COLORS = ['#FFE9A6', '#FF8FB3', '#6FE0C2', '#FFD21F', '#A98BFF', '#7CC6F2'];
const FLAG_COLORS = ['#FF7A45', '#FFD21F', '#6FE0C2', '#FF8FB3', '#A98BFF', '#7CC6F2', '#D9364F'];

function quad(p0, c, p2, t) {
  const u = 1 - t;
  return [u * u * p0[0] + 2 * u * t * c[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * c[1] + t * t * p2[1]];
}
function swagPoints(x0, y0, x1, y1, sag) {
  const c = [(x0 + x1) / 2, (y0 + y1) / 2 + sag * 2];
  return { c, p0: [x0, y0], p2: [x1, y1] };
}

function buildStars() {
  let html = '';
  for (let i = 0; i < 95; i++) {
    const x = Math.round(rnd() * 1080);
    const y = Math.round(rnd() * 1240);
    const s = r3(2.5 + rnd() * 4.5);
    const op = r3(0.5 + rnd() * 0.5);
    const cls = ['sw-a', 'sw-b', 'sw-c'][i % 3];
    html += `<i class="star ${cls}" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px;opacity:${op}"></i>`;
  }
  return html;
}

function buildBunting() {
  // two sagging swags across the whole width; each flag hangs from the wire
  const wires = [
    swagPoints(-40, 92, 540, 152, 96),
    swagPoints(540, 152, 1120, 82, 92),
    swagPoints(-40, 296, 540, 356, 78),
    swagPoints(540, 356, 1120, 316, 76),
  ];
  let paths = '';
  let flags = '';
  let ci = 0;
  wires.forEach((w, wi) => {
    paths += `<path d="M ${w.p0[0]} ${w.p0[1]} Q ${w.c[0]} ${w.c[1]} ${w.p2[0]} ${w.p2[1]}" fill="none" stroke="#0A1138" stroke-width="5" stroke-linecap="round"/>`;
    const n = wi < 2 ? 7 : 8;
    const drop = wi < 2 ? 82 : 68;
    for (let k = 0; k < n; k++) {
      const t0 = 0.04 + (k / n) * 0.94;
      const t1 = t0 + (0.94 / n) * 0.86;
      const tm = (t0 + t1) / 2;
      const a = quad(w.p0, w.c, w.p2, t0);
      const b = quad(w.p0, w.c, w.p2, t1);
      const m = quad(w.p0, w.c, w.p2, tm);
      const col = FLAG_COLORS[ci++ % FLAG_COLORS.length];
      flags += `<polygon points="${a[0].toFixed(1)},${a[1].toFixed(1)} ${b[0].toFixed(1)},${b[1].toFixed(1)} ${m[0].toFixed(1)},${(m[1] + drop).toFixed(1)}" fill="${col}" stroke="rgba(6,8,14,.55)" stroke-width="3"/>`;
    }
  });
  return `<svg class="bunting" viewBox="0 0 1080 520" aria-hidden="true" data-layout-allow-overflow>${paths}${flags}</svg>`;
}

function buildLamps() {
  const w = swagPoints(-30, 64, 1110, 56, 132);
  const wire = `<svg class="wire" viewBox="0 0 1080 520" aria-hidden="true" data-layout-allow-overflow><path d="M ${w.p0[0]} ${w.p0[1]} Q ${w.c[0]} ${w.c[1]} ${w.p2[0]} ${w.p2[1]}" fill="none" stroke="#060B26" stroke-width="5"/></svg>`;
  let lamps = '';
  const n = 15;
  for (let i = 0; i < n; i++) {
    const t = 0.07 + (i / (n - 1)) * 0.86;
    const p = quad(w.p0, w.c, w.p2, t);
    const s = Math.round(40 + (i % 3) * 6);
    const col = LAMP_COLORS[i % LAMP_COLORS.length];
    lamps += `<i class="lamp li-${i % 3}" style="left:${(p[0] - s / 2).toFixed(1)}px;top:${(p[1] - s / 2).toFixed(1)}px;width:${s}px;height:${s}px;--lc:${col}"></i>`;
  }
  return { wire, lamps };
}

function buildSkyline() {
  const widths = [96, 122, 84, 136, 92, 118, 88, 142, 90, 112, 84];
  const heights = [176, 256, 140, 304, 196, 232, 150, 286, 168, 224, 132];
  const winCols = ['#FFD21F', '#FFD21F', '#FFE9A6', '#6FE0C2', '#FF8FB3', '#7CC6F2'];
  let html = '';
  widths.forEach((w, bi) => {
    const h = heights[bi];
    let wins = '';
    const cols = Math.floor((w - 18) / 30);
    const rows = Math.floor((h - 26) / 46);
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        if (rnd() < 0.42) continue;
        const col = winCols[Math.floor(rnd() * winCols.length)];
        const left = 10 + c * 30 + (w - 18 - cols * 30) / 2;
        wins += `<i class="win" style="left:${left.toFixed(1)}px;top:${14 + r * 46}px;width:19px;height:28px;--wc:${col}"></i>`;
      }
    }
    html += `<div class="bld" style="width:${w}px;height:${h}px">${wins}</div>`;
  });
  return html;
}

const worldHtml = `
<div class="world" aria-hidden="true">
  <div class="sky"></div>
  <div class="moon"></div>
  <div class="stars">${buildStars()}</div>
  <div class="floor"></div>
  <div class="skyline">${buildSkyline()}</div>
  ${buildBunting()}
  <div class="lamp-string">${buildLamps().wire}${buildLamps().lamps}</div>

  <div class="vignette"></div>
</div>`;

// ================= schedule =================
const scenes = [];
let t = 0;
scenes.push({ kind: 'intro', id: 'intro', start: 0, dur: TIMING.intro });
t += TIMING.intro;
GROUPS.forEach((g) => {
  scenes.push({ kind: 'bill', id: `bill-${g.id}`, start: t, dur: TIMING.billboard, group: g });
  t += TIMING.billboard;
  g.items.forEach((it, i) => {
    scenes.push({ kind: 'card', id: `card-${g.id}-${i + 1}`, start: t, dur: TIMING.card, group: g, item: it, idx: i, n: g.items.length });
    t += TIMING.card;
  });
});
scenes.push({ kind: 'combo', id: 'combo', start: t, dur: TIMING.combo }); t += TIMING.combo;
scenes.push({ kind: 'advice', id: 'advice', start: t, dur: TIMING.advice }); t += TIMING.advice;
scenes.push({ kind: 'cta', id: 'cta', start: t, dur: TIMING.cta }); t += TIMING.cta;
const TOTAL = r3(t);

// ================= helpers =================
const capHtml = (c) =>
  `<div class="cap" data-at="${c.at}"${c.until ? ` data-until="${c.until}"` : ''}><span class="cap-text"><span class="cap-outline" aria-hidden="true" data-text="${esc(c.text)}"></span><span class="cap-in">${esc(c.text)}</span></span></div>`;
const nameClass = (name) => (name.length <= 13 ? '' : name.length <= 18 ? 'n-md' : name.length <= 27 ? 'n-sm' : 'n-xs');
const BALLOON_COLORS = ['#FF8FB3', '#FFD21F', '#6FE0C2', '#A98BFF', '#FF7A45', '#7CC6F2'];
const CHARS_CYCLE = ['roy', 'luna', 'kaito', 'king'];
let cardCounter = 0;

function billHtml(sc) {
  const g = sc.group;
  const pair = { kiem: ['roy', 'luna'], beli: ['luna', 'kaito'], raid: ['king', 'kaito'], cap: ['roy', 'king'] }[g.id];
  return `<section class="clip scene scene-bill" id="s-${sc.id}" data-kind="bill" data-start="${r3(sc.start)}" data-duration="${sc.dur}" data-track-index="1">
  <div class="stage">
    <div class="ch-slot ch-slot-left">${character(pair[0])}</div>
    <div class="ch-slot ch-slot-right">${character(pair[1])}</div>
    <div class="bill-wrap"><div class="bill-pop">
      <div class="bill-kicker">MỤC ${g.no} / 04</div>
      <div class="bill-no">${g.no}</div>
      <h2 class="bill-title">${g.billTitle.split('\n').map((l) => `<span class="bill-line">${esc(l)}</span>`).join('')}</h2>
      <p class="bill-sub">${esc(g.sub)}</p>
      <div class="bill-chips">${g.items.slice(0, 5).map((it) => `<div class="chip-ico tone-${it.tone}">${icon(it.icon)}</div>`).join('')}</div>
    </div></div>
  </div>
  <div class="caps">${capHtml({ at: 0.42, text: g.billCap })}</div>
</section>`;
}

function cardHtml(sc) {
  const { group: g, item: it, idx, n } = sc;
  const k = cardCounter++;
  const tilt = k % 2 === 0 ? 'l' : 'r'; // tilt-l → card leans left, character on the right
  const side = tilt === 'l' ? 'right' : 'left';
  const who = CHARS_CYCLE[k % CHARS_CYCLE.length];
  const bslot = side === 'right' ? 'left:14px;top:262px' : 'right:14px;top:262px';
  const ribbon = it.tag ? `<div class="ribbon ${it.tag === 'HOT' ? 'ribbon-hot' : 'ribbon-best'}">${esc(it.tag)}</div>` : '';
  return `<section class="clip scene scene-card tilt-${tilt}" id="s-${sc.id}" data-kind="card" data-start="${r3(sc.start)}" data-duration="${sc.dur}" data-track-index="1"${tilt === 'r' ? ' data-flip="1"' : ''}>
  <div class="stage">
    <div class="cat-pill"><span class="cat-no">MỤC ${g.no}</span><span class="cat-name">${esc(g.billTitle.replace('\n', ' '))}</span><span class="cat-count">${pad(idx + 1)}/${pad(n)}</span></div>
    <div class="ch-slot ch-slot-${side}">${character(who)}</div>
    <div class="balloon-slot" style="${bslot}">${balloon(BALLOON_COLORS[k % BALLOON_COLORS.length], 0, 0, 98, k)}</div>
    <div class="card-wrap"><div class="card-pop">
      ${ribbon}
      <div class="icon-tile tone-${it.tone}">${icon(it.icon)}</div>
      <h2 class="svc-name ${nameClass(it.name)}">${esc(it.name)}</h2>
      ${it.desc ? `<p class="svc-desc">${esc(it.desc)}</p>` : ''}
      <div class="price-tag">${esc(it.price)}</div>
    </div></div>
  </div>
  <div class="caps">${capHtml({ at: 0.44, text: it.cap })}</div>
</section>`;
}

function introHtml(sc) {
  return `<section class="clip scene scene-intro" id="s-${sc.id}" data-kind="intro" data-start="${r3(sc.start)}" data-duration="${sc.dur}" data-track-index="1">
  <div class="stage">
    <div class="intro-a">
      <div class="balloon-slot b1">${balloon('#FF8FB3', 0, 0, 112, 0)}</div>
      <div class="balloon-slot b2">${balloon('#FFD21F', 0, 0, 96, 1)}</div>
      <div class="intro-logo"><img data-var-src="logo" src="assets/logo.jpg" alt="Royal Gaming" /></div>
      <div class="ch-slot left">${character('king')}</div>
      <div class="ch-slot right">${character('luna')}</div>
      <div class="intro-bill">
        <div class="bill-kicker">ROYAL GAMING × TỜ NHÂN GEAR 5 SHOP</div>
        <h1 class="bill-title"><span class="bill-line">CÀY THUÊ</span><span class="bill-line hl">BLOX FRUITS</span></h1>
        <p class="bill-sub">Bảng giá đầy đủ — 27 dịch vụ + combo</p>
      </div>
    </div>
    <div class="intro-b">
      <div class="balloon-slot b1">${balloon('#6FE0C2', 0, 0, 104, 2)}</div>
      <div class="balloon-slot b2">${balloon('#A98BFF', 0, 0, 92, 3)}</div>
      <div class="ch-slot left">${character('roy')}</div>
      <div class="ch-slot right">${character('kaito')}</div>
      <div class="intro-b-bill">
        <div class="bill-kicker">GIÁ CHỈ TỪ</div>
        <div class="intro-big">5.000₫</div>
        <div class="intro-b-sub">27 dịch vụ — 4 mục — 1 combo hời</div>
        <div class="intro-chips">${INTRO.chips.map((c, i) => `<span class="chip${c === 'COMBO' ? ' chip-hot' : ''}">${esc(c)}</span>`).join('')}</div>
      </div>
    </div>
  </div>
  <div class="caps">${INTRO.caps.map(capHtml).join('')}</div>
</section>`;
}

function comboHtml(sc) {
  return `<section class="clip scene scene-combo" id="s-${sc.id}" data-kind="combo" data-start="${r3(sc.start)}" data-duration="${sc.dur}" data-track-index="1">
  <div class="stage">
    <div class="balloon-slot combo-b1">${balloon('#FF8FB3', 0, 0, 104, 2)}</div>
    <div class="balloon-slot combo-b2">${balloon('#6FE0C2', 0, 0, 92, 3)}</div>
    <div class="ch-slot combo-ch-left">${character('roy')}</div>
    <div class="ch-slot combo-ch-right">${character('king')}</div>
    <div class="confetti-field" data-at="2.16" style="top:56%"></div>
    <div class="confetti-field" data-at="5.3" style="top:50%"></div>
    <div class="combo-wrap"><div class="combo-pop">
      <div class="combo-tag">${esc(COMBO.tag)}</div>
      <h2 class="combo-title">${esc(COMBO.title)}</h2>
      <ul class="combo-list">${COMBO.items.map((x) => `<li class="combo-row"><span class="tick">${icon('check')}</span><span>${esc(x)}</span></li>`).join('')}</ul>
      <div class="price-tag combo-price">${esc(COMBO.price)}</div>
      <div class="combo-ribbon">${esc(COMBO.ribbon)}</div>
    </div></div>
  </div>
  <div class="caps">${COMBO.caps.map(capHtml).join('')}</div>
</section>`;
}

function adviceHtml(sc) {
  return `<section class="clip scene scene-advice" id="s-${sc.id}" data-kind="advice" data-start="${r3(sc.start)}" data-duration="${sc.dur}" data-track-index="1">
  <div class="stage">
    <div class="ch-slot adv-ch">${character('luna')}</div>
    <div class="adv-head">
      <div class="bill-kicker">${esc(ADVICE.kicker)}</div>
      <h2 class="adv-title">${ADVICE.title.split('\n').map((l, i) => `<span${i === 1 ? ' class="hl"' : ''}>${esc(l)}</span>`).join('')}</h2>
    </div>
    <div class="adv-list">${ADVICE.picks.map((p) => `<div class="adv-item">
      <div class="icon-tile tone-${p.tone}">${icon(p.icon)}</div>
      <div class="adv-info"><div class="adv-name">${esc(p.name)}</div><div class="adv-note">${p.note.map((l) => `<span>${esc(l)}</span>`).join('')}</div></div>
      <div class="price-tag">${esc(p.price)}</div>
    </div>`).join('')}</div>
  </div>
  <div class="caps">${ADVICE.caps.map(capHtml).join('')}</div>
</section>`;
}

function ctaHtml(sc) {
  return `<section class="clip scene scene-cta" id="s-${sc.id}" data-kind="cta" data-start="${r3(sc.start)}" data-duration="${sc.dur}" data-track-index="1">
  <div class="stage">
    <div class="balloon-slot cta-b1">${balloon('#FF8FB3', 0, 0, 112, 4)}</div>
    <div class="balloon-slot cta-b2">${balloon('#FFD21F', 0, 0, 92, 5)}</div>
    <div class="balloon-slot cta-b3">${balloon('#6FE0C2', 0, 0, 104, 6)}</div>
    <div class="balloon-slot cta-b4">${balloon('#A98BFF', 0, 0, 88, 7)}</div>
    <div class="cta-chars">${['roy', 'luna', 'kaito', 'king'].map((w) => character(w)).join('')}</div>
    <div class="confetti-field" data-at="1.02" style="top:62%"></div>
    <div class="confetti-field" data-at="4.3" style="top:62%"></div>
    <div class="cta-logo"><img data-var-src="logo" src="assets/logo.jpg" alt="Royal Gaming" /></div>
    <div class="cta-channel" data-var-text="channelName">${esc(SHOP.channel)}</div>
    <div class="cta-shop" data-var-text="shopName">${esc(SHOP.shopName)}</div>
    <div class="cta-btn-wrap"><div class="cta-btn" data-var-text="ctaText">INBOX NGAY</div></div>
    <div class="cta-sub">Cày thuê Blox Fruits — giá rẻ, nhanh gọn</div>
  </div>
  <div class="caps">${CTA.caps.map(capHtml).join('')}</div>
</section>`;
}

const sceneHtml = scenes.map((sc) => {
  if (sc.kind === 'intro') return introHtml(sc);
  if (sc.kind === 'bill') return billHtml(sc);
  if (sc.kind === 'card') return cardHtml(sc);
  if (sc.kind === 'combo') return comboHtml(sc);
  if (sc.kind === 'advice') return adviceHtml(sc);
  return ctaHtml(sc);
}).join('\n');

// ================= assemble index.html =================
await mkdir(join(ROOT, 'assets', 'vendor'), { recursive: true });
const gsapPath = join(ROOT, 'assets', 'vendor', 'gsap.min.js');
if (!existsSync(gsapPath)) {
  const r = await fetch('https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js');
  if (!r.ok) throw new Error('gsap download failed: ' + r.status);
  await writeFile(gsapPath, Buffer.from(await r.arrayBuffer()));
  console.log('downloaded gsap.min.js');
}

const fontsCss = (await readFile(join(ROOT, 'assets', 'fonts', 'fonts.css'), 'utf8')).replace(/url\(\.\//g, 'url(./assets/fonts/');
const styleCss = await readFile(join(ROOT, 'src', 'style.css'), 'utf8');
const runtimeJs = await readFile(join(ROOT, 'src', 'runtime.js'), 'utf8');

const variables = [
  { id: 'channelName', type: 'string', label: 'Tên kênh', default: SHOP.channel },
  { id: 'shopName', type: 'string', label: 'Tên shop', default: SHOP.shopName },
  { id: 'ctaText', type: 'string', label: 'Nút kêu gọi', default: 'INBOX NGAY' },
  { id: 'logo', type: 'string', label: 'Logo (đường dẫn ảnh)', default: 'assets/logo.jpg' },
];

// ---------- voiceover spans → background-music ducking lane ----------
let voSpans = [];
try {
  voSpans = JSON.parse(await readFile(join(ROOT, 'assets', 'vo-spans.json'), 'utf8')).spans || [];
} catch { /* run tools/vo.mjs to generate the voice track */ }
const BGM_BASE = 0.85, BGM_DUCK = 0.36, DUCK_ATTACK = 0.12, DUCK_RELEASE = 0.3, MERGE_GAP = 0.6;
function buildBgmAutomation(spans) {
  const iv = [];
  for (const s of spans) {
    const a = Math.max(0, s.start - 0.05), b = Math.min(TOTAL, s.end + 0.03);
    const prev = iv[Math.max(0, iv.length - 1)];
    if (iv.length && a - prev.end <= MERGE_GAP) prev.end = Math.max(prev.end, b);
    else iv.push({ start: a, end: b });
  }
  const DUCKED = BGM_BASE * BGM_DUCK;
  const pts = [];
  const push = (t, v) => {
    t = r3(Math.max(0, Math.min(TOTAL, t))); v = r3(v);
    if (!pts.length || t > pts[pts.length - 1].t) pts.push({ t, v });
  };
  const FADE_T = TOTAL - 0.05, FADE_START = FADE_T - 1.6;
  push(0, 0);
  push(0.5, BGM_BASE);
  let curT = 0.5;
  let stopped = false;
  for (const { start, end } of iv) {
    if (end + DUCK_RELEASE > FADE_START) {
      // a line is still speaking when the end fade begins: duck, hold, fade out under the voice
      const a = Math.max(curT + 0.02, start - 0.02);
      push(a, BGM_BASE);
      const d = Math.min(FADE_START, a + DUCK_ATTACK);
      push(d, DUCKED);
      push(FADE_START, DUCKED);
      push(FADE_T, 0);
      stopped = true;
      break;
    }
    const a = Math.max(curT + 0.02, start - 0.02);
    push(a, BGM_BASE);
    push(a + DUCK_ATTACK, DUCKED);
    push(Math.max(a + DUCK_ATTACK + 0.02, end - 0.02), DUCKED);
    push(end + DUCK_RELEASE, BGM_BASE);
    curT = end + DUCK_RELEASE;
  }
  if (!stopped) { push(FADE_START, BGM_BASE); push(FADE_T, 0); }
  return { version: 1, lanes: [{ target: 'volume', points: pts }] };
}
const bgmAutomation = buildBgmAutomation(voSpans);
const voTag = voSpans.length
  ? `\n      <audio id="vo" src="assets/voice.wav" data-start="0" data-duration="${TOTAL}" data-track-index="3" data-volume="1"></audio>`
  : '';

const badge = `<div class="badge" id="badge">
  <div class="badge-logo"><div class="badge-logo-img" role="img" aria-label="Royal Gaming — Cày Thuê"></div></div>
  <div class="badge-txt"><span class="badge-channel" data-var-text="channelName">${esc(SHOP.channel)}</span><span class="badge-shop" data-var-text="shopName">${esc(SHOP.shopName)}</span></div>
</div>`;

const html = `<!doctype html>
<html lang="vi" data-composition-variables='${JSON.stringify(variables)}'>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <title>Royal Gaming — Cày thuê Blox Fruits (Tờ Nhân Gear 5 Shop)</title>
    <style>
${fontsCss}
${styleCss}
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${TOTAL}" data-width="1080" data-height="1920">
${worldHtml}
${badge}
${sceneHtml}
      <audio id="bgm" src="assets/music.wav" data-start="0" data-duration="${TOTAL}" data-track-index="2" data-volume="${BGM_BASE}" data-automation='${JSON.stringify(bgmAutomation)}'></audio>${voTag}
    </div>
    <script src="assets/vendor/gsap.min.js"></script>
    <script>
${runtimeJs}
    </script>
  </body>
</html>
`;
await writeFile(join(ROOT, 'index.html'), html, 'utf8');
console.log('index.html written:', html.length, 'bytes; duration', TOTAL, 's; scenes', scenes.length);

// ================= STORYBOARD.md =================
const rows = [];
let fi = 0;
const f = (sc, extra) => {
  fi++;
  const id = `F${pad(fi)}`;
  rows.push({ id, start: r3(sc.start), end: r3(sc.start + sc.dur), ...extra });
};
rows.push({ meta: true, id: 'F00', start: 0, end: 0, kind: 'world', title: 'Persistent world + badge', src: 'index.html#root', blueprint: 'fixed-anchor-cycle', rules: 'sine-wave-loop, ambient-glow-bloom', beat: 'Trời sao navy, trăng, dây đèn bokeh, cờ tam giác, khu phố khối hộp, quảng trường; badge logo Royal Gaming + Tờ Nhân Gear 5 Shop luôn hiển thị góc trên trái.' });
scenes.forEach((sc) => {
  if (sc.kind === 'intro') f(sc, { kind: 'intro', title: 'Intro — CÀY THUÊ BLOX FRUITS → GIÁ CHỈ TỪ 5.000₫', src: 'index.html#s-intro', blueprint: 'logo-assemble-lockup', rules: 'spring-pop-entrance, kinetic-beat-slam, particle-burst', beat: 'Panel A (0–3.25s): logo pop, billboard đen "CÀY THUÊ / BLOX FRUITS", nhân vật + bóng bay hai bên. Panel B (3.25–6.5s): billboard "GIÁ CHỈ TỪ 5.000₫", 5 chip mục KIẾM/BELI/RAID/TỘC V4/COMBO.' });
  else if (sc.kind === 'bill') f(sc, { kind: 'bill', title: `Mục ${sc.group.no} — ${sc.group.billTitle.replace('\n', ' ')}`, src: `index.html#s-${sc.id}`, blueprint: 'logo-assemble-lockup', rules: 'spring-pop-entrance, waterfall-entry', beat: `Billboard đen zoom-punch vào giữa: MỤC ${sc.group.no}/04, số ${sc.group.no} vàng, tiêu đề 2 dòng, mô tả, 5 chip icon; 2 nhân vật pop hai bên.` });
  else if (sc.kind === 'card') f(sc, { kind: 'card', title: `${sc.item.name} — ${sc.item.price}${sc.item.tag ? ' (' + sc.item.tag + ')' : ''}`, src: `index.html#s-${sc.id}`, blueprint: 'grid-card-assemble', rules: 'spring-pop-entrance, sine-wave-loop', beat: `Thẻ trắng nghiêng nhẹ: icon khối, tên dịch vụ, ${sc.item.desc ? 'ghi chú "' + sc.item.desc + '", ' : ''}tem giá vàng${sc.item.tag ? ', ribbon ' + sc.item.tag : ''}; nhân vật khối + bóng bay bên cạnh; phụ đề vàng: "${sc.item.cap}".` });
  else if (sc.kind === 'combo') f(sc, { kind: 'combo', title: 'Combo 250.000₫ — Lv Max + Sougutar + CDK + Gạt Cần + 1 Tộc V4', src: 'index.html#s-combo', blueprint: 'dataviz-countup', rules: 'spring-pop-entrance, particle-burst, sine-wave-loop', beat: 'Thẻ đen combo: tag COMBO, tiêu đề COMBO TIẾT KIỆM, 5 dòng quyền lợi tick xanh bật so le, tem giá 250.000₫ slam cực to, ribbon TIẾT KIỆM NHẤT; confetti 2 đợt; 2 nhân vật + bóng bay.' });
  else if (sc.kind === 'advice') f(sc, { kind: 'advice', title: 'Lời khuyên — người mới / ngân sách hạn chế', src: 'index.html#s-advice', blueprint: 'grid-card-assemble', rules: 'spring-pop-entrance, waterfall-entry', beat: 'Billboard LỜI KHUYÊN: NGƯỜI MỚI? NGÂN SÁCH HẠN CHẾ?; 3 thẻ gợi ý bật so le: Lấy Good 20.000₫, Beli 10M 5.000₫, Combo 250.000₫; nhân vật Luna.' });
  else if (sc.kind === 'cta') f(sc, { kind: 'cta', title: 'CTA — INBOX NGAY cho Tờ Nhân Gear 5 Shop', src: 'index.html#s-cta', blueprint: 'logo-assemble-lockup', rules: 'spring-pop-entrance, particle-burst, press-release-spring, sine-wave-loop', beat: 'Logo Royal Gaming to, chữ ROYAL GAMING vàng + Tờ Nhân Gear 5 Shop, nút vàng INBOX NGAY nhịp nhấn, 4 nhân vật vẫy tay, bóng bay, 2 đợt confetti; phụ đề CTA.' });
});

const sb = `---
workflow: general-video
flow: automation
storyboard: no
mode: autonomous
message: "${SHOP.shopName}: cày thuê Blox Fruits giá rẻ, nhanh gọn — inbox ngay"
aspect: 1080x1920
duration: ${TOTAL}s
fps: 30
style: frame.md (Roblox Night Town)
---

# STORYBOARD — Royal Gaming × Tờ Nhân Gear 5 Shop (${TOTAL}s)

Một file compositions duy nhất: \`index.html\` (root \`main\`, 1080×1920, 120s). Mỗi scene là một \`.clip\` với id \`#s-<id>\`, thời gian trong bảng dưới. Thế giới nền (trời sao, đèn, cờ, skyline, quảng trường) và badge logo là lớp cố định không có \`data-start\`.

| Frame | Thời gian | Loại | Nội dung | src |
|---|---|---|---|---|
${rows.map((r) => `| ${r.id} | ${r.start.toFixed(2)}–${r.end.toFixed(2)}s | ${r.kind} | ${String(r.title).replace(/\|/g, '/')} | \`${r.src}\` |`).join('\n')}

${rows.map((r) => `## Frame ${r.id.slice(1)} — ${r.title}

- status: built
- src: \`${r.src}\`
- kind: ${r.kind}
- time: ${r.start.toFixed(2)}–${r.end.toFixed(2)}s
- blueprint: \`${r.blueprint}\`
- rules: ${r.rules}
- beat: ${r.beat}
`).join('\n')}`;
await writeFile(join(ROOT, 'STORYBOARD.md'), sb, 'utf8');
console.log('STORYBOARD.md written:', fi, 'frames');
