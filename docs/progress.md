# SDD ledger — plan: docs/implementation-plan.md

Base: af034f120214650a91efae1ae186f76fe32649e2

Pre-flight: task 3 produces normalized catalog/template data consumed by task 4 matcher and task 5 picker; use selectedItemIds and templateId consistently. Task 6 owns storage consumed by global favorites and picker. Task 2 owns current catalog rendering.

Ruling: Work in a fresh dedicated clone on a feature branch instead of another worktree — project mirror has no Git repo and this clone isolates production — cost if wrong: separate checkout must be synchronized explicitly at release.

Ruling: Native execution with per-step verification and final independent review — user requested careful review at every step, no separate implementer needed — cost if wrong: per-step review shares author's context until final review.

Task 1: inspected baseline and original UI at 360×800 and 1280×800, server 8017, Node v22.23.4. No baseline automated test suite exists. Original branch clean before documentation copy.

Ruling: New templates use original vector clothing illustrations rather than unverified third-party photos — supports self-contained preview without claiming image rights — cost if wrong: illustrations are less realistic than model photography. Existing images remain subject to a production rights audit.
Task 2: complete — 3/3 regression tests PASS after RED; browser black + trang returned 0 and clear conditions. Hot Hits removed, old URL redirects to library. Favorites change events added; full persistence/UI review follows task 6.
Task 3: complete — 24 templates, 21 catalog items, original SVG sources; 4 data tests RED-to-GREEN. Image files and normalized references checked.
Task 4 matcher: complete — 8 matching tests RED-to-GREEN; exact, substitutions, missing, one-piece and unrelated/unknown selections checked.
Tasks 5-6: complete — 23/23 tests PASS. Browser one shirt -> missing items; full work outfit -> ready; save -> reload -> remove immediately -> count 0. Mobile 360 and desktop 1280 screenshots reviewed; no horizontal overflow at 360. Modal instructions and focus restore checked.

Task 7: complete — independent review found 5 Important issues; all addressed in one regression fix pass, RED→GREEN. Final suite 31/31; 7 pages/156 local refs/0 errors. Detailed findings/disposition in docs/final-review.md.

Final: fixed same-document transition — same-document fragment regression RED→GREEN.
Final: fixed dead catalog searches and duplicate unsafe favorites handler — HTML wiring/inline storage regressions RED→GREEN; browser search verified.
Final: fixed storage fallback lost on document change — cross-document/session/stale-local/page-only regressions RED→GREEN; fully blocked browser dialog verified.
Final: fixed missing editorial alternatives in detail — describeAlternatives regression RED→GREEN; browser empty-wardrobe detail verified.
Final: fixed misleading filter placement — gallery adjacency regression RED→GREEN.

Final: minor (deferred): support page native cursor and empty-favorites feedback.
Final: minor (deferred): filter chip DOM construction for arbitrary imported colors (no current public arbitrary input).

Final: Ruling: third-party image licensing was outside reviewer scope — retain existing external photos only for review and require owner confirmation before public release — cost if wrong: public release remains pending or old photos need replacement.
Final: Ruling: physical-device validation was outside reviewer scope — browser checks at 360/1280 satisfy current responsive evidence, do not claim actual device coverage — cost if wrong: device-specific bugs may remain.
Final: Ruling: production behavior was outside reviewer scope — provide isolated local preview and runtime archive, do not claim deployment — cost if wrong: public hosting must still be verified at release.

Task 8: preview/package complete — scripts/package-preview.py creates a runtime-only ZIP with 71 site files plus README, CRC verified, hashes in output/stylemix/release-manifest.json. Public release pending integration choice and original image-source confirmation. Preview server 8017 retained deliberately for user review; disposable QA servers stopped at handoff.

## Nâng cấp ảnh thật — kiểm tra trước phát hành
Yêu cầu mới thay thế lựa chọn SVG của bản duyệt: 12 ảnh Pinterest toàn thân, 17 món, quần → áo → áo khoác, màu → loại. Không nhóm phụ kiện/giày. Giữ nền tối/cam, bố cục và hero, đổi tên StyleMIX; ảnh mới thay dữ liệu đang dùng.
Admin CLIP cục bộ đã chạy trên browser: ảnh quần đen trả 5 nhãn ứng viên; sửa chọn quần tây đen và duyệt thành công 1 bản ghi. Không tự xuất bản; xuất JSON bàn giao cùng ảnh. Ảnh mới phải có nguồn, xác nhận toàn thân và nhãn đã duyệt.
Review độc lập phát hiện 3 Important: sai nhãn áo xám/thiếu áo trong, màu home chỉ xét món đầu, modal cắt ảnh. Đã sửa; hồi quy FAIL→PASS, suite 47/47, static 9 HTML/169 refs/0 lỗi. Đã kiểm tra mobile360 không tràn ngang và desktop1280, quần jeans xanh riêng trả 5 bộ còn thiếu áo. Giữ server8017 phục vụ kiểm tra.
Người dùng đã yêu cầu merge main, push repo cũ và deploy trực tiếp; lựa chọn chờ duyệt trước đây không còn áp dụng. Giới hạn quyền ảnh được ghi rõ nguồn, chưa xác minh giấy phép; không khẳng định ảnh thuộc sở hữu StyleMIX.

## Nam/Nữ và phong cách — kiểm tra bản phát hành

60 outfit toàn thân: 30 Nam, 30 Nữ; 60 hash ảnh và 60 tổ hợp món phân biệt. Catalog 68 món bao gồm 4 món tương thích dữ liệu cũ. 5 phong cách; giao diện bỏ nhóm danh mục áo/quần/áo khoác và link nguồn ảnh. Các phát hiện review về matcher Dạo phố, chuyển ID cũ, schema admin và ảnh cắt chân đã sửa; thêm hồi quy FAIL → PASS. Không gọi đây là reviewer tái duyệt.

Browser: Nam/Nữ hiển thị 30 bộ mỗi bên; kết hợp phong cách/từ khóa/màu hoạt động. Chọn Nam + Dạo phố + áo khoác nâu + áo thun xám + quần dài đen có 1 bộ Có thể mặc ngay; lưu và bỏ yêu thích hoạt động. Admin mở men-05, duyệt Nam/Công sở/áo dài tay/đỏ rượu, danh sách có 1 bản ghi và nút xuất được bật. Mobile 360×800 không tràn ngang. Các nguồn có cả hình phong cách AI; không khẳng định tất cả ảnh là ảnh chụp thật hoặc đã xác minh giấy phép.

Xác minh cuối: 69/69 tests PASS; 11 HTML, 150 tham chiếu nội bộ, 0 lỗi; toàn bộ JS qua node --check.

## Cloudflare production đã xác minh

Runtime commit 09bb779f8732791688ec2bb5ffd520921f345f5d đã push main repo gốc; Cloudflare release https://d3784d75.stylemix.pages.dev, production https://stylemix.pages.dev/. Đối chiếu 88 file production đúng byte, gồm đủ 60 ảnh và 5 file hai portfolio. Browser production: Nam 30 bộ, lọc Dạo phố, modal ảnh trọn khung và 0 link nguồn.

Portfolio My-Portfolio main a555660, release https://00efd219.my-portfolio-aez.pages.dev; Portfolio-Services main c8c8c8d, release https://f1171037.duc-minh-services.pages.dev. Cả hai đã push và deploy thành công, giới thiệu chức năng thay vì nguồn dữ liệu. Notion project journal đã cập nhật trạng thái và bằng chứng phát hành: https://app.notion.com/p/42332987e493819e9cbcc94465486c22.

## Chỉnh UI trang chủ theo ảnh — 01/12/2026

Bộ chọn gom món theo một ảnh bộ phối, 10 ảnh khác nhau, vẫn có nút chọn riêng từng món và tìm kiếm. Kết quả tối đa 3 bộ trên toàn bộ nhóm, ưu tiên mặc ngay rồi thay thế/thiếu. Gallery trang chủ 8 mẫu Nam/Nữ, trang outfits.html tải 20 rồi +20 đến60 và ẩn nút khi hết. Lọc theo màu/từ khóa được chuyển từ trang chủ.

Áp dụng ui-ux-pro-max: truy vấn keyboard focus (Web) và Vietnamese Friendly typography; giữ native select với màu tối, chevron cam và focus. Dùng Be Vietnam Pro cho khu vực tham khảo, style và CTA. Slider bỏ tự chạy, dots là nút có tên và aria-pressed; 3 điểm dừng desktop thay 4, giới hạn offset theo kích thước viewport.

Xác minh: 73/73 Node tests PASS, 12 HTML/181 tham chiếu/0 lỗi, JS syntax hợp lệ. Browser desktop: picker10/10 ảnh unique, kết quả3, gallery8; tìm quần short navy còn1thẻ, chọn riêng được; thư viện20→40→60 rồi ẩn nút. Slider cuối chạm cạnh viewport, không ô trống. Mobile375×812: sửa các ô chọn xếp hàng, không chồng nhau hoặc tràn ngang; gallery20 bộ. Focus native select hiển thị rõ.

Phát hành UI: runtime commit e9b22e3484e45fd0eb73ae0e97814ce363815a2c đã push main; Cloudflare release https://d42bd262.stylemix.pages.dev, production https://stylemix.pages.dev/. 152/152 file runtime khớp byte khi đối chiếu production. Browser production xác nhận picker10 unique/3results/8gallery và trang mới20→40. Notion journal đã cập nhật metrics, quyết định thiết kế và link bằng chứng.
