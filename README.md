# StyleMIX - Outfit Styling Website

Thư viện phối đồ cơ bản cho học sinh, sinh viên và dân công sở. Chọn hoàn cảnh và những món đang có để tìm bộ mẫu, đọc hướng dẫn và lưu lại.

**Demo:** https://stylemix.pages.dev/

## Chức năng
- 60 outfit toàn thân: 30 Nam và 30 Nữ; 68 món cơ bản để đối chiếu tủ đồ.
- Lọc theo Công sở, Đi học, Đi chơi, Dạo phố và Thuyết trình/phỏng vấn; kết hợp từ khóa và màu.
- Chọn riêng một món hoặc nhiều món đang có để tìm bộ phối, xem phần còn thiếu và phương án thay thế.
- Bộ chọn hiển thị 10 ảnh bộ phối khác nhau; chọn riêng từng món qua nút dưới ảnh, tìm kiếm để xem món khác.
- Gợi ý tối đa 3 bộ; trang chủ có 8 outfit tham khảo, nút Hiển thị thêm mở `outfits.html` với 20 bộ và tải thêm 20 mỗi lần.
- Xem hướng dẫn mặc, lưu/bỏ yêu thích và ghi nhớ lựa chọn trên trình duyệt.
- Giữ thiết kế tối/cam; Hot Hits đã bỏ. Các URL danh mục áo/quần/áo khoác cũ chuyển tới thư viện Nam.

## Công nghệ
HTML, CSS, JavaScript; dữ liệu JSON và localStorage.

## Chạy local

Cần Python 3. Tại thư mục gốc repo, chạy:

```powershell
python -m http.server 8000
```

Mở http://localhost:8000/. Không cần npm hoặc bước build. Dùng HTTP server thay vì mở trực tiếp file HTML vì trang có tải dữ liệu/thành phần bằng `fetch`.

## Cấu trúc
- `index.html`: trang chủ; `nam.html`, `nu.html`: thư viện theo phong cách.
- `yeu-thich.html`: danh sách yêu thích; `thong-tin.html`: hướng dẫn, liên hệ và lưu dữ liệu.
- `hot_hits.html`: chỉ là chuyển hướng tương thích, không còn chức năng Hot Hits.
- `assets/data/`: dữ liệu danh mục JSON.
- `assets/js/global.js`: modal, yêu thích, điều hướng và tương tác dùng chung.
- `assets/js/pages.js`: nạp dữ liệu, tìm kiếm và hiển thị theo trang.
- `assets/js/home.js`: tương tác trang chủ.
- `assets/js/outfit-data.js`, `outfit-matcher.js`, `outfit-picker.js`, `outfit-storage.js`: dữ liệu, ghép mẫu, chọn đồ và lưu cục bộ.
- `assets/illustrations/`: minh họa món, bộ phối và ảnh chia sẻ do dự án tạo.
- `docs/design.md`, `docs/implementation-plan.md`, `docs/progress.md`, `docs/qa-results.md`: thiết kế, kế hoạch và bằng chứng kiểm tra.

## Kiểm tra tự động

Cần Node 22+ và Python 3; không cần cài npm package.

```powershell
node --test
python scripts/check-static.py
```

## Kiểm tra thủ công
1. Mở từng danh mục, nhập một tên hoặc màu có trong dữ liệu.
2. Mở modal một món, lưu yêu thích và kiểm tra số lượng trên điều hướng.
3. Vào trang yêu thích, tải lại trang rồi bỏ một món khỏi danh sách.
4. Thử từ khóa không có kết quả và giao diện mobile.
5. Chọn Nam + Dạo phố, thêm Áo khoác nâu, Áo thun xám và Quần dài đen: xuất hiện bộ có thể mặc ngay.
6. Thử đóng modal bằng Escape, dùng Tab/Shift+Tab và tải lại lựa chọn.

## Chuẩn bị ảnh quản trị
Mở `admin.html`, chọn ảnh máy hoặc ảnh thư viện. Chọn Nam/Nữ và ít nhất một phong cách, rồi duyệt từng món. Chọn nhóm quần → áo → áo khoác; dùng Phân tích để nhận gợi ý loại/màu, hoặc nhập tay. CLIP chạy cục bộ, lần đầu tải mô hình hơn 100 MB; nhãn phải được kiểm tra và duyệt. Không suy luận chất liệu từ ảnh.

Xuất JSON đã duyệt trước khi đóng trang; bàn giao JSON cùng file ảnh gốc. Người duy trì sao chép ảnh vào `assets/photos`, chuẩn hóa manifest riêng theo cấu trúc import của `scripts/build-style-library.py`, rồi chạy `python scripts/build-style-library.py <manifest-riêng.json>` và kiểm thử trước khi commit/deploy. Công cụ quản trị không ghi trực tiếp vào website công khai và không lưu phiên lên server.

## Phạm vi và giới hạn
Dữ liệu tĩnh; không có tài khoản, đồng bộ server, mua hàng hoặc AI sinh bộ mới. Lựa chọn/yêu thích lưu trong trình duyệt; khi storage bị chặn có chế độ dự phòng và thông báo. Không hiển thị link nguồn ảnh trên sản phẩm; thông tin tuyển chọn nằm trong hồ sơ nhập riêng. Gợi ý nhận diện có thể sai, cần duyệt lại. Bộ ảnh toàn thân đã được đối chiếu bằng mắt; trang hỗ trợ năm phong cách, có nhắc quy định trường/công sở.
