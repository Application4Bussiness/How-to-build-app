# Quy tắc làm việc cho Claude trong kho này

Người dùng không biết lập trình. Trả lời bằng tiếng Việt, lời thường, nói bấm vào đâu và thấy gì.

## Ứng dụng gồm ba phần
1. **Giao diện** (kho này, GitHub Pages): `index.html`, `ung-dung.css`, `ung-dung.js` (màn hình, thao tác), `tinh-toan.js` (đọc gói dữ liệu, dựng hợp đồng, gói thầu, dung lượng, thị phần, xuất Excel), `ban-do.js`, `hinh-anh.js` (hình vẽ sản phẩm), `logo/` (logo hãng), `lam-quen.js` (chỉ dẫn thao tác), `bieu-tuong.js`, `sw.js`, `manifest.webmanifest`, `cau-hinh.js` (tên ứng dụng, địa chỉ máy chủ).
2. **Máy chủ** (Google Apps Script gắn với file Google Sheet): mã nguồn ở `may-chu/Ma.gs`. Tệp trong kho là bản gốc, bản đang chạy nằm trong Apps Script.
3. **Dữ liệu** (Google Sheet của công ty): tên tab ở biến `TAB`, tên cột ở biến `DAU`, vị trí cột ở biến `C` trong `Ma.gs`. Danh mục hoạt chất, cách viết tên hãng, tên cột của tệp tải về đều nằm trên Sheet, sửa ở đó, không viết cứng vào mã.

Đường đi của dữ liệu: tệp Excel trong thư mục Google Drive → `napTepMoi` (mỗi giờ) → tab Kết quả hoặc tab Gói thầu → `dongGoi` nén thành một gói → lệnh `mo` trả gói cho ứng dụng → ứng dụng lưu trên máy và tự tính mọi con số.

## Phân loại thuốc
- Ba cấp: **nhóm điều trị** (`td`: Kháng sinh, Tim mạch…) → **phân nhóm** (`lv`: Cephalosporin, Rối loạn lipid máu…; cột Thế hệ chỉ dùng cho Cephalosporin) → **hoạt chất ở một dạng bào chế** (`nh`). Dưới đó là **tên thuốc** của từng hãng (`sp`). Danh mục nằm ở tab Hoạt chất trên Sheet.
- **Loại thuốc** (`bg`): 0 là generic, 1 là biệt dược gốc. **Nhóm thầu** (`tn`): Nhóm 1 đến Nhóm 5 của gói generic, hoặc Biệt dược gốc. Hàm `loaiThuoc_` trong `Ma.gs` đọc từ cột Nhóm thuốc, không có thì đọc tên gói thầu.
- Căn cứ là Thông tư 40/2025/TT-BYT về đấu thầu thuốc tại cơ sở y tế công lập. Gói generic và gói biệt dược gốc là hai gói riêng. Có thông tư thay thế thì sửa `NHOM_THAU`, `LOAI_THUOC` và `loaiThuoc_`.
- Trên màn hình không gọi nhóm điều trị là "nhóm thuốc" (chữ này trong hồ sơ thầu chỉ Nhóm 1 đến Nhóm 5), không gọi tên thương mại là "biệt dược" (dùng "tên thuốc").
- Đơn giá chỉ so trong cùng hoạt chất, cùng hàm lượng, cùng nhóm thầu.

## Áp dụng cho loại hàng khác
Giữ nguyên cách tính và cấu trúc cột, đổi tên hiện trên màn hình, trên Sheet và danh mục trong tab Hoạt chất:

| Thuốc | Vật tư y tế | Thiết bị y tế |
|---|---|---|
| Nhóm điều trị | Nhóm vật tư (chỉ khâu, catheter, găng tay) | Chuyên khoa |
| Phân nhóm | Dòng sản phẩm | Loại thiết bị |
| Hoạt chất, dạng bào chế | Sản phẩm, quy cách chính | Cấu hình chính |
| Tên thuốc | Tên thương mại, mã hàng | Model |
| Generic, biệt dược gốc | bỏ, hoặc cách chia khác của ngành | bỏ |
| Nhóm thầu | nhóm vật tư nếu hồ sơ có chia nhóm | nhóm theo hồ sơ nếu có |

Mọi dòng cùng một loại thì ứng dụng tự ẩn nút Generic, Biệt dược gốc.

## Việc bắt buộc
- Kho này công khai. Không đưa dữ liệu thật, email, khóa bí mật, đơn giá vào kho. `du-lieu-mau.js` chỉ chứa tên bịa.
- Sửa tệp `.js` hoặc `.css` nào thì tăng số `?v=` của tệp đó trong `index.html` và tăng `V` ở đầu `sw.js`; không tăng thì máy đã cài vẫn chạy bản cũ.
- Thêm cột vào tab Kết quả hoặc Gói thầu: thêm vào CUỐI danh sách cột trong `DAU` và `C`, không chèn giữa, rồi sửa `dongGoi` và `tinh-toan.js` cho khớp.
- Năm phần của thị trường dùng cùng năm màu ở mọi màn hình: vàng `--ma` hãng của mình, xám `--xa` hãng khác, xanh dương `--du` nhà phân phối đang dự, đỏ `--ho` chưa thấy nhà phân phối dự, xanh xám `--ky` hợp đồng đã hết. Mọi màu lấy từ biến ở đầu `ung-dung.css`.
- Cách tính nằm trong `tinh-toan.js`: `dungHopDong`, `dungGoi`, `dungMuc`, `chia`, `thiPhan`. Màn hình mới gọi các hàm này, không tự cộng lại theo cách khác. Năm phần luôn cộng đủ 100%.
- Chữ trên màn hình: tiêu đề là cụm từ ngắn, chi tiết ở dòng nhỏ bên dưới, tiền viết gọn ($585K, 350 tr), thời hạn viết như "Còn hạn 16 tháng", "Đóng thầu sau 9 ngày".
- Thử trước khi đẩy lên: mở bằng trình duyệt ở bề rộng 1440 và 390, không có lỗi trong bảng điều khiển, không tràn ngang. Gửi ảnh chụp cho người dùng xem.
- Màn hình mới thêm vào bảng `TRANG`, thẻ chi tiết mới thêm vào bảng `THE`, việc khi bấm thêm vào bảng `VIEC` trong `ung-dung.js`. Dùng lại các mảnh dựng sẵn ở đầu tệp đó thay vì vẽ kiểu mới.

## Khi sửa máy chủ
- Sửa `may-chu/Ma.gs`, đẩy lên, rồi chỉ người dùng: mở Google Sheet, Tiện ích mở rộng, Apps Script, chép toàn bộ `Ma.gs` dán đè, Lưu, rồi Triển khai, Quản lý các lần triển khai, bút chì, Phiên bản mới, Triển khai. Địa chỉ máy chủ giữ nguyên.
- Thêm tab hoặc cột thì nhắc người dùng chạy lại hàm `caiDat` một lần.
- Đã nối tự động (có tệp `.github/workflows/may-chu.yml`) thì chỉ cần gộp vào `main`, không phải dán tay.

## Nối máy chủ tự động (khi người dùng yêu cầu)
Chép `may-chu/noi-tu-dong.yml` thành `.github/workflows/may-chu.yml`. Người dùng tạo ba khóa trong GitHub, mục Settings, Secrets and variables, Actions: `SCRIPT_ID` (Apps Script, Cài đặt dự án), `DEPLOYMENT_ID` (Quản lý các lần triển khai) và `CLASPRC_JSON` (nội dung tệp đăng nhập của clasp, tạo bằng ứng dụng OAuth riêng của người dùng). Không bao giờ yêu cầu dán ba khóa này vào cuộc trò chuyện.
