# AFB — sổ bàn giao (việc đang làm dở)

Cập nhật: 18/12/2026. Phiên trước hết lượt dùng trước khi đẩy lên được — tài khoản / phiên sau đọc file này để làm tiếp.

## 0. Việc đầu tiên của phiên sau
1. **Đẩy lên GitHub**: phiên trước KHÔNG có quyền đẩy vào `Application4Bussiness/how-to-build-app`
   ("Claude doesn't have GitHub access"). Cần chủ tổ chức cài Claude GitHub App cho kho này
   (https://github.com/apps/claude/installations/select_target) hoặc nối lại GitHub trong cài đặt claude.ai.
   Có quyền rồi: `git push -u origin main`.
2. **Bật GitHub Pages**: `gh api -X POST repos/Application4Bussiness/how-to-build-app/pages -f "source[branch]=main" -f "source[path]=/"`
   (hoặc Settings ▸ Pages ▸ Deploy from branch ▸ main / root). Địa chỉ: https://application4bussiness.github.io/how-to-build-app/
3. Mở trang thật, xem intro (cần bấm để có tiếng), trang chủ, trang `tender/` trên máy tính + điện thoại.

## 1. Đã xong
- Thương hiệu **AFB** (dòng mô tả "Application for Business"), định vị "Kho ứng dụng miễn phí cho doanh nghiệp":
  ứng dụng · bộ kỹ năng · tiện ích cho 4 bài toán xử lý thông tin (Tổng hợp · Lưu trữ · Vận hành · Luân chuyển).
  Câu chốt: "Đúng thông tin. Đúng người. Đúng lúc." Tác giả ẩn danh (quản lý ngành hàng tại một hãng thiết bị y tế ở Việt Nam).
- Logo C2 "quả cầu vàng" (symbol `#lg` trong `index.html`; bảng phương án `_design/logo-c.html`).
- Trang chủ `index.html`: hero 3D (`assets/js/scene3d.js`), 4 bài toán, 3 loại công cụ, 6 chuyên đề
  (01 Đấu thầu & thị trường đã mở; 02–06 "sắp có"), nền tảng (Claude Code · Apps Script · GitHub · Sheets), cách xây 5 bước,
  thẻ skill Idea to App 20.000 đ (hộp mua là BẢN MINH HOẠ, chưa thu tiền thật).
- Phim intro (`assets/js/film.js` + `assets/audio/intro.mp3`, 52,8 giây): giọng ElevenLabs tiếng Việt (Son, đọc "AFB" = "A Ép Bê"),
  cảnh đồng bộ theo mốc từng chữ, phụ đề karaoke (chỉ đoạn 7–8), bỏ qua / tắt tiếng / CC. Không nhắc kế toán, không kết bằng câu về thầu.
- Trang `tender/`: 12 bước trong 4 phần, mục lục dính, tiến độ lưu trên máy, thẻ prompt (sao chép · tải .md · xem đủ),
  tải trọn bộ prompt, luật + tải CLAUDE.md, ma trận cấu hình, khung xem cẩm nang (`tender/player.html?p=…`).

## 2. Còn dở (theo thứ tự ưu tiên)
1. **Ảnh app thật cho các cảnh intro** (người dùng yêu cầu): StockFlow (kho) · Social Pulse (tiếp thị) · Training Hub (đào tạo) · CRM (bán hàng).
   BẮT BUỘC không có dữ liệu thật của công ty (tên người, bệnh viện, logo hãng, số liệu). Chờ người dùng chọn:
   (a) họ gửi ảnh chụp đã che, hoặc (b) gắn 4 kho app, chạy bản demo dữ liệu giả, đổi tên người, chụp bằng Playwright.
   Hiện cảnh app trong phim là thẻ vẽ bằng CSS (`S` trong film.js, đoạn 8).
2. **Nhạc nền điện ảnh thật**: kết nối ElevenLabs của phiên trước là bản giới hạn (không tạo nhạc) ⇒ đang dùng nền âm thanh SFX + chuông tự tổng hợp.
   Cần kết nối ElevenLabs đầy đủ (custom connector https://api.elevenlabs.io/v1/mcp) ⇒ tạo nhạc ~55 giây ⇒ trộn lại bằng `_src/intro/score4.py`.
3. **Thu tiền skill Idea to App 20.000 đ** (đề xuất, chưa làm): mỗi đơn 1 nội dung chuyển khoản riêng (vd. "AFB 7K2Q9") trong mã VietQR
   ⇒ SePay / Casso gọi webhook tới Apps Script kiểm số tiền + nội dung ⇒ email link tải ký số (hạn 24 giờ, tối đa 3 lần).
   File skill để ở Drive riêng tư, KHÔNG để trong kho công khai. Khoá chỉ ở Script Properties.
   Lưu ý câu chữ: "kho miễn phí" vs skill trả phí — cần người dùng chốt cách nói.
4. Rà nội dung skill idea-to-app trước khi đóng gói zip (bỏ thông tin nội bộ).
5. Bản tiếng Anh (nút EN đã chừa chỗ).
6. Đánh bóng CSS trang `tender/` (đầu trang, khoảng cách trên điện thoại).
7. Cân nhắc bỏ `_design/` và `_src/` khỏi kho công khai khi đã ổn (chỉ là tài liệu dựng).

## 3. Cấu trúc
```
index.html                 trang chủ (sprite biểu tượng + logo, phim intro, các mục)
assets/css/                fonts.css (Be Vietnam Pro tự chứa) · base.css · home.css · film.css
assets/js/                 scene3d.js (quả cầu điểm 3D) · film.js (phim) · home.js
assets/audio/intro.mp3     bản trộn cuối
tender/                    hướng dẫn app theo dõi thầu (index.html, tender.css/js, prompts.js, player*, media/)
_design/                   bảng phương án logo
_src/intro/                nguồn âm thanh intro + công cụ dựng
_src/test/                 máy chủ thử (có Range) + kịch bản Playwright
```

## 4. Dựng lại âm thanh intro
```
cd _src/intro
python3 retime.py voice2.mp3 words2.json script2.txt timing2.json      # tìm chỗ chèn khoảng lặng
GAIN=.18 python3 score4.py voice2.mp3 ../../assets/audio/intro.mp3 1.2 timing2.json
```
- `voice2.mp3` = giọng đã cắt chữ "kế toán,"; `words2.json` mốc từng chữ; `timing2.json` có `cuts` (chèn lặng) + mốc đoạn.
- Đổi `timing2.json` ⇒ chép `CUTS` và `L` sang `assets/js/film.js` (giữ `OFF = 1.2`).
- `MONLY=1` ⇒ chỉ nhạc. Cần python3 + numpy + ffmpeg.

## 5. Thử trên máy
```
node _src/test/srv.cjs . 8765          # máy chủ tĩnh có Range (http.server của Python không tua được audio)
```
Mở http://localhost:8765/ . `localStorage a4b_seen` = đã xem intro (xoá để xem lại màn bắt đầu).
Kịch bản `_src/test/*.cjs` chụp ảnh vào `./_out/`. `rec.cjs` quay MP4 1280×720 rồi ghép `intro.mp3` bằng ffmpeg.

## 6. Luật của kho (công khai)
- Không đưa dữ liệu thật của công ty nào, email nhân sự, số liệu nội bộ, tên người thật vào kho / ảnh.
- Khoá bí mật chỉ ở Script Properties / GitHub Secrets.
- Không ghi tên mô hình AI vào commit / file.
