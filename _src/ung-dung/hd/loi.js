/* LỜI HƯỚNG DẪN. Sửa chữ ở tệp này rồi chạy: node _src/ung-dung/dung-hd.cjs
   P: phần; b: bước; tt: thao tác [câu chữ, cảnh, cảnh…]; ly: lưu ý.
   Cảnh = [màn hình, chỗ thao tác, việc làm, chữ gõ / danh sách chọn]; việc: bam kep phai go dan chon khoanh nhin; không có chỗ ⇒ nhìn toàn màn hình. */
const TV = '../tai-ve/ung-dung-thau/', EXEC = 'https://script.google.com/macros/s/AKfycb…/exec', DCAPP = 'https://ten-cua-ban.github.io/ket-qua-thau/';
const BIA = { tren: 'Nghiên cứu thị trường', ten: 'Xây ứng dụng phân tích kết quả thầu', mota: 'Từ tệp kết quả trúng thầu đến ứng dụng cài trên điện thoại và máy tính, không cần biết lập trình', nut: 'Xem hướng dẫn', nut2: 'Mở ứng dụng mẫu' };
const NGAN = { 'cong-dung': 'Giới thiệu', 'nguyen-ly': 'Nguyên lý', 'chuan-bi': 'Chuẩn bị', 'google-sheet': 'Dữ liệu', 'may-chu': 'Máy chủ', github: 'GitHub', 'claude-code': 'Claude Code', 'cai-app': 'Cài ứng dụng', 'thong-bao': 'Thông báo', 'cai-tien': 'Cải tiến', 'hoi-dap': 'Sự cố', 'mo-rong': 'Mở rộng' };
const P = [
{ id: 'cong-dung', ten: 'Công dụng', mota: 'Dành cho công ty thuốc, vật tư và thiết bị y tế có hàng đấu thầu tại cơ sở y tế công lập', loai: 'the', the: [
  ['tong-quan', 'Nhìn toàn thị trường', 'Bao nhiêu gói, bao nhiêu mặt hàng, hãng nào và nhà thầu nào trúng nhiều nhất, bệnh viện nào mua nhiều nhất.'],
  ['thi-phan', 'Thị phần của mình', 'Từng nhóm hàng đang đứng thứ mấy, nơi vừa giành được và nơi vừa mất.'],
  ['doi-thu', 'Theo dõi đối thủ', 'So trực tiếp với từng hãng, xem hãng đó bán ở đâu, qua nhà thầu nào.'],
  ['co-so', 'Hồ sơ từng bệnh viện', 'Mỗi nhóm hàng đang dùng hãng nào, trước đó dùng hãng nào, khi nào hết hợp đồng.'],
  ['het-han', 'Hợp đồng sắp hết hạn', 'Danh sách theo tháng để chuẩn bị trước lần thầu kế tiếp.'],
  ['tra-cuu', 'Tra cứu nhanh', 'Gõ không dấu tên hàng, hãng, nhà thầu hoặc bệnh viện, xuất ra Excel.'],
  ['moi', 'Thông báo và email', 'Có kết quả mới thì báo ngay, sáng thứ Hai có bản tin tuần.'],
  ['dien-thoai', 'Cài như ứng dụng', 'Có biểu tượng trên màn hình chính, mất mạng vẫn xem được dữ liệu đã tải.']] },
{ id: 'xem-thu', ten: 'Ứng dụng hoàn chỉnh', mota: 'Ảnh chụp từ ứng dụng mẫu, tên bệnh viện, công ty và số liệu đều do máy đặt', b: [
  { ten: 'Tổng quan thị trường', tt: [
    ['Hàng số trên cùng cho biết quy mô thị trường và mức tăng giảm so với kỳ trước.', ['tq'], ['tq', 'sl', 'khoanh']],
    ['Phần màu cam luôn là hãng của mình, phần màu xám là các hãng khác.', ['tq', 'cot', 'khoanh'], ['tq', 'hang', 'khoanh']],
    ['Lọc theo thuốc hoặc vật tư, khoảng thời gian, nhóm hàng và tỉnh. Bộ lọc áp dụng cho mọi màn hình.', ['tq', 'loc', 'khoanh']],
    ['Phần dưới xếp hạng nhà thầu, bệnh viện, nhóm hàng, kèm hợp đồng sắp hết hạn.', ['tq2', 'nt', 'khoanh'], ['tq2', 'cs', 'khoanh'], ['tq2', 'het', 'khoanh']]] },
  { ten: 'Thị phần của mình', tt: [
    ['Đường màu cam cho thấy thị phần tám quý gần đây.', ['tq', 'mnTp', 'bam'], ['tp', 'duong', 'khoanh']],
    ['Mục Vừa đổi hãng liệt kê nơi chuyển từ hãng này sang hãng khác trong lần thầu gần nhất.', ['tp', 'doi', 'khoanh']],
    ['Bảng nhóm hàng cho biết mình đang đứng thứ mấy và ai đang dẫn đầu.', ['tp2', 'nhom', 'khoanh']],
    ['Mục Cơ hội sắp tới là nơi đang dùng hãng khác và sắp hết hợp đồng. Bấm vào để xem chi tiết, đặt lịch nhắc.', ['tp2', 'ch', 'khoanh'], ['tp2', 'ch1', 'bam'], ['hd', 'hop', 'khoanh'], ['hd', 'lich', 'bam']]] },
  { ten: 'So với đối thủ', tt: [
    ['Chọn một hãng để so trực tiếp với hãng của mình.', ['tq', 'mnDt', 'bam'], ['dt', 'chip', 'khoanh'], ['dt', 'duong', 'khoanh'], ['dt', 'so', 'khoanh']],
    ['Xem hãng đó đang giữ hợp đồng ở đâu và ghi lại điều đã tìm hiểu.', ['dt2', 'giu', 'khoanh'], ['dt2', 'ghi', 'khoanh']]] },
  { ten: 'Hồ sơ bệnh viện', tt: [
    ['Mở danh sách cơ sở y tế rồi bấm vào một nơi.', ['tq', 'mnCs', 'bam'], ['cs0', 'hang', 'bam']],
    ['Bảng cho biết từng nhóm hàng đang dùng hãng nào, qua nhà thầu nào và còn bao nhiêu ngày.', ['cs1', 'dung', 'khoanh']],
    ['Bấm Theo dõi để nhận thông báo khi nơi này có kết quả mới.', ['cs1', 'theo', 'bam']]] },
  { ten: 'Bản đồ, hết hạn, tra cứu', tt: [
    ['Bản đồ tô đậm nhạt theo quy mô hoặc theo thị phần của mình. Bấm một tỉnh để xem riêng tỉnh đó.', ['bd', 'map', 'khoanh'], ['bd', 'tinh', 'khoanh']],
    ['Danh sách sắp hết hạn chia theo tháng, lọc được hãng của mình hoặc hãng khác.', ['hh', 'loc', 'khoanh'], ['hh', 'hang', 'khoanh']],
    ['Tra cứu không cần gõ dấu, tìm trong mọi dòng, xuất Excel một lần bấm.', ['tc0', 'tim', 'go', 'gang tay hung dong'], ['tc1', 'kq', 'khoanh'], ['tc1', 'xuat', 'bam']]] },
  { ten: 'Trên điện thoại', tt: [
    ['Cùng một ứng dụng, màn hình tự sắp lại cho điện thoại. Có nền sáng và nền tối.', ['dt3'], ['tqt']]] }] },
{ id: 'nguyen-ly', ten: 'Ứng dụng hoạt động thế nào', mota: 'Dữ liệu đi một chiều, từ tệp tải về đến màn hình điện thoại', b: [
  { ten: 'Dữ liệu nằm trong Google Sheet', tt: [
    ['Tệp kết quả trúng thầu tải về được đặt trong một thư mục Google Drive.', ['sd'], ['sd', 'tep', 'nhin', 2200], ['sd', 'drive', 'nhin', 2200]],
    ['Mỗi mặt hàng trúng thầu thành một dòng trong Google Sheet, mỗi thông tin nằm ở một cột.', ['lc1'], ['lc1', 'bang', 'nhin', 5200]]] },
  { ten: 'Apps Script là máy chủ', tt: [
    ['Apps Script là phần mã gắn với file Google Sheet, chạy trên máy của Google nên không cần bật máy tính.', ['sd', 'may', 'nhin', 4200]],
    ['Mỗi giờ một lần, máy chủ đọc tệp mới, thống nhất tên hãng, xếp nhóm hàng và bỏ dòng trùng.', ['lc2', 'h1', 'nhin', 3400], ['lc2', 'h2', 'nhin', 3400], ['lc2', 'h3', 'nhin', 3400]],
    ['Sau đó máy chủ nén mọi dòng thành một gói nhẹ để ứng dụng tải nhanh, và gửi email cho người đang theo dõi.', ['sd', 'may', 'nhin', 3400]]] },
  { ten: 'GitHub Pages mở thành trang web', tt: [
    ['Mã giao diện nằm trong một kho GitHub mang tên ứng dụng.', ['lc4', 'kho', 'nhin', 3400]],
    ['GitHub Pages đọc kho đó và mở thành trang web có địa chỉ riêng.', ['lc4', 'trang', 'nhin', 3400]],
    ['Trang web có nút Cài ứng dụng để đưa lên màn hình chính của điện thoại và máy tính.', ['lc4', 'may', 'nhin', 3400]]] },
  { ten: 'Ứng dụng tự cộng và vẽ biểu đồ', tt: [
    ['Khi mở, ứng dụng hỏi máy chủ có dữ liệu mới không, có thì tải về và lưu trên máy.', ['sd', 'app', 'nhin', 3000]],
    ['Ứng dụng đếm các dòng cùng hãng, cùng bệnh viện, cùng nhà thầu rồi vẽ thành biểu đồ.', ['lc3', 'dong', 'nhin', 2600], ['lc3', 'bieu', 'nhin', 4200]]] },
  { ten: 'Claude Code viết và sửa mã', tt: [
    ['Người dùng nói bằng lời thường. Claude Code viết mã rồi đẩy lên kho GitHub.', ['sd', 'nguoi', 'nhin', 2200], ['sd', 'claude', 'nhin', 2600], ['sd', 'github', 'nhin', 2600]],
    ['Lần sau muốn thêm tính năng thì mở lại đúng kho đó và nói tiếp.', ['sd', 'pages', 'nhin', 2400], ['sd']]] }] },
{ id: 'ba-phan', ten: 'Ba phần của ứng dụng', mota: 'Biết phần nào nằm ở đâu thì biết cần sửa ở đâu', loai: 'bang', cot: [
  ['dien-thoai', 'Giao diện', 'front-end'], ['maychu', 'Máy chủ', 'back-end'], ['tra-cuu', 'Dữ liệu', 'data']], hang: [
  ['Là gì', 'Màn hình, nút bấm, biểu đồ người dùng nhìn thấy', 'Phần đọc tệp, làm sạch, gửi email, kiểm tra người dùng', 'Các dòng kết quả trúng thầu và các bảng quy tắc'],
  ['Nằm ở đâu', 'Kho GitHub, chạy bằng GitHub Pages', 'Apps Script, trong file Google Sheet', 'Google Sheet và Google Drive của công ty'],
  ['Ai xem được', 'Ai có địa chỉ cũng mở được trang, nhưng chỉ thấy ô đăng nhập', 'Chỉ chủ file Google Sheet', 'Người có tên trong tab Người dùng, nhập đúng mã 6 số'],
  ['Sửa thế nào', 'Nhờ Claude Code, gộp vào kho là xong', 'Nhờ Claude Code sửa, rồi dán lại vào Apps Script', 'Sửa thẳng trên Google Sheet như bảng tính thường']] },
{ id: 'chuan-bi', ten: 'Chuẩn bị', mota: 'Ba tài khoản và năm tệp có sẵn, tải về dùng ngay', loai: 'cb', the: [
  ['cloud', 'Tài khoản Google', 'Chứa dữ liệu và chạy máy chủ. Nên lập một tài khoản riêng cho công việc này.'],
  ['kho', 'Tài khoản GitHub', 'Chứa mã ứng dụng và mở thành trang web. Gói thường 0 đồng là đủ.'],
  ['sao', 'Gói Claude có Claude Code', 'Từ gói Pro trở lên. Dùng để xây thêm và sửa ứng dụng bằng lời nói.']], tep: [
  ['Bảng dữ liệu mẫu', 'Bảng Google Sheet 11 tab, có sẵn 2.448 dòng kết quả', 'Mau-Google-Sheet-co-du-lieu.xlsx'],
  ['Mã máy chủ', 'Dán vào Apps Script', 'Ma.txt', 1],
  ['Tệp kết quả mẫu', 'Sáu tệp Excel tháng 12, để thử nạp dữ liệu mới', 'Tep-ket-qua-mau.zip'],
  ['Bộ khung ứng dụng', 'Toàn bộ mã giao diện, kéo thả lên GitHub', 'bo-khung-ung-dung.zip'],
  ['Bảng trống', 'Dùng khi chuyển sang dữ liệu của công ty', 'Mau-Google-Sheet-trong.xlsx']],
  ghi: 'Có hai cách làm. Cách nhanh là đi lần lượt các phần tiếp theo với bộ tệp có sẵn. Cách thứ hai là đưa prompt ở phần Prompt đầy đủ cho Claude Code để xây từ đầu.' },
{ id: 'google-sheet', ten: 'Tạo bảng dữ liệu', mota: 'Đưa bảng mẫu lên Google Sheet và làm quen từng tab', b: [
  { ten: 'Tải bảng mẫu về máy', tt: [
    ['Ở phần Chuẩn bị, bấm Tải về tại dòng Bảng dữ liệu mẫu.', ['cb', 'sheet', 'bam']]] },
  { ten: 'Đưa bảng mẫu lên Google Sheet', tt: [
    ['Mở thẻ mới, nhập sheets.new rồi nhấn Enter. Đặt tên bảng tính là Kết quả thầu.', ['tab', 'dc', 'go', 'sheets.new'], ['gs0', 'ten', 'go', 'Kết quả thầu']],
    ['Chọn Tệp, Nhập.', ['gs0', 'mtep', 'bam'], ['gs1', 'nhap', 'bam']],
    ['Mở thẻ Tải lên, bấm Duyệt qua rồi chọn tệp vừa tải về.', ['gs2', 'len', 'bam'], ['gs3', 'duyet', 'bam'], ['gs4', 'xl', 'bam'], ['gs4', 'mo', 'bam']],
    ['Ở ô Vị trí nhập, chọn Thay thế bảng tính, rồi bấm Nhập dữ liệu.', ['gs5', 'vt', 'chon', ['Tạo bảng tính mới', 'Chèn (các) trang tính mới', 'Thay thế bảng tính*']], ['gs5', 'nut', 'bam'], ['sk']]],
    ly: 'Không mở thẳng tệp .xlsx trên Google Drive, vì tệp Excel không có Apps Script. Cần nhập vào bảng tính Google như trên.' },
  { ten: 'Làm quen các tab', tt: [
    ['Tab Kết quả chứa toàn bộ dữ liệu, mỗi dòng là một mặt hàng trúng thầu. Máy chủ tự ghi, không cần gõ tay.', ['sk'], ['sk', 'dong', 'khoanh']],
    ['Tab Nhóm hàng chứa từ khóa. Tên hàng có từ khóa nào thì vào nhóm đó.', ['sn', 'cot', 'khoanh']],
    ['Tab Hãng gộp các cách viết của cùng một hãng, đánh dấu hãng của mình và hãng đối thủ.', ['sh', 'cot', 'khoanh'], ['sh', 'vai', 'khoanh']],
    ['Tab Người dùng quyết định ai được mở ứng dụng.', ['su', 'dong', 'khoanh']],
    ['Tab Tên cột giúp máy chủ nhận ra cột trong nhiều loại tệp khác nhau.', ['sc', 'cot', 'khoanh']]],
    ly: 'Cột Đơn giá trong bảng mẫu để trống. Khi cột này có số, ứng dụng tự hiện thêm cách đo theo giá trị.' }] },
{ id: 'may-chu', ten: 'Cài máy chủ Apps Script', mota: 'Làm một lần cho cả công ty', b: [
  { ten: 'Dán mã máy chủ', tt: [
    ['Ở phần Chuẩn bị, bấm Sao chép tại dòng Mã máy chủ.', ['cb', 'ma', 'bam']],
    ['Trong bảng Kết quả thầu, chọn Tiện ích mở rộng, Apps Script.', ['sk', 'ti', 'bam'], ['sk1', 'as', 'bam']],
    ['Nhấp vào vùng soạn thảo, nhấn Ctrl + A rồi Delete để xóa mã có sẵn.', ['a1', 'ma', 'bam'], ['a2', 'ma', 'khoanh']],
    ['Nhấn Ctrl + V để dán mã, rồi bấm biểu tượng Lưu.', ['a2x', 'ma', 'bam'], ['a3', 'luu', 'bam']]] },
  { ten: 'Chạy cài đặt lần đầu', tt: [
    ['Ở ô chọn hàm, chọn caiDat rồi bấm Chạy.', ['a3', 'ham', 'chon', ['onOpen', 'caiDat*', 'kiemTra', 'napTepMoi']], ['a3c', 'chay', 'bam']],
    ['Bấm Xem lại quyền rồi chọn tài khoản Google của mình.', ['a4', 'xem', 'bam'], ['a11', 'tk', 'bam']],
    ['Google báo chưa xác minh vì mã do chính mình dán vào. Bấm Nâng cao, rồi bấm dòng Đi tới Dự án không có tiêu đề.', ['a12', 'nc', 'bam'], ['a13', 'ct', 'bam']],
    ['Bấm Cho phép. Nếu Google hiện các ô chọn thì đánh dấu hết rồi bấm Tiếp tục.', ['a14', 'cp', 'bam']],
    ['Phần Nhật ký thực thi hiện các dòng như hình là đã xong. Google Drive có thêm thư mục Tep ket qua trung thau.', ['a4x', 'nk', 'khoanh'], ['dr', 'hs', 'khoanh']]] },
  { ten: 'Lấy địa chỉ máy chủ', tt: [
    ['Bấm Triển khai, chọn Tùy chọn triển khai mới.', ['a3c', 'tk', 'bam'], ['a5', 'moi', 'bam']],
    ['Bấm biểu tượng bánh răng, chọn Ứng dụng web.', ['a6', 'rang', 'bam'], ['a7', 'web', 'bam']],
    ['Mục Người có quyền truy cập chọn Bất kỳ ai, rồi bấm Triển khai.', ['a8', 'ai', 'chon', ['Chỉ mình tôi', 'Bất kỳ ai có Tài khoản Google', 'Bất kỳ ai*']], ['a9', 'nut', 'bam']],
    ['Sao chép địa chỉ kết thúc bằng /exec và lưu lại, lát nữa dán vào ứng dụng.', ['a15', 'sc', 'bam']]],
    ly: 'Chọn Bất kỳ ai để ứng dụng gọi được máy chủ. Dữ liệu chỉ trả cho người có tên trong tab Người dùng và nhập đúng mã 6 số.' },
  { ten: 'Kiểm tra', tt: [
    ['Dán địa chỉ vừa chép vào thẻ mới. Hiện dòng Máy chủ đang chạy là đúng.', ['tab', 'dc', 'go', EXEC], ['mc', 'dong', 'khoanh']],
    ['Quay lại Google Sheet và tải lại trang. Thanh menu có thêm mục Kết quả thầu.', ['sk2', 'mnu', 'khoanh']]] }] },
{ id: 'nap', ten: 'Nạp dữ liệu', mota: 'Kéo tệp vào thư mục, phần còn lại máy chủ tự làm', b: [
  { ten: 'Đưa tệp vào thư mục', tt: [
    ['Giải nén Tep-ket-qua-mau.zip. Bên trong có sáu tệp Excel giống tệp tải từ cổng đấu thầu.', ['x0', 'tep', 'khoanh']],
    ['Mở thư mục Tep ket qua trung thau trên Google Drive và kéo sáu tệp vào.', ['dr', 'hs', 'kep'], ['dr1', 'vung', 'bam'], ['dr2', 'tep', 'khoanh']]],
    ly: 'Máy chủ đọc tệp .xlsx, .csv và bảng tính Google. Tệp .xls đời cũ thì mở bằng Excel rồi lưu lại thành .xlsx.' },
  { ten: 'Nạp ngay để xem thử', tt: [
    ['Trong Google Sheet, chọn menu Kết quả thầu, Nạp tệp mới ngay.', ['sk2', 'mnu', 'bam'], ['sk3', 'nap', 'bam']],
    ['Góc dưới báo số dòng đã thêm và số dòng trùng đã bỏ.', ['sk4', 'bao', 'khoanh']],
    ['Tab Kết quả có thêm các dòng mới ở cuối bảng.', ['sk5', 'moi', 'khoanh']],
    ['Tab Tệp đã nạp ghi lại từng tệp để biết tệp nào đã đọc, tệp nào lỗi.', ['st', 'dong', 'khoanh']]] },
  { ten: 'Để máy chủ tự làm', tt: [
    ['Từ nay mỗi giờ máy chủ tự xem thư mục một lần. Có tệp mới thì nạp và gửi email, không có thì nghỉ.', ['sd', 'drive', 'nhin', 1800], ['sd', 'may', 'nhin', 2600], ['sd', 'app', 'nhin', 2000]]] },
  { ten: 'Chuyển sang dữ liệu của công ty', tt: [
    ['Khi đã quen, tạo một bảng mới từ tệp Bảng trống và làm lại các bước trên.', ['cb', 'trong', 'bam']],
    ['Tệp của công ty có tên cột khác thì thêm tên cột đó vào tab Tên cột.', ['sc', 'cot', 'khoanh']],
    ['Ở tab Hãng, cột Vai trò, chọn Của tôi cho hãng của mình và Đối thủ cho hãng cần theo dõi.', ['sh', 'vai', 'khoanh']]],
    ly: 'Sau khi sửa tab Nhóm hàng hoặc tab Hãng, chọn menu Kết quả thầu, Xếp lại nhóm hàng, tên hãng.' }] },
{ id: 'github', ten: 'Đưa ứng dụng lên GitHub', mota: 'Một kho mang tên ứng dụng, một địa chỉ để mở', b: [
  { ten: 'Tạo kho', tt: [
    ['Đăng nhập github.com, bấm dấu cộng ở góc trên, chọn New repository.', ['g1', 'cong', 'bam'], ['g2', 'moi', 'bam']],
    ['Nhập tên kho là tên ứng dụng, viết không dấu, ví dụ ket-qua-thau.', ['g3', 'ten', 'go', 'ket-qua-thau']],
    ['Để Public, bật Add README rồi bấm Create repository.', ['g3b', 'pub', 'khoanh'], ['g3b', 'doc', 'bam'], ['g3c', 'tao', 'bam']]],
    ly: 'Kho công khai chỉ chứa mã giao diện. Dữ liệu nằm trong Google Sheet nên người ngoài không xem được.' },
  { ten: 'Tải bộ khung lên', tt: [
    ['Giải nén bo-khung-ung-dung.zip và mở thư mục ket-qua-thau bên trong.', ['x1', 'tm', 'kep']],
    ['Trong kho vừa tạo, bấm Add file, chọn Upload files.', ['g4', 'add', 'bam'], ['g5', 'len', 'bam']],
    ['Nhấn Ctrl + A để chọn hết tệp và thư mục, kéo vào khung trên trang GitHub.', ['x2', 'tat', 'khoanh'], ['g6', 'vung', 'bam']],
    ['Đợi tệp tải xong rồi bấm Commit changes.', ['g7', 'cm', 'bam'], ['g8', 'ds', 'khoanh']]],
    ly: 'Tệp index.html phải nằm ngoài cùng của kho, không nằm trong thư mục con.' },
  { ten: 'Nối với máy chủ', tt: [
    ['Bấm vào tệp cau-hinh.js, rồi bấm biểu tượng bút chì.', ['g8', 'ch', 'bam'], ['g9', 'but', 'bam']],
    ['Dán địa chỉ máy chủ vào giữa hai dấu nháy ở dòng mayChu.', ['g10', 'mc', 'go', "'" + EXEC + "',"]],
    ['Bấm Commit changes để lưu.', ['g10b', 'cm', 'bam']]],
    ly: 'Để trống dòng này thì ứng dụng chạy bằng dữ liệu mẫu, vẫn xem thử được mọi màn hình.' },
  { ten: 'Bật GitHub Pages', tt: [
    ['Trong kho, mở Settings, chọn Pages ở cột bên trái.', ['g8', 'set', 'bam'], ['g11', 'pg', 'bam']],
    ['Ở mục Branch, chọn main rồi bấm Save.', ['g12', 'nhanh', 'chon', ['None', 'main*']], ['g12b', 'luu', 'bam']],
    ['Đợi một đến hai phút rồi tải lại trang. Địa chỉ của ứng dụng hiện ở đầu trang, bấm Visit site để mở.', ['g13', 'link', 'khoanh'], ['g13', 'mo', 'bam']]] },
  { ten: 'Đăng nhập lần đầu', tt: [
    ['Nhập email đã dùng để cài máy chủ, bấm Gửi mã.', ['dn1', 'em', 'go', 'ban@congty.com'], ['dn1', 'nut', 'bam']],
    ['Mở email lấy mã 6 số rồi nhập vào ứng dụng. Mỗi máy chỉ cần nhập một lần.', ['h3', 'thu', 'khoanh'], ['dn2', 'ma', 'go', MA6], ['dn2', 'nut', 'bam'], ['tq']],
    ['Chép địa chỉ ứng dụng vào tab Cấu hình để email có nút Mở ứng dụng.', ['sg', 'dc', 'go', DCAPP]]] }] },
{ id: 'claude-code', ten: 'Làm việc với Claude Code', mota: 'Claude Code đọc và sửa mã ngay trong kho GitHub, người dùng chỉ cần nói', b: [
  { ten: 'Nối Claude Code với GitHub', tt: [
    ['Mở claude.ai/code và đăng nhập bằng tài khoản Claude.', ['tab', 'dc', 'go', 'claude.ai/code'], ['c1']],
    ['Bấm nối GitHub rồi cho phép.', ['c1', 'noi', 'bam'], ['c2', 'cp', 'bam']],
    ['Cài Claude GitHub App cho kho ket-qua-thau. Chọn Only select repositories, chọn kho, rồi bấm Install.', ['c2b', 'chon', 'khoanh'], ['c2b', 'cai', 'bam']]],
    ly: 'Nên chỉ cấp quyền cho đúng kho của ứng dụng, không cấp cho mọi kho.' },
  { ten: 'Nói điều cần làm', tt: [
    ['Ở hàng dưới ô nhập, chọn kho ket-qua-thau.', ['c3', 'kho', 'bam'], ['c3k', 'kq', 'bam']],
    ['Gõ hoặc nói bằng tiếng Việt, rồi gửi.', ['c3b', 'o', 'go', 'Thêm biểu đồ thị phần theo tỉnh vào màn hình Thị phần của mình, chỉ hiện mười tỉnh lớn nhất'], ['c3c', 'gui', 'bam']],
    ['Claude Code tự đọc mã, sửa, mở ứng dụng để thử và gửi ảnh kết quả.', ['c4']]] },
  { ten: 'Xem ảnh và gộp vào ứng dụng', tt: [
    ['Chưa vừa ý thì nhắn tiếp ngay bên dưới, không cần làm lại từ đầu.', ['c5', 'anh', 'khoanh'], ['c5', 'o', 'go', 'Sắp xếp từ thị phần cao xuống thấp giúp tôi']],
    ['Vừa ý thì bấm Create PR, sang GitHub bấm Merge pull request. Có thể nhắn Claude Code gộp giúp.', ['c5b', 'pr', 'bam'], ['g14', 'gop', 'bam'], ['g14b', 'xac', 'bam']],
    ['Một đến hai phút sau, mọi máy đã cài đều có bản mới khi mở lại ứng dụng.', ['dt3']]] },
  { ten: 'Khi phải sửa máy chủ', tt: [
    ['Claude Code sửa tệp may-chu/Ma.gs trong kho và báo cần dán lại. Mở tệp đó trên GitHub, bấm biểu tượng sao chép.', ['g15', 'sao', 'bam']],
    ['Mở Apps Script, xóa mã cũ, dán mã mới, bấm Lưu.', ['a2x', 'ma', 'bam'], ['a3', 'luu', 'bam']],
    ['Chọn Triển khai, Quản lý các lần triển khai, bấm bút chì, đổi Phiên bản thành Phiên bản mới rồi bấm Triển khai.', ['a5', 'ql', 'bam'], ['a16', 'but', 'bam'], ['a16b', 'pb', 'chon', ['Phiên bản 1', 'Phiên bản mới*']], ['a16b', 'nut', 'bam']]],
    ly: 'Làm đúng cách này thì địa chỉ máy chủ giữ nguyên. Muốn GitHub tự làm bước dán, xem mẫu Nối máy chủ tự động ở phần Cải tiến.' },
  { ten: 'Cho Claude xem Google Sheet', tt: [
    ['Trong claude.ai, mở Settings, Connectors, chọn Google Drive rồi bấm Connect.', ['c6', 'gd', 'bam']],
    ['Từ đó có thể nhờ Claude đọc bảng để tìm tên hãng viết sai, gợi ý từ khóa cho nhóm hàng còn thiếu.', ['c7', 'o', 'go', 'Đọc tab Kết quả trong bảng Kết quả thầu, tìm tên hãng viết khác nhau của cùng một hãng'], ['sh', 'cot', 'khoanh']]],
    ly: 'Bước này không bắt buộc. Có thể chép vài chục dòng từ Google Sheet rồi dán vào cuộc trò chuyện.' }] },
{ id: 'prompt', ten: 'Prompt đầy đủ', mota: 'Điền vài thông tin, sao chép và dán vào Claude Code', loai: 'pr' },
{ id: 'cai-app', ten: 'Cài ứng dụng', mota: 'Điện thoại và máy tính cùng dùng một địa chỉ', b: [
  { ten: 'Máy tính', tt: [
    ['Mở địa chỉ ứng dụng bằng Chrome hoặc Edge, bấm Cài ứng dụng ở góc dưới bên trái.', ['tq', 'cai', 'bam']],
    ['Trình duyệt hỏi lại, bấm Cài đặt.', ['tqc', 'nut', 'bam']],
    ['Ứng dụng mở thành cửa sổ riêng, biểu tượng nằm trên thanh tác vụ.', ['wa'], ['wa', 'bt', 'khoanh']]],
    ly: 'Với Safari trên máy Mac, chọn Tệp, Thêm vào Dock.' },
  { ten: 'iPhone, iPad', tt: [
    ['Mở địa chỉ ứng dụng bằng Safari, bấm nút Chia sẻ.', ['i1', 'cs', 'bam']],
    ['Kéo xuống, chọn Thêm vào MH chính.', ['i2', 'them', 'bam']],
    ['Bấm Thêm. Biểu tượng xuất hiện trên màn hình chính.', ['i3', 'ok', 'bam'], ['i4', 'app', 'bam'], ['i5']]],
    ly: 'Không thấy nút Chia sẻ thì bấm nút ba chấm ở góc trang trước.' },
  { ten: 'Điện thoại Android', tt: [
    ['Mở địa chỉ ứng dụng bằng Chrome, bấm Thêm ở góc dưới, rồi bấm Cài ứng dụng lên điện thoại.', ['n1', 'them', 'bam'], ['n2', 'cai', 'bam']],
    ['Bấm Cài đặt. Biểu tượng xuất hiện cùng các ứng dụng khác.', ['n3', 'ok', 'bam'], ['i4', 'app', 'khoanh']]],
    ly: 'Mở liên kết trong Zalo hoặc Facebook thì chưa cài được. Bấm nút ba chấm rồi chọn mở bằng trình duyệt.' },
  { ten: 'Mời đồng nghiệp', tt: [
    ['Thêm email đồng nghiệp vào tab Người dùng, cột Đang dùng chọn Có.', ['su', 'them', 'go', 'lan@congty.com']],
    ['Gửi địa chỉ ứng dụng. Đồng nghiệp nhập email, nhận mã 6 số là dùng được.', ['dn1', 'em', 'go', 'lan@congty.com'], ['dn1', 'nut', 'bam']],
    ['Khi có người nghỉ việc, đổi cột Đang dùng thành Không. Ứng dụng trên máy người đó khóa ở lần mở kế tiếp.', ['su2', 'khong', 'khoanh']]] }] },
{ id: 'thong-bao', ten: 'Thông báo và email', mota: 'Dữ liệu mới về lúc nào thì báo đúng người lúc đó', b: [
  { ten: 'Thông báo trong ứng dụng', tt: [
    ['Chuông ở góc trên báo số kết quả mới kể từ lần xem trước.', ['tq', 'moi', 'bam'], ['tb', 'nhom', 'khoanh']],
    ['Nơi đang theo dõi, hãng của mình và đối thủ được đánh dấu để đọc trước.', ['tb', 'moi2', 'khoanh']]] },
  { ten: 'Email khi có kết quả mới', tt: [
    ['Máy chủ nạp tệp xong thì gửi email ngay cho người chọn Khi có kết quả mới.', ['hm0', 'thu', 'khoanh']],
    ['Đầu thư là nơi đang theo dõi, sau đó là số mặt hàng theo nhóm và nút Mở ứng dụng.', ['h1', 'than', 'khoanh']]] },
  { ten: 'Bản tin sáng thứ Hai', tt: [
    ['Bản tin tổng hợp tuần qua, nhà thầu trúng nhiều nhất và hợp đồng sắp hết hạn trong 90 ngày.', ['h2', 'than', 'khoanh']]] },
  { ten: 'Chọn cách nhận', tt: [
    ['Mỗi người tự chọn trong ứng dụng, mục Cài đặt.', ['tq', 'mnCd', 'bam'], ['cd', 'em', 'khoanh']],
    ['Người quản lý có thể đặt sẵn ở tab Người dùng. Cột Tỉnh quan tâm để trống là nhận cả nước.', ['su', 'nhan', 'khoanh']],
    ['Muốn xem thử, chọn menu Kết quả thầu, Gửi thử bản tin cho tôi.', ['sk3', 'thu', 'bam']]],
    ly: 'Tài khoản Gmail thường gửi được tới 100 người nhận mỗi ngày.' }] },
{ id: 'noi-bot', ten: 'Nối BOT và nghiên cứu đối thủ', mota: 'BOT tải kết quả về, ứng dụng tự đọc', b: [
  { ten: 'Cho BOT đưa tệp về', tt: [
    ['BOT Hồ sơ thầu tải danh mục hàng hóa trúng thầu và đưa vào thư mục Ho so thau trên Google Drive.', ['db', 'hs', 'kep'], ['db1', 'kq', 'kep']],
    ['Mở thư mục Ket qua trung thau và chép địa chỉ trên thanh trình duyệt.', ['db2', 'dc', 'khoanh']],
    ['Dán vào tab Cấu hình, ô Thư mục chứa tệp kết quả, cách địa chỉ cũ bằng dấu chấm phẩy.', ['sg', 'tm', 'go', 'https://drive.google.com/…/1aB…; https://drive.google.com/…/1xY…']]],
    ly: 'BOT và máy chủ nên dùng chung một tài khoản Google. Dùng hai tài khoản thì chia sẻ thư mục cho tài khoản chạy máy chủ.' },
  { ten: 'Theo dõi thêm bệnh viện', tt: [
    ['Trong ứng dụng, mở hồ sơ bệnh viện rồi bấm Theo dõi.', ['cs1', 'theo', 'bam']],
    ['Mở mục Đang theo dõi, bấm Chép để lấy danh sách.', ['tq', 'mnTd', 'bam'], ['td', 'chep', 'bam']],
    ['Mở BOT, tìm từng tên trong danh sách và bấm Thêm. Từ hôm sau BOT tự lấy kết quả của các nơi này.', ['bot2', 'them', 'bam']]] },
  { ten: 'Ghi chép về đối thủ', tt: [
    ['Ở màn hình Đối thủ, bấm Thêm ghi chép.', ['dt2', 'them', 'bam']],
    ['Chọn chủ đề, ghi nội dung và nguồn rồi lưu. Cả nhóm cùng xem được.', ['gc', 'form', 'khoanh'], ['gc', 'nut', 'bam'], ['dt2', 'ghi', 'khoanh']]],
    ly: 'Phần Cải tiến có mẫu nhờ Claude tìm hiểu đối thủ từ tài liệu công khai.' }] },
{ id: 'cai-tien', ten: 'Cải tiến bằng lời nói', mota: 'Mở đúng kho của ứng dụng trong Claude Code, dán một mẫu dưới đây rồi sửa phần trong ngoặc', loai: 'mau' },
{ id: 'hoi-dap', ten: 'Sự cố thường gặp', mota: 'Tìm đúng tình huống rồi làm theo', loai: 'hoi', hoi: [
  ['Ứng dụng vẫn hiện dữ liệu mẫu', 'Mở tệp cau-hinh.js trên GitHub, kiểm tra dòng mayChu đã có địa chỉ kết thúc bằng /exec. Đợi hai phút rồi tải lại trang.'],
  ['Báo email chưa có trong danh sách', 'Thêm email vào tab Người dùng và chọn Có ở cột Đang dùng.'],
  ['Không nhận được mã 6 số', 'Tìm trong mục Thư rác. Nếu vẫn không có, chọn menu Kết quả thầu, Kiểm tra cài đặt để xem số email còn gửi được trong ngày.'],
  ['Đã kéo tệp mà không có dòng mới', 'Mở tab Tệp đã nạp, xem cột Ghi chú. Báo không thấy dòng tiêu đề thì thêm tên cột của tệp vào tab Tên cột.'],
  ['Nhiều hàng ở mục Chưa xếp nhóm', 'Thêm từ khóa vào tab Nhóm hàng rồi chọn menu Kết quả thầu, Xếp lại nhóm hàng, tên hãng.'],
  ['Đã dán mã mới mà máy chủ vẫn như cũ', 'Cần đổi Phiên bản thành Phiên bản mới trong Quản lý các lần triển khai. Chỉ bấm Lưu là chưa đủ.'],
  ['Trang báo 404', 'Kiểm tra tệp index.html nằm ngoài cùng của kho và mục Pages đã chọn nhánh main.'],
  ['Dữ liệu có bị lộ không', 'Kho GitHub chỉ có mã. Dữ liệu ở Google Sheet của công ty, máy chủ chỉ trả cho người đăng nhập đúng. Không đưa bảng dữ liệu, email hay khóa vào kho.']] },
{ id: 'mo-rong', ten: 'Dùng cho mọi loại dữ liệu', mota: 'Đổi tệp đầu vào và màn hình đầu ra, còn cách làm giữ nguyên', loai: 'mr', chuoi: [['file-text', 'Tệp dữ liệu', 'Excel, biểu mẫu, email'], ['tra-cuu', 'Google Sheet', 'mỗi việc một dòng'], ['maychu', 'Apps Script', 'làm sạch, gửi email'], ['globe', 'GitHub Pages', 'trang web có địa chỉ'], ['dien-thoai', 'Ứng dụng', 'cài trên máy']], vd: [
  ['Doanh số theo đại lý', 'Tệp bán hàng hằng tháng', 'Đại lý nào tăng, mặt hàng nào chậm, còn thiếu bao nhiêu so với kế hoạch'],
  ['Tồn kho và hạn dùng', 'Tệp xuất nhập từ phần mềm kho', 'Lô sắp hết hạn, mặt hàng sắp hết, lượng cần đặt thêm'],
  ['Giá trên thị trường', 'Bảng giá thu thập hằng tuần', 'Giá của mình đứng ở đâu, đối thủ vừa đổi giá lúc nào'],
  ['Hồ sơ đăng ký lưu hành', 'Danh mục công bố', 'Hồ sơ nào sắp hết hiệu lực, hãng nào vừa có sản phẩm mới'],
  ['Khảo sát khách hàng', 'Câu trả lời Google Form', 'Khách hài lòng điểm nào, ý kiến nào lặp lại nhiều'],
  ['Công nợ', 'Sổ công nợ kế toán', 'Khoản nào quá hạn, khách nào cần nhắc trong tuần']],
  prompt: 'Tôi đã có ứng dụng phân tích kết quả thầu trong kho này, gồm giao diện trên GitHub Pages, máy chủ Apps Script và dữ liệu ở Google Sheet. Hãy đọc CLAUDE.md và toàn bộ mã.\n\nTôi muốn làm một ứng dụng mới theo đúng cách đó cho dữ liệu [loại dữ liệu, ví dụ doanh số theo đại lý]. Tệp đầu vào của tôi có các cột [liệt kê tên cột]. Tôi muốn trả lời được những câu hỏi sau: [ba đến năm câu hỏi cần xem mỗi ngày].\n\nTrước khi viết mã, hãy hỏi tôi những điều còn thiếu, đề xuất các tab của Google Sheet, các màn hình và cách tính từng con số. Tôi đồng ý thì mới làm, dùng dữ liệu bịa để chụp ảnh từng màn hình cho tôi xem trước.' }
];
