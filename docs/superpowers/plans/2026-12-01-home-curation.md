# Home curation implementation plan

Goal: follow supplied screenshots and explicit 10/3/8/20 limits while preserving StyleMIX dark/orange design.
Architecture: reuse static data, matching, storage and cards. Group wardrobe items by outfit image; retain individual item toggles and search. Add pure presentation helpers for unique representative sampling, paging and clamped slider stops. Native select controls retain keyboard behavior, styled with clear labels/chevrons/focus. New outfits.html uses existing catalog controller with 20-item increments. Be Vietnam Pro fixes Vietnamese style headings. No new hosting or data acquisition.

- [x] Write failing behavioral tests for deduplication, balanced representative samples, pagination and slider bounds.
- [x] Implement shared presentation helpers and grouped picker (10), overall result cap (3), home gallery (8), catalog page (20 +20).
- [x] Style selectors/gallery/card actions and Vietnamese type; fix final carousel offset and accessible dots.
- [x] Verify tests, references, browser desktop/mobile/keyboard and full paging; commit/push/deploy Cloudflare.
- [x] Save release evidence in Notion. Portfolio wording remains accurate; no unrelated portfolio redesign.
