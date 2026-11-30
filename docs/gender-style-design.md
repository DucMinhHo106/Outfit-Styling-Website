# StyleMIX — Nam/Nữ và phong cách

Yêu cầu: tuyển 30 outfit nam +30outfit nữ từ https://www.instagram.com/order.hl/ và https://www.pinterest.com/outfitly_hub/_created/. Ưu tiên ảnh toàn thân, không phụ kiện rời, ảnh ghép hoặc nhiều biến thể của cùng một bộ để làm đủ số.

Đề xuất: điều hướng Phối đồ / Nam / Nữ / Yêu thích. Trong Nam/Nữ, lọc phong cách Công sở, Đi học, Đi chơi, Dạo phố, Thuyết trình/phỏng vấn; mỗi bộ có thể nhiều nhãn. Giữ thiết kế tối/cam hiện tại và chức năng chọn một món để tìm bộ còn thiếu. Bỏ các trang danh mục áo/quần/áo khoác khỏi điều hướng; URL cũ chuyển về thư viện mới. Loại/màu từng món vẫn có thể là metadata phục vụ ghép tủ đồ, không là danh mục chính.

Mỗi bản ghi lưu id, nhóm mục nam/nữ (nhãn biên tập outfit, không xác định danh tính người trong ảnh), styleIds, ảnh, sourceURL, creator, ngày lấy, hash và trạng thái đã duyệt toàn thân. Chống ảnh trùng qua hash và đối chiếu nội dung. Nguồn thiếu ảnh phù hợp phải báo thiếu, không bịa đủ60. Không suy luận chất liệu hoặc quyền tái sử dụng.

Kế hoạch: (1) truy cập nguồn/tuyển và duyệt ảnh; (2) chuẩn hóa style/gender và test bộ lọc; (3) trang Nam/Nữ và chuyển hướng URL cũ; (4) tích hợp matching/lưu bộ/admin với schema mới; (5) kiểm tra responsive, nguồn ảnh và60mẫu; (6) lưu nhật ký Notion, push repo cũ, deploy Cloudflare stylemix.pages.dev. Không thay host sang GitHubPages.

Khảo sát ban đầu: Pinterest đăng nhập hoạt động, hồ sơ có nhiều mẫu nam xen nội dung không liên quan. Instagram chỉ hiện12post/reel preview và yêu cầu đăng nhập để xem thêm/album; chưa đủ dữ liệu60mẫu. Chưa sửa runtime hoặc deploy. Bộ nhóm phong cách đang chờ phản hồi người dùng.
