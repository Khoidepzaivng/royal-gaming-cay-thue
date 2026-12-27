// Verifies that every required service name, price, tag and note appears verbatim in index.html.
import { readFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const html = await readFile(join(ROOT, 'index.html'), 'utf8');
const decoded = html.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"');

const SPEC = [
  // Sword / Vật phẩm & Kiếm (9)
  ['Full Vỏ', '150.000₫', 'HOT'],
  ['Lấy Good', '20.000₫'],
  ['Huyết Quỷ Thuật', '10.000₫', '', 'Chưa gồm tim'],
  ['Combat V2', '30.000₫'],
  ['Song Kiếm CDK', '30.000₫', 'BEST'],
  ['Tam Bảo Kiếm Full', '40.000₫'],
  ['Yama/Tusita', '10.000₫'],
  ['Lưỡi Hái/Gitar', '15.000₫'],
  ['Mỏ Neo/Dragon Stom/Dragon Huts', '30.000₫', '', 'Chọn 1 món, ghi chú khi đặt'],
  // Cày tiền & Beli (4)
  ['10M', '5.000₫', '', '', 'Beli 10M'],
  ['20M', '10.000₫', '', '', 'Beli 20M'],
  ['30M', '15.000₫', 'HOT', '', 'Beli 30M'],
  ['40M', '20.000₫', '', '', 'Beli 40M'],
  // Sea Event & Raid (5)
  ['Raid Thường', '10.000₫'],
  ['Raid Mochi', '20.000₫'],
  ['Lôi V2', '40.000₫'],
  ['Control V2', '150.000₫', 'BEST'],
  ['Kéo Tym về Tiki/Hidra', '20.000₫'],
  // Cày cấp & Tộc V4 (9)
  ['Gạt Cần', '25.000₫'],
  ['Gear 1/2/3', '15.000₫', '', 'Mỗi Gear'],
  ['Full Gear', '100.000₫', 'HOT'],
  ['Tộc Cá', '50.000₫'],
  ['Người Máy', '200.000₫'],
  ['Lv 1–Max', '90.000₫'],
  ['Lv 700–Max', '50.000₫'],
  ['Lv 1500–Max', '30.000₫'],
  ['Lv 1800–3000', '75.000₫'],
  // Combo
  ['COMBO', '250.000₫', 'Lv Max + Sougutar + CDK + Gạt Cần + 1 Tộc V4'],
];

let bad = 0;
for (const row of SPEC) {
  const [name, price, ...rest] = row;
  const must = [name, price, ...rest.filter(Boolean)];
  const miss = must.filter((s) => !decoded.includes(s));
  if (miss.length) { bad++; console.log('MISSING:', row.join(' | '), '→', miss.join(', ')); }
}
// Count scene clips & service-card scenes
const cards = (html.match(/data-kind="card"/g) || []).length;
const bills = (html.match(/data-kind="bill"/g) || []).length;
const dur = html.match(/data-composition-id="main"[^>]*data-duration="([\d.]+)"/);
const audio = /<audio[^>]*>/.exec(html)?.[0] || '';
console.log('service card scenes:', cards, '| billboards:', bills, '| root duration:', dur?.[1]);
console.log('audio tag ok:', /id="bgm"/.test(audio) && /assets\/music\.wav/.test(audio) && /data-automation/.test(audio));
const voTag = /<audio id="vo"[^>]*>/.exec(html)?.[0] || '';
console.log('voiceover tag ok:', /assets\/voice\.wav/.test(voTag) && /data-start="0"/.test(voTag) && /data-duration="120"/.test(voTag));
const auto = JSON.parse(/id="bgm"[^>]*data-automation='([^']+)'/.exec(html)?.[1] || '{"lanes":[{"points":[]}]}');
console.log('bgm ducking points:', auto.lanes[0].points.length);
console.log('contact info absent (no fake link/hotline):', !/https?:\/\/(?!cdn|www\.w3)/.test(html.replace(/<script[\s\S]*?<\/script>/g, '')));
console.log('forbidden watermark present:', decoded.includes('ViralExplainers'));
console.log(bad === 0 ? 'ALL SPEC ITEMS VERBATIM: OK' : `FAILED: ${bad} item(s)`);
