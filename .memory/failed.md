# Failed approaches

- 2026-12-20: `node scripts/prerender.mjs` cannot launch Puppeteer's Chrome on this Windows machine — an Application Control policy blocks `chrome.dll` (error 0x11C7). The build still succeeds and routes fall back to the SPA shell. Run prerender in CI or on an unblocked machine.
