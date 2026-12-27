// Vietnamese voiceover builder for Royal Gaming × Tờ Nhân Gear 5 Shop.
// Synthesizes each line with Google Translate TTS (vi), caches the MP3s, fits each line
// into its scene slot (≤ 1.32× tempo), normalizes loudness, and writes:
//   assets/voice.wav        — 120 s mono→stereo 48 kHz 16-bit track, lines at exact scene times
//   assets/vo-spans.json    — actual [start, end] of each line for music ducking in build.mjs
// Usage: node tools/vo.mjs [--report]   (--report only fetches + prints durations, writes nothing else)
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { GROUPS, TIMING } from './data.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const FF = process.env.HYPERFRAMES_FFMPEG_PATH || 'C:\\Users\\ytbkh\\.claude\\skills\\motion-studio\\node_modules\\ffmpeg-static\\ffmpeg.exe';
const CACHE = join(ROOT, 'assets', 'vo-cache');
const SR = 48000;
const TOTAL = 120;

// ---------- schedule (mirrors build.mjs) ----------
const scenes = [];
let t = 0;
scenes.push({ kind: 'intro', start: 0, dur: TIMING.intro }); t += TIMING.intro;
GROUPS.forEach((g) => {
  scenes.push({ kind: 'bill', start: t, dur: TIMING.billboard, group: g }); t += TIMING.billboard;
  g.items.forEach((it, i) => { scenes.push({ kind: 'card', start: t, dur: TIMING.card, group: g, item: it, idx: i, n: g.items.length }); t += TIMING.card; });
});
const T_COMBO = t; t += TIMING.combo;
const T_ADV = t; t += TIMING.advice;
const T_CTA = t; t += TIMING.cta;

// ---------- voice lines ----------
// off = seconds after the scene starts; budget = max spoken length in seconds.
const BILL_VO = {
  kiem: 'Mục một: Kiếm và vật phẩm — chín lựa chọn!',
  beli: 'Mục hai: Cày tiền và Beli — bốn gói!',
  raid: 'Mục ba: Sea Event và Raid — năm dịch vụ!',
  cap: 'Mục bốn: Cày cấp và Tộc V4 — chín dịch vụ!',
};
// per-item lines, keyed by item name
const ITEM_VO = {
  'Full Vỏ': 'Full Vỏ, một trăm năm mươi nghìn, hàng hot!',
  'Lấy Good': 'Lấy Good chỉ hai mươi nghìn!',
  'Huyết Quỷ Thuật': 'Huyết Quỷ Thuật mười nghìn, chưa gồm tim!',
  'Combat V2': 'Combat V2 — ba mươi nghìn!',
  'Song Kiếm CDK': 'Song Kiếm CDK — ba mươi nghìn, best!',
  'Tam Bảo Kiếm Full': 'Tam Bảo Kiếm Full — bốn mươi nghìn!',
  'Yama/Tusita': 'Yama hay Tusita — chỉ mười nghìn!',
  'Lưỡi Hái/Gitar': 'Lưỡi Hái hay Gitar — mười lăm nghìn!',
  'Mỏ Neo/Dragon Stom/Dragon Huts': 'Mỏ Neo, Dragon Stom, Dragon Huts — ba mươi nghìn!',
  'Beli 10M': 'Beli mười triệu — chỉ năm nghìn!',
  'Beli 20M': 'Beli hai mươi triệu — mười nghìn!',
  'Beli 30M': 'Beli ba mươi triệu — mười lăm nghìn, hàng hot!',
  'Beli 40M': 'Beli bốn mươi triệu, hai mươi nghìn — giàu sụ!',
  'Raid Thường': 'Raid Thường — mười nghìn!',
  'Raid Mochi': 'Raid Mochi — hai mươi nghìn!',
  'Lôi V2': 'Lôi V2 — bốn mươi nghìn, cực cháy!',
  'Control V2': 'Control V2 một trăm năm mươi nghìn, hàng best!',
  'Kéo Tym về Tiki/Hidra': 'Kéo Tym về Tiki hoặc Hidra — hai mươi nghìn!',
  'Gạt Cần': 'Gạt Cần — hai mươi lăm nghìn!',
  'Gear 1/2/3': 'Gear một hai ba, mười lăm nghìn một Gear!',
  'Full Gear': 'Full Gear — một trăm nghìn, hàng hot!',
  'Tộc Cá': 'Tộc Cá — năm mươi nghìn!',
  'Người Máy': 'Người Máy — hai trăm nghìn, hàng khủng!',
  'Lv 1–Max': 'Lv một đến Max — chín mươi nghìn!',
  'Lv 700–Max': 'Lv bảy trăm đến Max — năm mươi nghìn!',
  'Lv 1500–Max': 'Lv một nghìn năm trăm đến Max — ba mươi nghìn!',
  'Lv 1800–3000': 'Lv một nghìn tám trăm đến ba nghìn — bảy mươi lăm nghìn!',
};

const LINES = [];
const add = (id, at, budget, text, scene) => LINES.push({ id, at: +at.toFixed(3), budget: +budget.toFixed(3), text, scene });

// intro
add('intro-1', 0.35, 2.95, 'Cày thuê Blox Fruits giá rẻ, nhanh gọn!', 'intro');
add('intro-2', 3.55, 2.85, 'Tờ Nhân Gear 5 Shop — Royal Gaming!', 'intro');
// per-line timing overrides for the long-name / transition lines
const OVERRIDE = {
  'card-kiem-9': { off: 0.04, budget: 3.08 },
  'bill-beli': { off: 0.47, budget: 2.88 },
  'card-cap-9': { off: 0.05, budget: 3.0 },
};
for (const g of GROUPS) {
  const b = scenes.find((s) => s.kind === 'bill' && s.group.id === g.id);
  const ob = OVERRIDE[`bill-${g.id}`] || {};
  add(`bill-${g.id}`, b.start + (ob.off ?? 0.3), ob.budget ?? 2.95, BILL_VO[g.id], 'bill');
  g.items.forEach((it, i) => {
    const c = scenes.find((s) => s.kind === 'card' && s.group.id === g.id && s.item === it);
    const oc = OVERRIDE[`card-${g.id}-${i + 1}`] || {};
    add(`card-${g.id}-${i + 1}`, c.start + (oc.off ?? 0.16), oc.budget ?? 2.6, ITEM_VO[it.name], 'card');
  });
}
// combo (8.5 s) — 3 lines at a shared ~1.27× pace
add('combo-1', T_COMBO + 0.4, 4.3, 'Combo Lv Max, Sougutar, CDK, Gạt Cần, Tộc V4!', 'combo');
add('combo-2', T_COMBO + 4.85, 2.45, 'Trọn gói chỉ hai trăm năm mươi nghìn — quá hời!', 'combo');
add('combo-3', T_COMBO + 7.45, 0.9, 'Inbox ngay nhé!', 'combo');
// advice (7.5 s) — one continuous line
add('advice-1', T_ADV + 0.3, 7.0, 'Người mới hay ngân sách hạn chế? Chọn Lấy Good hai mươi nghìn, Beli mười triệu năm nghìn, hoặc Combo hai trăm năm mươi nghìn!', 'advice');
// cta (7.9 s)
add('cta-1', T_CTA + 0.35, 4.05, 'Còn chần chờ gì nữa? Inbox ngay cho Tờ Nhân Gear 5 Shop!', 'cta');
add('cta-2', T_CTA + 4.6, 3.05, 'Cày nhanh, uy tín, bảo mật — inbox ngay nhé!', 'cta');

// ---------- TTS ----------
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const hash = (s) => createHash('sha1').update(s).digest('hex').slice(0, 10);

async function gtts(text) {
  if (text.length > 190) throw new Error(`line too long for a single TTS request (${text.length} chars): ${text}`);
  const url = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(text)}&tl=vi&client=tw-ob&ttsspeed=1&total=1&idx=0&textlen=${text.length}`;
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA, Referer: 'https://translate.google.com/' } });
      const ct = r.headers.get('content-type') || '';
      if (r.ok && ct.includes('audio')) return Buffer.from(await r.arrayBuffer());
      console.log(`  tts retry (${r.status} ${ct}) attempt ${attempt + 1}`);
    } catch (e) { console.log(`  tts err ${e.message} attempt ${attempt + 1}`); }
    await sleep(700 * (attempt + 1));
  }
  throw new Error('TTS failed: ' + text);
}

async function getLine(line) {
  const key = hash(line.text);
  const mp3 = join(CACHE, `${key}.mp3`);
  const txt = join(CACHE, `${key}.txt`);
  let cached = false;
  if (existsSync(mp3) && existsSync(txt) && (await readFile(txt, 'utf8')) === line.text) cached = true;
  if (!cached) {
    await mkdir(CACHE, { recursive: true });
    const buf = await gtts(line.text);
    await writeFile(mp3, buf);
    await writeFile(txt, line.text, 'utf8');
    await sleep(320);
  }
  return { mp3, cached };
}

// decode mp3 → Float32Array @ 48k mono, with optional atempo
function decode(mp3, tempo = 1) {
  const af = tempo !== 1 ? `atempo=${tempo},highpass=f=85` : 'highpass=f=85';
  const buf = execFileSync(FF, ['-v', 'error', '-i', mp3, '-af', af, '-ar', String(SR), '-ac', '1', '-f', 'f32le', 'pipe:1'], { maxBuffer: 1 << 28 });
  return new Float32Array(buf.buffer, buf.byteOffset, Math.floor(buf.byteLength / 4));
}
function trimSilence(x, thr = 0.012) {
  let a = 0, b = x.length - 1;
  while (a < b && Math.abs(x[a]) < thr) a++;
  while (b > a && Math.abs(x[b]) < thr) b--;
  a = Math.max(0, a - Math.round(0.012 * SR));
  b = Math.min(x.length - 1, b + Math.round(0.07 * SR));
  return x.subarray(a, b + 1);
}

const report = process.argv.includes('--report');
const out = [];
let problem = 0;
for (const line of LINES) {
  const { mp3, cached } = await getLine(line);
  const raw = trimSilence(decode(mp3, 1));
  const d0 = raw.length / SR;
  const tempo = Math.max(1, Math.min(1.33, Math.round((d0 / line.budget) * 1000) / 1000));
  const d1 = d0 / tempo;
  const over = d0 / line.budget > 1.33;
  if (over) problem++;
  out.push({ ...line, mp3, d0, tempo, d1, over, cached });
  console.log(`${over ? '!!' : '  '} ${line.id.padEnd(13)} at ${line.at.toFixed(2).padStart(6)}  raw ${d0.toFixed(2)}s  budget ${line.budget.toFixed(2)}  tempo ${tempo.toFixed(3)}  → end ${(line.at + Math.min(1.33, tempo) * 0 + d1).toFixed(2)}  ${cached ? '(cache)' : '(new)'}  | ${line.text}`);
}
console.log(`\n${LINES.length} lines; ${out.filter((l) => l.over).length} over budget (>1.33×); total voice ${out.reduce((s, l) => s + l.d1, 0).toFixed(1)} s of ${TOTAL} s`);
if (report) process.exit(problem ? 2 : 0);
if (problem) { console.error('Fix over-budget lines (shorten text or move start) and re-run.'); process.exit(2); }

// ---------- assemble voice track ----------
const master = new Float32Array(TOTAL * SR);
const spans = [];
const TARGET_RMS = Math.pow(10, -18.5 / 20);
for (const l of out) {
  const y = decode(l.mp3, l.tempo);
  // trim after tempo
  let a = 0, b = y.length - 1;
  while (a < b && Math.abs(y[a]) < 0.01) a++;
  while (b > a && Math.abs(y[b]) < 0.01) b--;
  const clip = y.slice(a, Math.min(y.length, b + Math.round(0.05 * SR)));
  // loudness normalize by RMS
  let sum = 0;
  for (let i = 0; i < clip.length; i++) sum += clip[i] * clip[i];
  const rms = Math.sqrt(sum / clip.length) || 0.1;
  const gain = TARGET_RMS / rms;
  // soft limiter at 0.92
  const lim = 0.92;
  for (let i = 0; i < clip.length; i++) {
    let v = clip[i] * gain;
    if (v > lim) v = lim + (1 - lim) * Math.tanh((v - lim) / (1 - lim));
    if (v < -lim) v = -lim - (1 - lim) * Math.tanh((-v - lim) / (1 - lim));
    clip[i] = v;
  }
  // 8 ms fades
  const f = Math.round(0.008 * SR);
  for (let i = 0; i < f && i < clip.length; i++) { clip[i] *= i / f; clip[clip.length - 1 - i] *= i / f; }
  const start = Math.round(l.at * SR);
  if (start + clip.length > master.length) throw new Error(`line ${l.id} runs past ${TOTAL}s`);
  for (let i = 0; i < clip.length; i++) master[start + i] += clip[i];
  const end = (start + clip.length) / SR;
  spans.push({ id: l.id, start: l.at, end: +end.toFixed(3), tempo: l.tempo, dur: +(clip.length / SR).toFixed(3), text: l.text });
  console.log(`mix ${l.id.padEnd(13)} ${l.at.toFixed(2)} → ${end.toFixed(2)} (${(clip.length / SR).toFixed(2)}s)`);
}

// overlap check between consecutive spans
for (let i = 1; i < spans.length; i++) {
  if (spans[i].start < spans[i - 1].end - 0.02) console.log(`  note: ${spans[i - 1].id} ends ${spans[i - 1].end} overlaps ${spans[i].id} start ${spans[i].start}`);
}

// write 16-bit stereo WAV
const wav = Buffer.alloc(44 + master.length * 4);
wav.write('RIFF', 0); wav.writeUInt32LE(36 + master.length * 4, 4); wav.write('WAVE', 8);
wav.write('fmt ', 12); wav.writeUInt32LE(16, 16); wav.writeUInt16LE(1, 20); wav.writeUInt16LE(2, 22);
wav.writeUInt32LE(SR, 24); wav.writeUInt32LE(SR * 4, 28); wav.writeUInt16LE(4, 32); wav.writeUInt16LE(16, 34);
wav.write('data', 36); wav.writeUInt32LE(master.length * 4, 40);
for (let i = 0; i < master.length; i++) {
  const s = Math.max(-1, Math.min(1, master[i]));
  const v = Math.round(s * 32767);
  wav.writeInt16LE(v, 44 + i * 4);
  wav.writeInt16LE(v, 44 + i * 4 + 2);
}
await writeFile(join(ROOT, 'assets', 'voice.wav'), wav);
await writeFile(join(ROOT, 'assets', 'vo-spans.json'), JSON.stringify({ voice: 'Google Translate TTS (vi-VN, nữ)', total: TOTAL, spans }, null, 1), 'utf8');
await writeFile(join(ROOT, 'VO-SCRIPT.md'), '# Kịch bản giọng đọc (voiceover) — 120s\n\n| # | Thời gian | Câu đọc |\n|---|---|---|\n' + spans.map((s, i) => `| ${i + 1} | ${s.start.toFixed(2)}–${s.end.toFixed(2)}s | ${s.text} |`).join('\n') + '\n', 'utf8');
console.log(`voice.wav written (${(wav.length / 1e6).toFixed(1)} MB), ${spans.length} lines`);
