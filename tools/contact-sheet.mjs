// Builds contact sheets (5x4) from the rendered MP4 at chosen story moments.
// Usage: node tools/contact-sheet.mjs [path-to-mp4]
import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync, readdirSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const FF = process.env.HYPERFRAMES_FFMPEG_PATH || 'ffmpeg';
const mp4 = resolve(process.argv[2] || join(ROOT, 'renders', 'royal-gaming-cay-thue-120s.mp4'));
const tmp = join(process.env.TEMP || ROOT, 'rg-contact-frames');
const outDir = join(ROOT, 'renders');
mkdirSync(outDir, { recursive: true });
rmSync(tmp, { recursive: true, force: true });
mkdirSync(tmp, { recursive: true });

const TIMES = [
  1.8, 4.9,                      // intro A, B
  8.2,                           // bill kiếm
  11.4, 14.2, 17.0, 19.8, 22.6, 25.4, 28.2, 31.0, 33.8, // cards kiếm
  36.9,                          // bill beli
  40.1, 42.9, 45.7, 48.5,        // cards beli
  51.6,                          // bill raid
  54.8, 57.6, 60.4, 63.2, 66.0,  // cards raid
  69.1,                          // bill cap
  72.3, 75.1, 77.9, 80.7, 83.5, 86.3, 89.1, 91.9, 94.7, // cards cap
  98.5, 102.6,                   // combo
  107.0, 110.5,                  // advice
  114.6, 118.4,                  // cta
];

TIMES.forEach((t, i) => {
  const name = join(tmp, `f-${String(i).padStart(3, '0')}.jpg`);
  execFileSync(FF, ['-y', '-loglevel', 'error', '-ss', String(t), '-i', mp4, '-frames:v', '1', '-vf', 'scale=432:768', '-q:v', '3', name]);
});
console.log('extracted', TIMES.length, 'frames');

// tile 5x4 per sheet
const perSheet = 20;
let sheet = 0;
for (let start = 0; start < TIMES.length; start += perSheet) {
  sheet++;
  // build a sequential temp dir for this sheet
  const sub = join(tmp, `sheet-${sheet}`);
  mkdirSync(sub, { recursive: true });
  for (let k = 0; k < perSheet && start + k < TIMES.length; k++) {
    const src = join(tmp, `f-${String(start + k).padStart(3, '0')}.jpg`);
    execFileSync(FF, ['-y', '-loglevel', 'error', '-i', src, join(sub, `s-${String(k).padStart(3, '0')}.jpg`)]);
  }
  const out = join(outDir, `contact-sheet-${sheet}.jpg`);
  execFileSync(FF, ['-y', '-loglevel', 'error', '-framerate', '1', '-i', join(sub, 's-%03d.jpg'), '-vf', 'tile=5x4:padding=6:margin=6:color=0x0b1026', '-frames:v', '1', '-q:v', '3', out]);
  console.log('sheet', sheet, '→', out);
}
