// Assembles the deployable site for Cloudflare Pages.
// Repo stores images as base64 text (assets-b64/*.txt) because the
// GitHub push path only accepts UTF-8 text files. This script decodes
// them back to binary files under dist/assets/ and copies template.html
// to dist/index.html unchanged, so the page references the images as
// separate files (assets/img-NN.webp / img-05.jpg).
// NOTE: do NOT inline the images as data URIs — the inlined page is
// 55.4 MiB and Cloudflare Pages rejects any file over 25 MiB.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

mkdirSync('dist/assets', { recursive: true });
writeFileSync('dist/assets/img-01.webp', Buffer.from(readFileSync(`assets-b64/img-01.txt`, 'utf8').trim(), 'base64'));
writeFileSync('dist/assets/img-02.webp', Buffer.from(readFileSync(`assets-b64/img-02.txt`, 'utf8').trim(), 'base64'));
writeFileSync('dist/assets/img-03.webp', Buffer.from(readFileSync(`assets-b64/img-03.txt`, 'utf8').trim(), 'base64'));
writeFileSync('dist/assets/img-04.webp', Buffer.from(readFileSync(`assets-b64/img-04.txt`, 'utf8').trim(), 'base64'));
writeFileSync('dist/assets/img-05.jpg', Buffer.from(readFileSync(`assets-b64/img-05.txt`, 'utf8').trim(), 'base64'));
writeFileSync('dist/assets/img-06.webp', Buffer.from(readFileSync(`assets-b64/img-06.txt`, 'utf8').trim(), 'base64'));
writeFileSync('dist/assets/img-07.webp', Buffer.from(readFileSync(`assets-b64/img-07.txt`, 'utf8').trim(), 'base64'));
writeFileSync('dist/assets/img-08.webp', Buffer.from(readFileSync(`assets-b64/img-08.txt`, 'utf8').trim(), 'base64'));
writeFileSync('dist/assets/img-09.webp', Buffer.from(readFileSync(`assets-b64/img-09.txt`, 'utf8').trim(), 'base64'));
writeFileSync('dist/assets/img-10.webp', Buffer.from(readFileSync(`assets-b64/img-10.txt`, 'utf8').trim(), 'base64'));
writeFileSync('dist/assets/img-11.webp', Buffer.from(readFileSync(`assets-b64/img-11.txt`, 'utf8').trim(), 'base64'));
writeFileSync('dist/assets/img-12.webp', Buffer.from(readFileSync(`assets-b64/img-12.txt`, 'utf8').trim(), 'base64'));
writeFileSync('dist/assets/img-13.webp', Buffer.from(readFileSync(`assets-b64/img-13.txt`, 'utf8').trim(), 'base64'));
writeFileSync('dist/assets/img-14.webp', Buffer.from(readFileSync(`assets-b64/img-14.txt`, 'utf8').trim(), 'base64'));
writeFileSync('dist/assets/img-15.webp', Buffer.from(readFileSync(`assets-b64/img-15.txt`, 'utf8').trim(), 'base64'));
writeFileSync('dist/assets/img-16.webp', Buffer.from(readFileSync(`assets-b64/img-16.txt`, 'utf8').trim(), 'base64'));
writeFileSync('dist/assets/img-17.webp', Buffer.from(readFileSync(`assets-b64/img-17.txt`, 'utf8').trim(), 'base64'));
writeFileSync('dist/assets/img-18.webp', Buffer.from(readFileSync(`assets-b64/img-18.txt`, 'utf8').trim(), 'base64'));
writeFileSync('dist/assets/img-19.webp', Buffer.from(readFileSync(`assets-b64/img-19.txt`, 'utf8').trim(), 'base64'));
writeFileSync('dist/assets/img-20.webp', Buffer.from(readFileSync(`assets-b64/img-20.txt`, 'utf8').trim(), 'base64'));
writeFileSync('dist/assets/img-21.webp', Buffer.from(readFileSync(`assets-b64/img-21.txt`, 'utf8').trim(), 'base64'));
writeFileSync('dist/assets/img-22.webp', Buffer.from(readFileSync(`assets-b64/img-22.txt`, 'utf8').trim(), 'base64'));
writeFileSync('dist/assets/img-23.webp', Buffer.from(readFileSync(`assets-b64/img-23.txt`, 'utf8').trim(), 'base64'));
writeFileSync('dist/assets/img-24.webp', Buffer.from(readFileSync(`assets-b64/img-24.txt`, 'utf8').trim(), 'base64'));
writeFileSync('dist/assets/img-25.webp', Buffer.from(readFileSync(`assets-b64/img-25.txt`, 'utf8').trim(), 'base64'));
writeFileSync('dist/assets/img-26.webp', Buffer.from(readFileSync(`assets-b64/img-26.txt`, 'utf8').trim(), 'base64'));
writeFileSync('dist/assets/img-27.webp', Buffer.from(readFileSync(`assets-b64/img-27.txt`, 'utf8').trim(), 'base64'));
writeFileSync('dist/assets/img-28.webp', Buffer.from(readFileSync(`assets-b64/img-28.txt`, 'utf8').trim(), 'base64'));
writeFileSync('dist/assets/img-29.webp', Buffer.from(readFileSync(`assets-b64/img-29.txt`, 'utf8').trim(), 'base64'));
writeFileSync('dist/assets/img-30.webp', Buffer.from(readFileSync(`assets-b64/img-30.txt`, 'utf8').trim(), 'base64'));
const html = readFileSync('template.html', 'utf8');
writeFileSync('dist/index.html', html);
console.log('built dist/index.html', html.length, 'chars; 30 image files in dist/assets');
