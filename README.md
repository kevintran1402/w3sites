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
which inlines the frames back into the template and writes `dist/index.html`.
