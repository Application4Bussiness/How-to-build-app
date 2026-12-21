# AFB — sổ bàn giao (việc đang làm dở)

Cập nhật: 20/12/2026. Tài khoản / phiên sau đọc file này để làm tiếp.

## 0. Trạng thái
- Đã đẩy lên `main` và GitHub Pages đã chạy (18/12/2026): **https://application4bussiness.github.io/How-to-build-app/**
  (chữ **H hoa** trong đường dẫn; viết thường sẽ ra 404). Mỗi lần đẩy `main` là trang tự cập nhật sau ~1 phút.
- Đã kiểm trang thật: trang chủ + `tender/` không lỗi, không tràn ngang ở 1440 px và 390 px.
- Phiên sau: làm tiếp mục 2 bên dưới.


## 0b. Đợt 18/12/2026 (chiều) — trang bán giải pháp, nền sáng (người dùng chọn phương án A)
- Trang chủ `index.html` + `assets/css/store.css` + `assets/js/store.js`: mở bằng hoạt ảnh logo (vòng sáng, quả cầu, chữ AFB có ánh vàng lướt qua, khẩu hiệu từng chữ) rồi mới hiện nút nhỏ **Xem intro** và các nút; không tiếng. Lần sau trong cùng phiên hiện ngay (`sessionStorage afb_open`).
  Phim intro (film.js) CHỈ chạy khi bấm Xem intro (bấm là có tiếng). Đã bỏ: 3D hero, khối "lớp kiến trúc", "5 chặng", ghi chú người chia sẻ / người xây / ẩn danh, chữ "miễn phí" ở mọi nơi.
- 5 nhóm giải pháp (xem dòng Trang chủ). Giải pháp có trang riêng ở `giai-phap/<tên>/` (mẫu: `giai-phap/theo-doi-thau/`). Giải pháp không thu tiền thì KHÔNG ghi "miễn phí", chỉ ghi giá ở sản phẩm trả phí.
- `tender/` = Hướng dẫn cài đặt của giải pháp Theo dõi thầu, đã chuyển nền sáng (khối cuối `tender.css`).
- Âm thanh intro: `_src/intro/cutwords.py` (bỏ chữ "miễn phí" khỏi giọng ⇒ voice3.flac, words3.json, script3.txt) ⇒ `retime.py … timing3.json` ⇒ `GAIN=.18 python3 score5.py voice3.flac ../../assets/audio/intro.mp3 1.2 timing3.json`
  (score5 = score4 bỏ riser + boom.mp3 — chính là tiếng "xoẹt"; thêm làm mềm âm gió x / s của giọng). Đổi timing ⇒ chép CUTS + mốc L sang film.js.
- Văn phong (người dùng chốt): lời thường, gọn, kiểu bán giải pháp cho doanh nghiệp; KHÔNG viết kiểu "Nhãn: nội dung" (Xong khi:, Hoạt ảnh:), "làm thủ công" thay "làm tay", không câu thừa.
- Mục Skill Idea to App TẠM ẨN khỏi trang chủ (người dùng yêu cầu 18/12/2026, chỉ hiện ứng dụng). Mã hộp mua vẫn ở store.js (chạy khi có #dlg / #buy); khôi phục từ lịch sử git (commit trước "ẩn mục Skill").
- Ảnh có width/height thì CSS phải có `height:auto` (thiếu ⇒ ảnh bị bóp dẹt khi thu nhỏ). Số liệu viết thành câu xuôi ("Bot tự quét lúc 6 giờ sáng"), không kiểu số to + nhãn nhỏ.
- Khẩu hiệu (người dùng chốt 18/12/2026): "Ứng dụng thật, cho công việc thật." Câu cũ "Đúng thông tin. Đúng người. Đúng lúc." chỉ còn trong phim intro (giọng đọc) và mục "Gửi đúng người" của trang Theo dõi thầu.
- Trang chủ (19/12/2026, người dùng duyệt): 5 nhóm xếp từ nội bộ ra bên ngoài: Quy trình và vận hành (có lọc bộ phận Sales · Marketing · Back office, nhãn trên thẻ `data-d`) · Quản lý thông tin · Mạng xã hội · Nghiên cứu thị trường (Theo dõi thầu ở đây) · Giá bán và sản phẩm; 24 thẻ. Không dùng chữ "kho" (dùng "Quy trình xử lý đơn hàng"). Thẻ dựng bằng `_src/cats.py` nếu cần dựng lại. Màu giữ một điểm nhấn xanh AFB.
- Trang Theo dõi thầu: khối "Hệ thống làm gì cho bạn" 5 phần (tải dữ liệu · làm sạch lưu trữ · phân tích Tender Result · đối thủ · gửi đúng người), mỗi phần 2–4 ảnh thật, bấm ảnh nhỏ để đổi.
- Biểu tượng: `assets/js/icons.js` (Lucide + Simple Icons), dùng `<svg class="ic"><use href="#i-…"/></svg>`. Mạng xã hội ở chân trang: điền đường dẫn vào SOCIAL trong store.js VÀ tender/tender.js (khối `.soc` có `hidden` sẵn, chỉ hiện khi có ít nhất 1 link).
- Luồng email (18/12/2026): `assets/js/lead.js` + `assets/css/lead.css` (trang hướng dẫn, trang giải pháp, trang chủ). Hướng dẫn khoá phần II–IV + nút sao chép / tải prompt;
  phần I = Tổng quan (tính năng chính, hiệu quả, cách vận hành, không đánh số bước), hướng dẫn chi tiết 9 bước (phần II–IV) khoá; bấm vào (thẻ khoá, mục lục, menu) ⇒ hộp điền email ⇒ điền xong MỞ NGAY + cuộn tới đúng mục (người dùng chốt 18/12/2026); máy chủ gửi kèm email có link `…/tender/?mo=<mã>` để mở lại trên máy khác. Nhớ trên máy: `localStorage afb_open`. Không gửi PDF.
  **Email kèm tệp HTML toàn bộ hướng dẫn (19/12/2026, người dùng yêu cầu)**: `tender/afb-huong-dan-theo-doi-thau.html` (~4 MB, tự chứa: CSS, font, ảnh, prompt, trình phát dạng iframe srcdoc; mở sẵn hết, không ô email) do `node _src/offline/build.cjs` dựng — sửa `tender/` ⇒ chạy lại. Máy chủ `guideFile_()` lấy tệp từ trang (UrlFetchApp, cần cấp quyền 1 lần, xem `_backend/lead/HUONG-DAN.md`), lỗi thì gửi email thường. Email + thông báo trên trang dặn mở bằng Chrome hoặc Edge. Hết lượt / lỗi email ⇒ trang báo: "Email đang lỗi nên chưa gửi được ngay. Hệ thống sẽ gửi tệp HTML hướng dẫn cho anh/chị, vui lòng mở bằng trình duyệt Chrome hoặc Edge để xem hướng dẫn này."
  Hết lượt Gmail ⇒ email "Chờ gửi", lịch mỗi giờ tự gửi bù. Khối "Nhận tin khi có ứng dụng mới" (`data-lead="sub"`). Link `?intro=1` ở trang chủ mở thẳng phim intro.
  Máy chủ: `_backend/lead/Code.gs` (gắn Google Sheet của người dùng, cài theo `_backend/lead/HUONG-DAN.md`); bản tin cập nhật gửi từ tab "Bản tin" (chừa 30 lượt / ngày cho khách mới).
  `API` trong lead.js còn TRỐNG ⇒ trang vẫn khoá và mở được, email khách chỉ giữ trên máy khách (`afb_lead_q`, tự gửi khi có máy chủ); khối Nhận tin ẩn. Người dùng gửi URL web app ⇒ điền API, tăng `lead.js?v=`.
  Thử máy chủ: harness Node giả lập Sheet (scratchpad). Thử trang: route lead.js thay API bằng địa chỉ giả.
- Còn dở: video giới thiệu sản phẩm Theo dõi thầu (kịch bản đã duyệt hướng: thu thập ⇒ lưu trữ ⇒ phân tích ⇒ gửi đúng người, ảnh app thật); thu tiền thật VietQR; ảnh thật cho 3 giải pháp "Sắp ra mắt".

## 0c. Đợt 20/12/2026: rà toàn bộ trang + sửa mục 1–3 (người dùng duyệt)
- Đã sửa:
  1. Máy chủ `_backend/lead/Code.gs`: giới hạn tổng `LIMIT` (20 email / giờ, 60 / ngày, 300 khách mới / ngày); vượt ⇒ "Chờ duyệt", người vận hành duyệt ở menu AFB.
     Nhận tin phải bấm link xác nhận (`?a=xn&k=<mã huỷ>`, cột Nhận tin "Chờ xác nhận" ⇒ "Có"). `safe_()` chặn công thức (= + - @) khi ghi Sheet.
     Trả thêm `c` (cần xác nhận), `s:'da-co'` (đã nhận tin); lead.js hiện đúng câu. **NGƯỜI CHỦ SHEET PHẢI dán lại Code.gs + Phiên bản mới** (HUONG-DAN.md mục 20/12/2026), chưa làm thì máy chủ cũ vẫn chạy.
     Thử máy chủ: harness Node giả lập Sheet (22 bài: giới hạn, xác nhận, công thức, ô bẫy) — để ở scratchpad, không lưu kho.
  2. `tender/` ≤ 1000 px: nút "Mục lục" dính góc dưới (hiện sau đầu trang) mở bảng trượt (`#tocs`, `#tocb`, html.toc-on).
     Nhảy tới mục dùng `AFB_PIN` (tender.js, lead.js gọi chung): khung hoạt ảnh tải xong cao lên 120 ⇒ ~600 px làm lệch, nên 4 giây đầu tự canh lại; xa > 2,5 màn hình thì nhảy thẳng (`behavior:'instant'`, vì base.css có scroll-behavior:smooth).
  3. Trang chủ có `h1` (khẩu hiệu `.slog`); ẩn biểu tượng mạng xã hội chưa có link; đồng bộ `?v=` (store.css 13, store.js 8, lead.js 8, tender.css 11, tender.js 7).
- **Máy chủ tự triển khai (21/12/2026)**: kho riêng tư `ManiMedicalHanoi/afb-backend` (GitHub Actions + Apps Script API, backend `lead`).
  Gộp vào `main` của kho đó ⇒ tự triển khai, URL `/exec` giữ nguyên. Đang chờ người chủ Sheet thêm secret `CLASPRC_JSON` + gửi Script ID;
  sau đó kéo mã đang chạy về rồi đưa bản 20/12/2026 lên (xem `TODO.md` của kho đó). Khi xong: gỡ `_backend/` khỏi kho công khai này.
- Còn lại từ bản rà (chưa làm, chờ người dùng chọn):
  4. Phim intro màn hình dọc: nhãn chồng nhau, cắt mép phải; hoạt ảnh trong khung hướng dẫn cắt chữ mép phải (390 px) và "Tiết kiệm bao nhiêu" lệch ~12 px ở máy tính.
  5. Trang chủ: 23/24 thẻ "Sắp mở" ⇒ làm nổi Theo dõi thầu, gom "Sắp mở" gọn; khối Nhận tin lệch lề so với lưới; khối CTA tối trang giải pháp tiêu đề xuống 3 dòng.
  6. Truy cập: chữ xám #7A8391 tương phản 3,8:1 (cần 4,5:1); 16 nút ảnh nhỏ trang giải pháp không có tên; ô `#npk` không nhãn; mục lục đang đọc nền xám đậm trông như bị khoá.
  7. Trang chính sách dữ liệu (NĐ 13/2023), robots.txt, sitemap.xml, 404.html; dòng "phiên bản 1.2 · 18/12/2026" ở trang hướng dẫn.
  8. CI GitHub Actions chạy Playwright + kiểm HTML + axe.
  9. Ẩn danh: lịch sử commit lộ tên + Gmail cá nhân; `_src/`, `_backend/` phục vụ công khai trên Pages; ảnh "Bảng tổng hàng hóa trúng thầu" có tên bệnh viện, hãng thật (dữ liệu công khai, cần người dùng xác nhận).
  Khoá hướng dẫn chỉ là khoá giao diện (nội dung vẫn trong trang, tệp HTML tải về có link cố định) — chấp nhận được nếu chỉ để thu email.

## 1. Đã xong
- Thương hiệu **AFB** (dòng mô tả "Application for Business"), định vị "Kho ứng dụng miễn phí cho doanh nghiệp":
  ứng dụng · bộ kỹ năng · tiện ích cho 4 bài toán xử lý thông tin (Tổng hợp · Lưu trữ · Vận hành · Luân chuyển).
  Câu chốt: "Đúng thông tin. Đúng người. Đúng lúc." Tác giả ẩn danh (quản lý ngành hàng tại một hãng thiết bị y tế ở Việt Nam).
- Logo C2 "quả cầu vàng" (symbol `#lg` trong `index.html`; bảng phương án `_design/logo-c.html`).
- Trang chủ `index.html`: hero 3D (`assets/js/scene3d.js`), 4 bài toán, 3 loại công cụ, 6 chuyên đề
  (01 Đấu thầu & thị trường đã mở; 02–06 "sắp có"), nền tảng (Claude Code · Apps Script · GitHub · Sheets), cách xây 5 bước,
  thẻ skill Idea to App 20.000 đ (hộp mua là BẢN MINH HOẠ, chưa thu tiền thật).
- Phim intro (`assets/js/film.js` + `assets/audio/intro.mp3`, 52,7 giây, làm lại 19/12/2026, đọc nhanh 1,1 lần): giọng ElevenLabs tiếng Việt Son (eleven_v4, CÙNG giọng bản cũ),
  mạch: mọi quyết định dựa trên thông tin ⇒ quyết định nhanh, chính xác ⇒ 6 bài toán dữ liệu (thu thập, lưu trữ, tổng hợp, trích xuất, phân tích, trực quan hoá)
  ⇒ quy trình nội bộ · khách hàng · thị trường và đối thủ ⇒ AFB "Xây bằng Claude Code, và đều đã được vận dụng trong thực tế." Sáu bài toán = 6 hoạt ảnh CSS chạy (`ANI` trong film.js, `.an1`–`.an6` trong film.css; thu thập = trang muasamcong ⇒ dữ liệu đổ về bảng). Cảnh ba vùng / ứng dụng dùng ảnh NÉT `assets/img/film/*.webp` (6 ảnh, 19/12/2026): chụp từ chính các app đang có, chạy bằng dữ liệu giả, đổi tên người, bỏ logo / chữ / ảnh sản phẩm của công ty, cắt phóng vào phần chính; có lia + phóng chậm. Công cụ chụp + bảng đổi tên KHÔNG lưu trong kho công khai này (có tên nhân sự thật). Ảnh thẻ app ở trang chủ vẫn là bản làm mờ (`assets/img/apps/`). Đoạn 8 không phụ đề (chữ đã hiện trên cảnh).
  Không dùng chữ "kho", "thầu", "trí tuệ nhân tạo". Phụ đề karaoke, bỏ qua / tắt tiếng / CC.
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
Bản hiện tại (intro4):
```
cd _src/intro4
python3 splice.py c.mp3 c_words.json        # a.mp3 (giọng chính) + c.mp3 (thay câu 8) ⇒ voice4.wav, words4.json
python3 speed.py 1.1                        # đọc nhanh 1,1 lần ⇒ voice4f.wav, words4f.json (file .wav không lưu vào kho)
python3 retime4.py voice4f.wav words4f.json script4.txt timing4.json   # chèn khoảng lặng
GAIN=.18 python3 score6.py voice4f.wav ../../assets/audio/intro.mp3 1.2 timing4.json
python3 gen_film.py                         # ghi CUTS / L vào assets/js/film.js (các cảnh: sửa thẳng film.js)
```
- Giọng: voice Son `q4pr8jxuSwaoNFLRwZqm`, model eleven_v4 (eleven_multilingual_v2 đọc sai chữ). Mốc chữ lấy bằng chép lời scribe_v1.
Bản cũ (52,8 giây):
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
