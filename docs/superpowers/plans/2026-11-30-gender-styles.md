# Nam/Nữ và phong cách — Implementation Plan

> For agentic workers: use executing-plans for sequential work and dispatching-parallel-agents for independent domains.

Goal: 30 outfit men +30women, full-body image sources, Nam/Nữ pages with styles replacing garment-category navigation.
Architecture: retain static HTML/CSS/JS dark/orange layout. outfit-templates.json remains authoritative and adds audience and styleIds; keep requiredSlots, items and instructions for matching. Styles use work/school/social/street/presentation, matching existing occasion names. Source acquisition and UI edits are independent; final data integration and review sequential.
Tech: buildless HTML, CSS, JS, JSON, Node tests, Python data checks.
Spec: docs/gender-style-design.md

- [x] Source audit root: candidate manifests outside runtime, download known observed URLs, visually approve whole person/shoes, remove duplicate photos/outfits; record actual totals, never fake60.
- [x] Taxonomy agent: assets/js/style-taxonomy.js exposes StyleMixStyles.styles and filterOutfits(items,{audience,style,query,color}); Node tests RED→GREEN for intersections/multistyle/unknown/legacy data. Allowed files module+tests only.
- [x] UI agent: new nam.html/nu.html cloned existing page layout, pages.js loads outfit-templates.json then audience filter and style filter; labels work Công sở, school Đi học, social Đi chơi, street Dạo phố, presentation Thuyết trình/phỏng vấn. Nav/footer removes garment pages; old ao/quan/ao-khoac redirect to nam.html. Public UI and runtime JSON omit image source URLs, following the updated user request. Own root HTML, pages.js/global.js/wardrobe.css and own regression test.
- [x] Root integration: curated metadata audience/styleIds and item mappings, home data updated, picker remains choose-existing-clothing functionality internally but garments no longer primary site navigation. Add street to occasion validation. Preserve favorites/storage compatibility.
- [x] Final independent review after integration; test suite/static URLs/browser mobile+desktop, exact30/30 assets and actual provenance, no cropped images. Document unresolved source shortages honestly.
- [ ] Save evidence in Notion if connected, push original repo main, deploy Cloudflare stylemix.pages.dev. Update portfolio counts/details if changed; no host migration.
