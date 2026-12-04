# Cinematic Site Engine — w3sites

Cinematic Site Engine (latest fixed build, with working Generate / Apply).
Prompt → shot-by-shot blueprint with camera moves + continuity plan, live
re-theming, template presets (Beach Hotel, Mountain Tea House, Saigon
Penthouse, Coffee Roastery, Forest Retreat, Web3 Forest), and a demo site.

Deployed with Cloudflare Pages at https://w3sites.silkconcept.net.

## How it builds

The page is a single self-contained `template.html` plus 30 photographic
frames stored as base64 text in `assets-b64/` (kept as text so the site can
be pushed through text-only tooling). The Pages build runs `node build.mjs`,
which decodes the frames to binary files under `dist/assets/` and copies
the template to `dist/index.html` — the page references the images as
separate files. Images are NOT inlined as data URIs: the inlined page is
55.4 MiB and Cloudflare Pages rejects any file over 25 MiB.
