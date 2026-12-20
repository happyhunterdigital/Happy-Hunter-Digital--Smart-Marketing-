# What worked

- 2026-12-20: Prerender on this Windows machine works by pointing Puppeteer at system Chrome: `$env:PUPPETEER_EXECUTABLE_PATH='C:\Program Files\Google\Chrome\Application\chrome.exe'; node scripts/prerender.mjs` (30/30 routes).
- 2026-12-20: Consent-audit false positive on server-only Firebase Functions code fixed by treating `functions/` as a server path in `scripts/consent-audit.mjs`. `node scripts/consent-audit.mjs` now passes.
- 2026-12-20: Cloudinary delivery transforms (`f_auto,q_auto,c_limit,w_1600`) added to image URLs in `src/**/*.tsx`, excluding SVGs and social-share images.
