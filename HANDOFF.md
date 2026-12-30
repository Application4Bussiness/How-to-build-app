# AFB — sổ bàn giao (việc đang làm dở)

Cập nhật: 29/12/2026. Tài khoản / phiên sau đọc file này để làm tiếp.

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
- Biểu tượng: `assets/js/icons.js` (Lucide + Simple Icons), dùng `<svg class="ic"><use href="#i-…"/></svg>`. Mạng xã hội ở chân trang: điền đường dẫn vào SOCIAL trong store.js.
- Luồng email (18/12/2026): `assets/js/lead.js` + `assets/css/lead.css` (trang hướng dẫn, trang giải pháp, trang chủ). Hướng dẫn khoá phần II–IV + nút sao chép / tải prompt;
  phần I = Tổng quan (tính năng chính, hiệu quả, cách vận hành, không đánh số bước), hướng dẫn chi tiết 9 bước (phần II–IV) khoá; bấm vào (thẻ khoá, mục lục, menu) ⇒ hộp điền email ⇒ điền xong MỞ NGAY + cuộn tới đúng mục (người dùng chốt 18/12/2026); máy chủ gửi kèm email có link `…/tender/?mo=<mã>` để mở lại trên máy khác. Nhớ trên máy: `localStorage afb_open`. Không gửi PDF.
  **Email kèm tệp HTML toàn bộ hướng dẫn (19/12/2026, người dùng yêu cầu)**: `tender/afb-huong-dan-theo-doi-thau.html` (~4 MB, tự chứa: CSS, font, ảnh, prompt, trình phát dạng iframe srcdoc; mở sẵn hết, không ô email) do `node _src/offline/build.cjs` dựng — sửa `tender/` ⇒ chạy lại. Máy chủ `guideFile_()` lấy tệp từ trang (UrlFetchApp, cần cấp quyền 1 lần, xem `_backend/lead/HUONG-DAN.md`), lỗi thì gửi email thường. Email + thông báo trên trang dặn mở bằng Chrome hoặc Edge. Hết lượt / lỗi email ⇒ trang báo: "Email đang lỗi nên chưa gửi được ngay. Hệ thống sẽ gửi tệp HTML hướng dẫn cho anh/chị, vui lòng mở bằng trình duyệt Chrome hoặc Edge để xem hướng dẫn này."
  Hết lượt Gmail ⇒ email "Chờ gửi", lịch mỗi giờ tự gửi bù. Khối "Nhận tin khi có ứng dụng mới" (`data-lead="sub"`). Link `?intro=1` ở trang chủ mở thẳng phim intro.
  Máy chủ: `_backend/lead/Code.gs` (gắn Google Sheet của người dùng, cài theo `_backend/lead/HUONG-DAN.md`); bản tin cập nhật gửi từ tab "Bản tin" (chừa 30 lượt / ngày cho khách mới).
  `API` trong lead.js còn TRỐNG ⇒ trang vẫn khoá và mở được, email khách chỉ giữ trên máy khách (`afb_lead_q`, tự gửi khi có máy chủ); khối Nhận tin ẩn. Người dùng gửi URL web app ⇒ điền API, tăng `lead.js?v=`.
  Thử máy chủ: harness Node giả lập Sheet (scratchpad). Thử trang: route lead.js thay API bằng địa chỉ giả.
- Còn dở: video giới thiệu sản phẩm Theo dõi thầu (kịch bản đã duyệt hướng: thu thập ⇒ lưu trữ ⇒ phân tích ⇒ gửi đúng người, ảnh app thật); thu tiền thật VietQR; ảnh thật cho 3 giải pháp "Sắp ra mắt".

## 0c. Đợt 23/12/2026 — tiện ích Chrome BOT Hồ sơ thầu (bản công khai)
- Tên tiện ích là **BOT Hồ sơ thầu** (người dùng chốt 24/12/2026: không đặt tên AFB). `tai-ve/afb-tai-ho-so-thau.*` chỉ là bản sao cho liên kết cũ, do build tự chép.
- `_src/tien-ich/ext/` = tiện ích (MV3). Theo dõi bệnh viện công theo tên, rà hằng ngày, tải hồ sơ về máy / Google Drive (Apps Script của người dùng, `drive.js`). Bản này độc lập, không chứa gì của công ty: không logo, sản phẩm, máy chủ nội bộ.
- Phát hành: `node _src/tien-ich/build.cjs` ⇒ `tien-ich/index.html` (hướng dẫn 1 tệp tự chứa) + `tai-ve/bot-ho-so-thau.zip`. Ảnh Facebook: `node _src/tien-ich/anh-fb.cjs` ⇒ `tai-ve/bot-ho-so-thau.png`. Sửa gì trong `ext/` cũng phải chạy lại build.
- Hướng dẫn kiểu video thao tác: chữ + kịch bản cảnh ở `hd-loi.js`, màn hình ảo + trình phát ở `hd-man.js`, điều hướng `hd.js`. Bản chữ để sửa câu: `node _src/tien-ich/loi.cjs > _src/tien-ich/loi-huong-dan.md` (đánh số Bước phần.bước, thao tác 1, 2, 3 khớp `hd-loi.js`). Người dùng sẽ sửa câu bằng công cụ khác rồi gửi lại ⇒ chép vào `hd-loi.js`.
- Người dùng chốt: không dùng hình người; dùng ảnh app thật và hoạt ảnh thao tác từ đầu đến cuối (phóng to, khoanh, bấm, chọn thư mục); câu chữ trang trọng, theo từng bước; ví dụ xuyên suốt là găng tay y tế; không hình ảnh, sản phẩm gợi tới hãng của công ty.
- Ảnh app: `xvfb-run -a node _src/tien-ich/chup.cjs` rồi `python3 _src/tien-ich/nen.py` (dữ liệu minh hoạ). Cửa sổ Windows, Apps Script, Drive là hình vẽ lại.
- Thử: `CANH=bv|lai|so|kq|mail xvfb-run -a node _src/test/ext.cjs` (muasamcong giả lập; `EXT=` để thử bản giải nén từ zip; `REAL=1 BV="…"` để thử trang thật).
- Đã thử trên muasamcong thật (23/12/2026, môi trường đám mây "How-to-build-app" có mở muasamcong + thư viện của trang): tìm theo tên bệnh viện, liệt kê gói theo bước, PDF thông báo, làm rõ, biên bản mở thầu, Excel kết quả đều chạy. Gói chào giá trực tuyến rút gọn (`bidForm=CGTT…`): nút Tải TBMT của trang không ra tệp ⇒ lưu nội dung dạng chữ. CHƯA thử: hàng hóa trúng thầu theo từ khoá (cần đăng nhập nhà thầu), VNeGP Agent thật (Windows), Apps Script trên tài khoản Google thật.
- Sơ đồ vòng tự động (tra cứu, tải, xử lý, lưu trữ) là hàm `sodo()` trong `hd-man.js`, dùng chung cho bìa, Phần 2 và ảnh Facebook. `z0`–`z3` (hàm `cuaso()`) là cửa sổ Chrome tự mở, kèm danh sách việc đang chạy. Màn hình do tiện ích tự làm (`bt`, `z0`…, `r1`, `r2`, xem `laBot`) có nhãn "BOT tự động thực hiện" và con trỏ gắn nhãn BOT. `s3`–`s5` chụp muasamcong thật bằng `chup-msc.cjs`, số liệu gói thay bằng ví dụ găng tay.
- Báo cáo email (v1.1.0): `ext/baocao.js` lập báo cáo theo quy tắc cố định, KHÔNG dùng AI / API trả phí (người dùng chốt); gửi bằng `MailApp` trong mã Apps Script của người dùng (`drive.js`, `ban: 2`; bản cũ phải dán lại mã + triển khai phiên bản mới). Cài đặt ở `CF.mail`, trạng thái lần gửi ở `ST.mail`, sự kiện của gói ở `sk {l, luc, ghi}`. Gửi sau lượt rà tự động, hỏng thì thử 3 lần / ngày. Cảnh `n0`, `n1` = thông báo Windows, `h0`–`h2` = hộp thư (`em.webp` là email thật do tiện ích lập). CHƯA thử gửi bằng tài khoản Google thật.
- Phần 13 Tùy chỉnh (`loai: 'tuy'`): cảnh báo bảo mật, tính mở rộng, prompt cho Claude Code. Prompt là `PROMPT` ở cuối `hd-loi.js`, nêu tên tệp / hàm cần thay (`csyt.js`, `mathang.js`, `laYTe`, `kqOpen`) ⇒ đổi tên các chỗ này thì sửa cả prompt.
- `SOI=1` in các lệnh trang gọi; `LIET=1` chỉ rà, không tải. Danh mục `csyt.js` từ OpenStreetMap, có thể lẫn vài cơ sở tư.

## 0d. Đợt 29 đến 30/12/2026: bài "Tự xây ứng dụng phân tích kết quả thầu" (`ung-dung-thau/`)
- Người dùng yêu cầu bài A–Z cho người không biết lập trình: đã có tệp kết quả trúng thầu ⇒ Google Sheet + Apps Script ⇒ GitHub Pages ⇒ ứng dụng cài trên điện thoại, máy tính ⇒ cải tiến bằng Claude Code.
- **Bản 2 (30/12/2026, người dùng yêu cầu)**: giao diện theo cách trực quan hóa mới của app Tender (năm phần dung lượng thị trường, khách hàng cần follow + thẻ ở giữa + bản đồ, bốn bước gói thầu, so đối thủ, thẻ bệnh viện / sản phẩm), ví dụ là thuốc của các hãng dược bịa, thêm **tệp giao diện mẫu** `giao-dien-mau.html`. Mã viết riêng, không chép mã, dữ liệu, logo của app công ty.
- **Phân loại thuốc (30/12/2026, người dùng yêu cầu: có generic và biệt dược gốc theo quy định thầu, nhiều nhóm thuốc, có tab chọn)**: nhóm điều trị (tab, 6 nhóm) → phân nhóm (Cephalosporin…, "thế hệ" chỉ cho Cephalosporin) → hoạt chất ở một dạng bào chế → tên thuốc của từng hãng. Dạng bào chế là ô lọc thêm. Nút Tất cả · Generic · Biệt dược gốc ở mọi màn hình; generic chia Nhóm 1 đến 5, biệt dược gốc không chia nhóm và đi gói riêng, hồ sơ ghi "<tên thuốc> hoặc tương đương điều trị".
  Căn cứ Thông tư 40/2025/TT-BYT (hiệu lực 25/10/2025), đọc qua bài của Cổng Thông tin Chính phủ, CHƯA đối chiếu bản gốc; Bộ Y tế đang làm thông tư thay thế ⇒ có bản mới thì rà `NHOM_THAU`, `loaiThuoc_` trong `Ma.gs`, mục Phân loại thuốc của `khung/CLAUDE.md` và `hd/prompt.js`. Trên màn hình không gọi nhóm điều trị là "nhóm thuốc" (trong hồ sơ thầu chữ đó chỉ Nhóm 1 đến 5), không gọi tên thương mại là "biệt dược".
  Danh mục thuốc bịa giá ở `SP0` trong `du-lieu.py` (54 dòng, 527 tên thuốc; hoạt chất có thật, tên thuốc và giá do máy đặt). Trong mã: `td` nhóm điều trị, `lv` phân nhóm, `nh` hoạt chất, `sp` tên thuốc, `bg` loại thuốc, `tn` nhóm thầu; lọc bằng `DL.loc(b)`.
- Dữ liệu 100% bịa, kể cả **đơn giá** (giao diện xoay quanh giá trị một năm nên phải có giá); không hãng / nhà thầu / bệnh viện nào gợi tới công ty. Tránh trùng nơi có thật.
- Phần xuất bản: `ung-dung-thau/index.html` + `hd.js` + `hd.css` (18 phần, 133 màn hoạt ảnh) · `ung-dung-thau/app/` (ứng dụng mẫu chạy thật, cài được, mở được khi mất mạng) · `ung-dung-thau/anh/` (ảnh chụp ứng dụng) · `tai-ve/ung-dung-thau/` (tệp giao diện mẫu, bảng mẫu có dữ liệu, bảng trống, 6 tệp Excel mẫu, bộ khung ứng dụng). **Không sửa tay** `index.html`, `hd.js`, `hd.css`, `anh/`, `du-lieu-mau.js`, tệp tải về.
- Nguồn ở `_src/ung-dung/`: `hd/loi.js` (lời từng bước), `hd/prompt.js` (prompt đầy đủ + 14 mẫu cải tiến), `hd/man.js` (màn vẽ), `hd/trinh-chieu.js`, `hd/them.css`; `chup.cjs` chụp ứng dụng và ghi chỗ chỉ vào `hd/vung.js` (báo LỖI khi thiếu chỗ hoặc nằm ngoài ảnh); trình phát dùng chung `_src/tien-ich/ext/hd-man.js` (sửa ở đó thì dựng lại cả hai bài). `khung/` = tệp chép vào bộ khung: máy chủ `may-chu/Ma.gs`, `CLAUDE.md`, `README.md`. Giao diện ứng dụng sửa thẳng ở `ung-dung-thau/app/`.
- `giao-dien-mau.cjs` gộp cả `app/` thành một tệp HTML (`window.MOT_TEP`): mở bằng nhấp đúp, không gọi ra mạng, lần đầu tự mở phần làm quen 12 bước (`app/lam-quen.js`, xem lại ở Thêm ▸ Làm quen thao tác).
- Dựng lại tất cả: `node _src/test/srv.cjs . 8765 &` rồi `bash _src/ung-dung/dung.sh` (khoảng 1 phút, đúng thứ tự, hỏng thì dừng). Chỉ sửa lời thì `node _src/ung-dung/dung-hd.cjs` là đủ. Sửa `app/` thì chạy cả `dung.sh` (tệp giao diện mẫu, bộ khung, ảnh đều lấy từ đó).
- Thử: `node _src/ung-dung/thu-app.cjs may | dt | noi | tep` (58, 58, 13, 64 bài), `node _src/ung-dung/thu-tep.cjs`, `node _src/ung-dung/thu-hd.cjs [chup <thư mục>]`; `chay-mau.cjs` chạy `Ma.gs` thật trong Node với Google giả lập (`gia-lap.cjs`, 45 bài).
- Đổi tệp của `app/` ⇒ tăng `?v=` trong `app/index.html` và hằng `V` ở `app/sw.js` (máy đã cài mới nhận bản mới).
- Tên lớp CSS trong `man.js` tránh `cam`, `x`; tên màn tránh bắt đầu bằng `z`, `bt`, `n0`, `h0`, `r1`, `r2` (trình phát coi là màn BOT).
- Bài Facebook: chữ lưu ở `_src/bai-dang/<ngày>-<tên>.md` (mỗi bài đăng một tệp, để bài sau viết nối), ảnh `node _src/ung-dung/anh-fb.cjs` ⇒ `tai-ve/ung-dung-ket-qua-thau.png`. Bài 29/12/2026 và ảnh của nó còn tả bản 1, chưa sửa theo bản 2.
- Bản 1 lên `main` 29/12/2026. Bản 2 đang ở nhánh, chờ người dùng đồng ý đưa lên.
- Câu chữ bản 2 CHƯA qua ChatGPT (người dùng yêu cầu mọi câu chữ nhờ ChatGPT viết và soát; lúc làm chưa đăng nhập được) ⇒ nối được thì soát `hd/loi.js`, `hd/prompt.js`, chữ trong `app/`.
- CHƯA làm: chạy thử trên tài khoản Google thật (mới thử bằng Google giả lập); nối máy chủ tự động bằng clasp (`khung/may-chu/noi-tu-dong.yml`, phần nâng cao, cần OAuth client riêng) chưa chạy thật.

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
