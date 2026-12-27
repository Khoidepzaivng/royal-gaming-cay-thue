// Downloads Baloo 2 + Be Vietnam Pro (Vietnamese + Latin subsets) into assets/fonts
// and writes assets/fonts/fonts.css with local @font-face rules.
import { mkdir, writeFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'assets', 'fonts');
await mkdir(OUT, { recursive: true });

const cssUrl =
  'https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Be+Vietnam+Pro:wght@500;600;700&display=swap';
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';

console.log('fetching css…');
const res = await fetch(cssUrl, { headers: { 'User-Agent': UA } });
if (!res.ok) throw new Error(`css http ${res.status}`);
let css = await res.text();
console.log('css bytes', css.length);

// split into (comment subset) + @font-face blocks
const blocks = [];
const re = /\/\*\s*([a-z0-9-]+)\s*\*\/\s*(@font-face\s*\{[^}]*\})/gi;
let m;
while ((m = re.exec(css))) blocks.push({ subset: m[1], body: m[2] });
if (!blocks.length) throw new Error('no @font-face blocks parsed');

const outBlocks = [];
let n = 0;
for (const b of blocks) {
  if (/devanagari/i.test(b.subset)) continue; // not needed for Vietnamese
  const fam = /font-family:\s*'([^']+)'/.exec(b.body)?.[1] ?? 'font';
  const wght = /font-weight:\s*(\d+)/.exec(b.body)?.[1] ?? '400';
  const url = /url\((https:[^)]+)\)/.exec(b.body)?.[1];
  if (!url) continue;
  const slug = `${fam.toLowerCase().replace(/\s+/g, '-')}-${wght}-${b.subset}.woff2`;
  const buf = Buffer.from(await (await fetch(url, { headers: { 'User-Agent': UA } })).arrayBuffer());
  await writeFile(join(OUT, slug), buf);
  n++;
  outBlocks.push(`/* ${fam} ${wght} ${b.subset} */\n` + b.body.replace(url, `./${slug}`));
  console.log('  saved', slug, buf.length);
}
await writeFile(join(OUT, 'fonts.css'), outBlocks.join('\n') + '\n');
console.log('done. files:', n);
