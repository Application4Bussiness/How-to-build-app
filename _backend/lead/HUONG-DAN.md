# Cài máy chủ email cho AFB (khoảng 10 phút, làm 1 lần)

Máy chủ này lưu thông tin khách vào Google Sheet, gửi email có đường link mở hướng dẫn kèm tệp HTML toàn bộ hướng dẫn, gửi bản tin cập nhật.

## Lưu ý trước khi làm
- Email gửi đi hiện tên **AFB · Application for Business**, nhưng địa chỉ người gửi vẫn là tài khoản Google bạn dùng để cài.
  Muốn ẩn email cá nhân: tạo 1 tài khoản Gmail riêng cho AFB rồi làm các bước dưới bằng tài khoản đó.
- Gmail thường gửi được khoảng 100 người nhận mỗi ngày. Hết lượt thì email chờ, sang ngày tự gửi bù.

## Các bước
1. Mở Google Sheets ▸ tạo bảng tính mới, đặt tên `AFB · Khách đăng ký`.
2. Menu **Tiện ích mở rộng ▸ Apps Script**. Xoá hết nội dung tệp `Mã.gs` (Code.gs), dán toàn bộ nội dung tệp `_backend/lead/Code.gs`, bấm biểu tượng Lưu.
3. Bấm **Triển khai ▸ Tuỳ chọn triển khai mới** ▸ bánh răng chọn **Ứng dụng web**:
   - Thực thi dưới dạng: **Tôi**
   - Người có quyền truy cập: **Bất kỳ ai**
   ▸ **Triển khai** ▸ cho phép quyền (chọn tài khoản ▸ Nâng cao ▸ Đi tới dự án ▸ Cho phép).
4. Sao chép **URL ứng dụng web** (kết thúc bằng `/exec`) và gửi cho Claude để gắn vào trang.
5. Quay lại Google Sheet, tải lại trang. Menu **AFB ▸ 1. Cài đặt lần đầu** ▸ dán URL ở bước 4 ▸ OK.
   Bảng tính có 3 tab: **Khách**, **Bản tin**, **Nhật ký gửi**, và lịch tự chạy mỗi giờ.

## Gửi bản tin cập nhật
1. Tab **Bản tin**, thêm 1 dòng: Tiêu đề, Nội dung (mỗi đoạn 1 dòng), Link intro (vd. `https://application4bussiness.github.io/How-to-build-app/?intro=1`), Link ứng dụng, Ảnh (link ảnh, không bắt buộc).
2. Chọn dòng đó ▸ menu **AFB ▸ Gửi thử bản tin cho tôi** để xem trước.
3. Ổn thì **AFB ▸ Gửi bản tin cho mọi người**. Chỉ gửi người đã đánh dấu nhận tin.
   Mỗi ngày bản tin chỉ dùng lượt còn dư, luôn chừa 30 lượt cho khách mới; phần còn lại tự gửi những ngày sau.

## Hằng ngày
- Không cần làm gì. Có email khách đang chờ hoặc lượt sắp hết ⇒ hệ thống gửi bạn 1 email tóm tắt buổi sáng.
- Khách bấm **Huỷ nhận tin** ⇒ cột Nhận tin tự đổi thành Không.
- Sửa mã ⇒ dán lại Code.gs ▸ **Triển khai ▸ Quản lý triển khai ▸ sửa ▸ Phiên bản mới** (URL giữ nguyên).

## Cập nhật 19/12/2026: email hướng dẫn kèm tệp HTML
Email mở hướng dẫn giờ kèm tệp `AFB-Huong-dan-cai-dat-Theo-doi-thau.html` (khoảng 4 MB, mở bằng Chrome hoặc Edge, xem được cả khi không có mạng).
Máy chủ tự lấy tệp từ trang AFB (`tender/afb-huong-dan-theo-doi-thau.html`) nên luôn là bản mới nhất; lấy không được thì vẫn gửi email thường.
Tệp đã có trên trang AFB (19/12/2026). Người chủ Google Sheet làm 1 lần, khoảng 2 phút, tất cả trong trình sửa Apps Script:
1. Google Sheet `AFB · Khách đăng ký` ▸ **Tiện ích mở rộng ▸ Apps Script**.
2. Mở https://raw.githubusercontent.com/Application4Bussiness/How-to-build-app/main/_backend/lead/Code.gs ▸ Ctrl+A, Ctrl+C ▸ quay lại `Mã.gs`, Ctrl+A, Ctrl+V ▸ Lưu.
3. Ô chọn hàm trên thanh công cụ chọn **afbTestGuide** ▸ **Chạy**. Google hỏi thêm quyền **kết nối tới dịch vụ bên ngoài** (để lấy tệp từ trang AFB)
   ▸ chọn tài khoản ▸ Nâng cao ▸ Đi tới dự án ▸ Cho phép. Nhật ký thực thi hiện "Đã gửi thử …, kèm tệp … (4.0 MB)", hộp thư có email thử kèm tệp.
4. **Triển khai ▸ Quản lý triển khai ▸ sửa (bút chì) ▸ Phiên bản: Phiên bản mới ▸ Triển khai** (URL giữ nguyên).
Chưa làm 4 bước này thì máy chủ vẫn gửi email chỉ có đường link; trang tự nhận ra (máy chủ mới trả `f`) và báo đúng loại email.
Sửa hướng dẫn trên trang (`tender/`) ⇒ chạy `node _src/offline/build.cjs` để dựng lại tệp, đẩy lên `main`; máy chủ không cần sửa.
