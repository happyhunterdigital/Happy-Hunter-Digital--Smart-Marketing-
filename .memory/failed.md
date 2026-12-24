# Failed approaches

- 2026-12-20: Puppeteer's bundled Chrome cannot launch on this Windows machine — an Application Control policy blocks `chrome.dll` (error 0x11C7). Use the installed system Chrome instead (see worked.md).
- 2026-12-24: performAudit put a Gemini call on the critical path and returned HTTP 500 `AI API Error: 402` when Gemini billing/quota failed; any single upstream failure killed the whole report. Also the audit form never collected a City/Location field while the backend required `tableCity`.
