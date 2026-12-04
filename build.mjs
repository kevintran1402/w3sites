// Assembles the deployable site for Cloudflare Pages.
// Repo stores images as base64 text (assets-b64/*.txt) because the
// GitHub push path only accepts UTF-8 text files; this script inlines
// them back into template.html as data URIs, reproducing the export.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

let html = readFileSync('template.html', 'utf8');
html = html.split(`assets/img-01.webp`).join(`data:image/webp;base64,${readFileSync(`assets-b64/img-01.txt`, 'utf8').trim()}`);
html = html.split(`assets/img-02.webp`).join(`data:image/webp;base64,${readFileSync(`assets-b64/img-02.txt`, 'utf8').trim()}`);
html = html.split(`assets/img-03.webp`).join(`data:image/webp;base64,${readFileSync(`assets-b64/img-03.txt`, 'utf8').trim()}`);
html = html.split(`assets/img-04.webp`).join(`data:image/webp;base64,${readFileSync(`assets-b64/img-04.txt`, 'utf8').trim()}`);
html = html.split(`assets/img-05.jpg`).join(`data:image/jpeg;base64,${readFileSync(`assets-b64/img-05.txt`, 'utf8').trim()}`);
html = html.split(`assets/img-06.webp`).join(`data:image/webp;base64,${readFileSync(`assets-b64/img-06.txt`, 'utf8').trim()}`);
html = html.split(`assets/img-07.webp`).join(`data:image/webp;base64,${readFileSync(`assets-b64/img-07.txt`, 'utf8').trim()}`);
html = html.split(`assets/img-08.webp`).join(`data:image/webp;base64,${readFileSync(`assets-b64/img-08.txt`, 'utf8').trim()}`);
html = html.split(`assets/img-09.webp`).join(`data:image/webp;base64,${readFileSync(`assets-b64/img-09.txt`, 'utf8').trim()}`);
html = html.split(`assets/img-10.webp`).join(`data:image/webp;base64,${readFileSync(`assets-b64/img-10.txt`, 'utf8').trim()}`);
html = html.split(`assets/img-11.webp`).join(`data:image/webp;base64,${readFileSync(`assets-b64/img-11.txt`, 'utf8').trim()}`);
html = html.split(`assets/img-12.webp`).join(`data:image/webp;base64,${readFileSync(`assets-b64/img-12.txt`, 'utf8').trim()}`);
html = html.split(`assets/img-13.webp`).join(`data:image/webp;base64,${readFileSync(`assets-b64/img-13.txt`, 'utf8').trim()}`);
html = html.split(`assets/img-14.webp`).join(`data:image/webp;base64,${readFileSync(`assets-b64/img-14.txt`, 'utf8').trim()}`);
html = html.split(`assets/img-15.webp`).join(`data:image/webp;base64,${readFileSync(`assets-b64/img-15.txt`, 'utf8').trim()}`);
html = html.split(`assets/img-16.webp`).join(`data:image/webp;base64,${readFileSync(`assets-b64/img-16.txt`, 'utf8').trim()}`);
html = html.split(`assets/img-17.webp`).join(`data:image/webp;base64,${readFileSync(`assets-b64/img-17.txt`, 'utf8').trim()}`);
html = html.split(`assets/img-18.webp`).join(`data:image/webp;base64,${readFileSync(`assets-b64/img-18.txt`, 'utf8').trim()}`);
html = html.split(`assets/img-19.webp`).join(`data:image/webp;base64,${readFileSync(`assets-b64/img-19.txt`, 'utf8').trim()}`);
html = html.split(`assets/img-20.webp`).join(`data:image/webp;base64,${readFileSync(`assets-b64/img-20.txt`, 'utf8').trim()}`);
html = html.split(`assets/img-21.webp`).join(`data:image/webp;base64,${readFileSync(`assets-b64/img-21.txt`, 'utf8').trim()}`);
html = html.split(`assets/img-22.webp`).join(`data:image/webp;base64,${readFileSync(`assets-b64/img-22.txt`, 'utf8').trim()}`);
html = html.split(`assets/img-23.webp`).join(`data:image/webp;base64,${readFileSync(`assets-b64/img-23.txt`, 'utf8').trim()}`);
html = html.split(`assets/img-24.webp`).join(`data:image/webp;base64,${readFileSync(`assets-b64/img-24.txt`, 'utf8').trim()}`);
html = html.split(`assets/img-25.webp`).join(`data:image/webp;base64,${readFileSync(`assets-b64/img-25.txt`, 'utf8').trim()}`);
html = html.split(`assets/img-26.webp`).join(`data:image/webp;base64,${readFileSync(`assets-b64/img-26.txt`, 'utf8').trim()}`);
html = html.split(`assets/img-27.webp`).join(`data:image/webp;base64,${readFileSync(`assets-b64/img-27.txt`, 'utf8').trim()}`);
html = html.split(`assets/img-28.webp`).join(`data:image/webp;base64,${readFileSync(`assets-b64/img-28.txt`, 'utf8').trim()}`);
html = html.split(`assets/img-29.webp`).join(`data:image/webp;base64,${readFileSync(`assets-b64/img-29.txt`, 'utf8').trim()}`);
html = html.split(`assets/img-30.webp`).join(`data:image/webp;base64,${readFileSync(`assets-b64/img-30.txt`, 'utf8').trim()}`);
mkdirSync('dist', { recursive: true });
writeFileSync('dist/index.html', html);
console.log('built dist/index.html', html.length, 'chars');
