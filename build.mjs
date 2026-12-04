// Assembles the deployable site for Cloudflare Pages.
// Repo stores images as base64 text (assets-b64/*.txt) because the
// GitHub push path only accepts UTF-8 text files. This script decodes
// them back to binary files under dist/assets/ and copies template.html
// to dist/index.html unchanged, so the page references the images as
// separate files (assets/img-NN.webp / img-05.jpg).
// NOTE: do NOT inline the images as data URIs — the inlined page is
// 55.4 MiB and Cloudflare Pages rejects any file over 25 MiB.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const ext = (n) => (n === 5 ? 'jpg' : 'webp');
mkdirSync('dist/assets', { recursive: true });
for (let i = 1; i <= 30; i++) {
  const n = String(i).padStart(2, '0');
  const b64 = readFileSync(`assets-b64/img-${n}.txt`, 'utf8').trim();
  writeFileSync(`dist/assets/img-${n}.${ext(i)}`, Buffer.from(b64, 'base64'));
}
const html = readFileSync('template.html', 'utf8');
writeFileSync('dist/index.html', html);
console.log('built dist/index.html', html.length, 'chars; 30 image files in dist/assets');
