/* LỜI HƯỚNG DẪN. Sửa chữ ở tệp này rồi chạy: node _src/ung-dung/dung-hd.cjs
   P: phần; b: bước; tt: thao tác [câu chữ, cảnh, cảnh…]; ly: lưu ý.
   Cảnh = [màn hình, chỗ thao tác, việc làm, chữ gõ / danh sách chọn]; việc: bam kep phai go dan chon khoanh nhin; không có chỗ ⇒ nhìn toàn màn hình. */
const TV = '../tai-ve/ung-dung-thau/', EXEC = 'https://script.google.com/macros/s/AKfycb…/exec', DCAPP = 'https://ten-cua-ban.github.io/ket-qua-thau/';
const BIA = { tren: 'Nghiên cứu thị trường', ten: 'Xây ứng dụng phân tích kết quả thầu', mota: 'Từ tệp kết quả trúng thầu đến ứng dụng cài trên điện thoại và máy tính, không cần biết lập trình', nut: 'Xem hướng dẫn', nut2: 'Mở ứng dụng mẫu', nut3: 'Tải giao diện mẫu' };
const NGAN = { 'cong-dung': 'Giới thiệu', 'nguyen-ly': 'Nguyên lý', 'chuan-bi': 'Chuẩn bị', 'google-sheet': 'Dữ liệu', 'may-chu': 'Máy chủ', github: 'GitHub', 'claude-code': 'Claude Code', 'cai-app': 'Cài ứng dụng', 'thong-bao': 'Thông báo', 'cai-tien': 'Cải tiến', 'hoi-dap': 'Sự cố', 'mo-rong': 'Mở rộng' };
const P = [
{ id: 'cong-dung', ten: 'Công dụng', mota: 'Dành cho công ty dược, vật tư và thiết bị y tế có hàng đấu thầu tại bệnh viện công. Ví dụ trong bài là một hãng dược có thuốc ở sáu nhóm điều trị', loai: 'the', the: [
  ['tong-quan', 'Dung lượng thị trường', 'Các bệnh viện mua bao nhiêu mỗi năm, hãng mình đang cung cấp bao nhiêu, phần còn lại nằm ở đâu.'],
  ['ban-do', 'Khách hàng cần follow', 'Gói đang mời thầu và hợp đồng sắp hết hạn, việc gần nhất nằm trên cùng, có bản đồ bên cạnh.'],
  ['goi-thau', 'Gói thầu', 'Xếp theo bốn bước, từ kế hoạch, đang mời thầu, chờ kết quả đến có kết quả.'],
  ['doi-thu', 'Đối thủ', 'Thị phần từng hãng qua các năm, xem riêng thuốc generic và biệt dược gốc, kèm giá trúng bình quân.'],
  ['dia-ban', 'Thẻ bệnh viện', 'Mỗi thuốc đang dùng hãng nào, qua nhà thầu nào, đơn giá bao nhiêu, khi nào hết hợp đồng.'],
  ['tra-cuu', 'Tra cứu và Excel', 'Gõ không dấu tên thuốc, hãng, nhà thầu hoặc bệnh viện. Tải Excel đúng phần đang xem.'],
  ['chuong', 'Thông báo và email', 'Có kết quả mới thì báo ngay, sáng thứ Hai có bản tin tuần.'],
  ['dien-thoai', 'Cài như ứng dụng', 'Có biểu tượng trên màn hình chính, mất mạng vẫn xem được dữ liệu đã tải.']] },
{ id: 'xem-thu', ten: 'Ứng dụng hoàn chỉnh', mota: 'Ảnh chụp từ ứng dụng mẫu. Tên bệnh viện, công ty, hãng, tên thuốc, số lượng và đơn giá đều do máy đặt', b: [
  { ten: 'Tổng quan', tt: [
    ['Hàng đầu cho biết các bệnh viện mua bao nhiêu mỗi năm, hãng mình đang cung cấp bao nhiêu và còn lại bao nhiêu.', ['tq'], ['tq', 'so', 'khoanh']],
    ['Thanh màu chia thị trường thành năm phần. Màu vàng là hãng của mình, màu đỏ là gói chưa thấy nhà phân phối của mình dự.', ['tq', 'thanh', 'khoanh'], ['tq', 'nam', 'khoanh']],
    ['Bấm vào một màu để xem danh sách bệnh viện tạo nên con số đó.', ['tq', 'big1', 'bam'], ['ph', 'the', 'khoanh']],
    ['Phần Thị phần từng nhóm điều trị đặt hãng mình cạnh đối thủ lớn nhất.', ['tq2', 'sp', 'khoanh']],
    ['Bốn ô Việc cần làm mở đúng nhóm khách hàng cần chăm sóc.', ['tq2', 'viec', 'khoanh']]] },
  { ten: 'Chọn nhóm điều trị, loại thuốc', tt: [
    ['Mỗi tab là một nhóm điều trị. Bấm tab nào thì mọi màn hình chỉ hiện nhóm đó.', ['tq', 'nhom', 'khoanh'], ['tq', 'tim', 'bam'], ['tq3', 'nhom', 'khoanh']],
    ['Hàng dưới là các phân nhóm. Chọn một phân nhóm để xem từng hoạt chất.', ['tq3', 'phan', 'khoanh'], ['tq3', 'ha', 'bam'], ['tq4', 'phan', 'khoanh']],
    ['Nút Generic và Biệt dược gốc tách hai loại thuốc, vì bệnh viện mời thầu ở hai gói khác nhau.', ['tq', 'loai', 'khoanh'], ['tq', 'goc', 'bam'], ['tq5', 'so', 'khoanh']],
    ['Ô Dạng bào chế để xem riêng bột pha tiêm, viên nén, khí dung và các dạng khác.', ['tq', 'dang', 'khoanh']]] },
  { ten: 'Bản đồ thầu', tt: [
    ['Bên trái là khách hàng cần follow, việc gần hạn nhất nằm trên cùng.', ['tq', 'mnBd', 'bam'], ['bd', 'ds', 'khoanh']],
    ['Bấm một dòng, thẻ ở giữa hiện chi tiết của gói thầu hoặc bệnh viện đó.', ['bd', 'dong', 'bam'], ['bd', 'the', 'khoanh']],
    ['Bản đồ đổi được giữa số khách hàng cần follow, dung lượng và thị phần. Bấm một tỉnh để xem riêng tỉnh đó.', ['bd', 'ban', 'khoanh'], ['bd', 'tp', 'bam'], ['bd2', 'ban', 'khoanh']]] },
  { ten: 'Gói thầu', tt: [
    ['Bốn ô trên cùng là bốn bước của gói thầu. Bấm vào ô nào thì danh sách hiện các gói ở bước đó.', ['tq', 'mnGt', 'bam'], ['gt', 'buoc', 'khoanh']],
    ['Thẻ gói thầu cho biết còn mấy ngày đóng thầu, giá trị kế hoạch và nhà phân phối của mình đã dự chưa.', ['gt', 'the', 'khoanh'], ['gt', 'so', 'khoanh']],
    ['Bấm ngôi sao để theo dõi. Khi gói có kết quả, chuông và email sẽ báo.', ['gt', 'sao', 'bam']]] },
  { ten: 'Đối thủ', tt: [
    ['Danh sách xếp hạng các hãng theo giá trị trúng thầu trong 12 tháng qua.', ['tq', 'mnDt', 'bam'], ['dt', 'ds', 'khoanh']],
    ['Thẻ của mỗi hãng đặt thị phần hãng đó cạnh hãng mình qua các năm.', ['dt', 'the', 'khoanh'], ['dt', 'nam', 'khoanh']],
    ['Kéo xuống để so từng nhóm điều trị. Chọn một phân nhóm thì so từng hoạt chất, kèm giá trúng bình quân của hai bên.', ['dt2', 'sp', 'khoanh']]] },
  { ten: 'Thẻ bệnh viện, thẻ hoạt chất', tt: [
    ['Thẻ bệnh viện ghi từng thuốc đang dùng hãng nào, qua nhà thầu nào, đơn giá và tháng hết hợp đồng.', ['cs1', 'the', 'khoanh'], ['cs2', 'sp', 'khoanh']],
    ['Bấm Nhắc trước khi hết hạn để thêm ngày nhắc vào lịch.', ['cs2', 'lich', 'bam']],
    ['Thẻ hoạt chất có sáu mục. Mục Tên thuốc xếp thuốc của từng hãng theo nhóm thầu, kèm giá trúng bình quân.', ['tq4', 'hang', 'bam'], ['sp', 'tab', 'khoanh'], ['sp', 'tt', 'bam'], ['sp2', 'the', 'khoanh']]] },
  { ten: 'Theo dõi, tra cứu', tt: [
    ['Mọi nơi đã bấm ngôi sao nằm chung ở màn hình Theo dõi.', ['tq', 'mnTd', 'bam'], ['td', 'bv', 'khoanh'], ['td', 'goi', 'khoanh']],
    ['Mục Thêm có nhà thầu, địa bàn, hợp đồng của hãng mình và tra cứu.', ['tq', 'mnTh', 'bam'], ['th', 'o4', 'khoanh'], ['nt', 'the', 'khoanh'], ['hd', 'thang', 'khoanh']],
    ['Tra cứu không cần gõ dấu. Bấm Tải Excel để lấy đúng phần đang xem.', ['tc0', 'tim', 'go', 'meropenem hung dong'], ['tc1', 'kq', 'khoanh'], ['tc1', 'xuat', 'bam']]] },
  { ten: 'Trên điện thoại', tt: [
    ['Cùng một ứng dụng, màn hình tự sắp lại cho điện thoại.', ['dt3']]] }] },
{ id: 'giao-dien-mau', ten: 'Tệp giao diện mẫu', mota: 'Một tệp HTML có sẵn dữ liệu mẫu, tải về bấm thử trước khi tự làm', b: [
  { ten: 'Tải về và mở', tt: [
    ['Ở phần Chuẩn bị, bấm Tải về tại dòng Tệp giao diện mẫu. Trang đầu của bài này cũng có nút tải.', ['cb', 'mau', 'bam']],
    ['Mở thư mục Tải xuống, nhấp đúp vào tệp giao-dien-mau.html.', ['x3', 'gd', 'kep']],
    ['Ứng dụng mở ngay trong trình duyệt, không cần mạng và không cần đăng nhập.', ['gdm']]],
    ly: 'Nên mở tệp này trên máy tính. Trên điện thoại thì bấm Mở ứng dụng mẫu ở trang đầu.' },
  { ten: 'Làm quen thao tác', tt: [
    ['Lần đầu mở, ứng dụng chỉ lần lượt mười hai chỗ trên màn hình. Bấm Tiếp để sang chỗ kế tiếp.', ['gdm', 'khung', 'khoanh'], ['gdm', 'tiep', 'bam']],
    ['Muốn xem lại thì vào Thêm, bấm Làm quen thao tác.', ['tq', 'mnTh', 'bam'], ['th', 'quen', 'bam']]] },
  { ten: 'Thử trên dữ liệu mẫu', tt: [
    ['Vào Thêm, mở mục Hãng của mình, chọn một hãng khác. Mọi con số và màu vàng chuyển theo hãng vừa chọn.', ['th', 'cd', 'bam'], ['cd', 'minh', 'khoanh']],
    ['Bấm ngôi sao, thêm ghi chép, tải Excel thoải mái. Mọi thay đổi chỉ lưu trên máy đang dùng.', ['gt', 'sao', 'bam'], ['gc', 'nut', 'bam'], ['tc1', 'xuat', 'bam']],
    ['Thấy chỗ nào muốn khác đi thì ghi lại, đến phần Làm việc với Claude Code sẽ nhờ sửa.', ['dt', 'ds', 'khoanh']]] }] },
{ id: 'nguyen-ly', ten: 'Ứng dụng hoạt động thế nào', mota: 'Dữ liệu đi một chiều, từ tệp tải về đến màn hình điện thoại', b: [
  { ten: 'Dữ liệu nằm trong Google Sheet', tt: [
    ['Tệp kết quả trúng thầu tải về được đặt trong một thư mục Google Drive.', ['sd'], ['sd', 'tep', 'nhin', 2200], ['sd', 'drive', 'nhin', 2200]],
    ['Mỗi mặt hàng trúng thầu thành một dòng trong Google Sheet, mỗi thông tin nằm ở một cột.', ['lc1'], ['lc1', 'bang', 'nhin', 5200]]] },
  { ten: 'Apps Script là máy chủ', tt: [
    ['Apps Script là phần mã gắn với file Google Sheet, chạy trên máy của Google nên không cần bật máy tính.', ['sd', 'may', 'nhin', 4200]],
    ['Mỗi giờ một lần, máy chủ đọc tệp mới, thống nhất tên hãng, xếp hoạt chất, loại thuốc và bỏ dòng trùng.', ['lc2', 'h1', 'nhin', 3400], ['lc2', 'h2', 'nhin', 3400], ['lc2', 'h3', 'nhin', 3400]],
    ['Sau đó máy chủ nén mọi dòng thành một gói nhẹ để ứng dụng tải nhanh, và gửi email cho người đang theo dõi.', ['sd', 'may', 'nhin', 3400]]] },
  { ten: 'GitHub Pages mở thành trang web', tt: [
    ['Mã giao diện nằm trong một kho GitHub mang tên ứng dụng.', ['lc4', 'kho', 'nhin', 3400]],
    ['GitHub Pages đọc kho đó và mở thành trang web có địa chỉ riêng.', ['lc4', 'trang', 'nhin', 3400]],
    ['Trang web có nút Cài ứng dụng để đưa lên màn hình chính của điện thoại và máy tính.', ['lc4', 'may', 'nhin', 3400]]] },
  { ten: 'Ứng dụng tự cộng và vẽ biểu đồ', tt: [
    ['Khi mở, ứng dụng hỏi máy chủ có dữ liệu mới không, có thì tải về và lưu trên máy.', ['sd', 'app', 'nhin', 3000]],
    ['Ứng dụng cộng giá trị các dòng cùng hãng, cùng bệnh viện, cùng nhà thầu rồi vẽ thành biểu đồ.', ['lc3', 'dong', 'nhin', 2600], ['lc3', 'bieu', 'nhin', 4200]]] },
  { ten: 'Claude Code viết và sửa mã', tt: [
    ['Người dùng nói bằng lời thường. Claude Code viết mã rồi đẩy lên kho GitHub.', ['sd', 'nguoi', 'nhin', 2200], ['sd', 'claude', 'nhin', 2600], ['sd', 'github', 'nhin', 2600]],
    ['Lần sau muốn thêm tính năng thì mở lại đúng kho đó và nói tiếp.', ['sd', 'pages', 'nhin', 2400], ['sd']]] }] },
{ id: 'ba-phan', ten: 'Ba phần của ứng dụng', mota: 'Biết phần nào nằm ở đâu thì biết cần sửa ở đâu', loai: 'bang', cot: [
  ['dien-thoai', 'Giao diện', 'front-end'], ['maychu', 'Máy chủ', 'back-end'], ['tra-cuu', 'Dữ liệu', 'data']], hang: [
  ['Là gì', 'Màn hình, nút bấm, biểu đồ người dùng nhìn thấy', 'Phần đọc tệp, làm sạch, gửi email, kiểm tra người dùng', 'Các dòng kết quả trúng thầu, gói thầu và các bảng quy tắc'],
  ['Nằm ở đâu', 'Kho GitHub, chạy bằng GitHub Pages', 'Apps Script, trong file Google Sheet', 'Google Sheet và Google Drive của công ty'],
  ['Ai xem được', 'Ai có địa chỉ cũng mở được trang, nhưng chỉ thấy ô đăng nhập', 'Chỉ chủ file Google Sheet', 'Người có tên trong tab Người dùng, nhập đúng mã 6 số'],
  ['Sửa thế nào', 'Nhờ Claude Code, gộp vào kho là xong', 'Nhờ Claude Code sửa, rồi dán lại vào Apps Script', 'Sửa thẳng trên Google Sheet như bảng tính thường']] },
{ id: 'chuan-bi', ten: 'Chuẩn bị', mota: 'Ba tài khoản và sáu tệp có sẵn, tải về dùng ngay', loai: 'cb', the: [
  ['cloud', 'Tài khoản Google', 'Chứa dữ liệu và chạy máy chủ. Nên lập một tài khoản riêng cho công việc này.'],
  ['kho', 'Tài khoản GitHub', 'Chứa mã ứng dụng và mở thành trang web. Gói thường 0 đồng là đủ.'],
  ['sao', 'Gói Claude có Claude Code', 'Từ gói Pro trở lên. Dùng để xây thêm và sửa ứng dụng bằng lời nói.']], tep: [
  ['Tệp giao diện mẫu', 'Một tệp HTML kèm dữ liệu mẫu, bấm thử được ngay', 'giao-dien-mau.html', 0, 'monitor', 'mau'],
  ['Bảng dữ liệu mẫu', `Google Sheet 12 tab, ${SODONG.toLocaleString('vi-VN')} dòng kết quả và ${SOGOI.toLocaleString('vi-VN')} dòng gói thầu`, 'Mau-Google-Sheet-co-du-lieu.xlsx', 0, 'table', 'sheet'],
  ['Mã máy chủ', 'Dán vào Apps Script', 'Ma.txt', 1, 'maychu', 'ma'],
  ['Tệp kết quả mẫu', 'Sáu tệp Excel tháng 12, để thử nạp dữ liệu mới', 'Tep-ket-qua-mau.zip', 0, 'file-text', 'tep'],
  ['Bộ khung ứng dụng', 'Toàn bộ mã giao diện, kéo thả lên GitHub', 'bo-khung-ung-dung.zip', 0, 'package', 'khung'],
  ['Bảng trống', 'Dùng khi chuyển sang dữ liệu của công ty', 'Mau-Google-Sheet-trong.xlsx', 0, 'table', 'trong']],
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
    ['Tab Gói thầu chứa kế hoạch, gói đang mời thầu và gói chờ kết quả. Mỗi dòng là một mặt hàng trong gói.', ['sgt', 'dong', 'khoanh']],
    ['Tab Hoạt chất là danh mục thuốc cần theo dõi, xếp theo nhóm điều trị, phân nhóm, hoạt chất và dạng bào chế.', ['sn', 'cap', 'khoanh']],
    ['Tên thuốc trong tệp có từ khóa nào thì vào dòng đó. Cột Hình chọn hình vẽ của thuốc.', ['sn', 'cot', 'khoanh'], ['sn', 'hinh', 'khoanh']],
    ['Tab Hãng gộp các cách viết của cùng một hãng, đánh dấu hãng của mình, hãng đối thủ và dán liên kết logo.', ['sh', 'cot', 'khoanh'], ['sh', 'vai', 'khoanh'], ['sh', 'logo', 'khoanh']],
    ['Tab Người dùng quyết định ai được mở ứng dụng.', ['su', 'dong', 'khoanh']],
    ['Tab Tên cột giúp máy chủ nhận ra cột trong nhiều loại tệp khác nhau.', ['sc', 'cot', 'khoanh']]],
    ly: 'Đơn giá trong bảng mẫu do máy đặt. Dữ liệu của công ty có dòng chưa có đơn giá thì ứng dụng vẫn chạy và ghi riêng ở mục Chưa tính vào tổng.' }] },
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
    ['Giải nén Tep-ket-qua-mau.zip. Bên trong có ba tệp kết quả trúng thầu và ba tệp gói thầu, giống tệp tải từ cổng đấu thầu.', ['x0', 'tep', 'khoanh']],
    ['Mở thư mục Tep ket qua trung thau trên Google Drive và kéo sáu tệp vào.', ['dr', 'hs', 'kep'], ['dr1', 'vung', 'bam'], ['dr2', 'tep', 'khoanh']]],
    ly: 'Máy chủ đọc tệp .xlsx, .csv và bảng tính Google. Tệp .xls đời cũ thì mở bằng Excel rồi lưu lại thành .xlsx.' },
  { ten: 'Nạp ngay để xem thử', tt: [
    ['Trong Google Sheet, chọn menu Kết quả thầu, Nạp tệp mới ngay.', ['sk2', 'mnu', 'bam'], ['sk3', 'nap', 'bam']],
    ['Góc dưới báo số dòng kết quả và số dòng gói thầu vừa thêm.', ['sk4', 'bao', 'khoanh']],
    ['Tab Kết quả có thêm các dòng mới ở cuối bảng.', ['sk5', 'moi', 'khoanh']],
    ['Tab Tệp đã nạp ghi lại từng tệp để biết tệp nào đã đọc, tệp nào lỗi.', ['st', 'dong', 'khoanh']]] },
  { ten: 'Cập nhật gói thầu', tt: [
    ['Tệp danh sách gói thầu cũng kéo vào thư mục này. Tệp có cột Thời điểm đóng thầu thì máy chủ ghi vào tab Gói thầu.', ['dr2', 'tep', 'khoanh'], ['sgt', 'han', 'khoanh']],
    ['Không có tệp thì gõ thẳng vào tab Gói thầu, cần tên bệnh viện, tên trong hồ sơ, nhóm thầu, số lượng và thời điểm đóng thầu.', ['sgt', 'moi', 'go', 'Bệnh viện Đa khoa Hoa Sữa']],
    ['Nhà phân phối của mình dự gói nào thì ghi tên vào cột Nhà thầu tham dự. Gói đó chuyển sang màu xanh, NPP đang dự.', ['sg', 'npp', 'khoanh'], ['sgt', 'du', 'go', 'Công ty Cổ phần Dược Núi Xanh'], ['tq', 'thanh', 'khoanh']]],
    ly: 'Sửa tay trên Google Sheet thì chậm nhất một giờ ứng dụng có số mới. Muốn có ngay, chọn menu Kết quả thầu, Đóng gói cho ứng dụng.' },
  { ten: 'Để máy chủ tự làm', tt: [
    ['Từ nay mỗi giờ máy chủ tự xem thư mục một lần. Có tệp mới thì nạp và gửi email, không có thì nghỉ.', ['sd', 'drive', 'nhin', 1800], ['sd', 'may', 'nhin', 2600], ['sd', 'app', 'nhin', 2000]]] },
  { ten: 'Chuyển sang dữ liệu của công ty', tt: [
    ['Khi đã quen, tạo một bảng mới từ tệp Bảng trống và làm lại các bước trên.', ['cb', 'trong', 'bam']],
    ['Tệp của công ty có tên cột khác thì thêm tên cột đó vào tab Tên cột.', ['sc', 'cot', 'khoanh']],
    ['Ở tab Hoạt chất, giữ các thuốc công ty đang bán, xóa dòng không cần và thêm dòng mới theo mẫu có sẵn.', ['sn', 'cap', 'khoanh']],
    ['Ở tab Hãng, cột Vai trò, chọn Của tôi cho hãng của mình và Đối thủ cho hãng cần theo dõi.', ['sh', 'vai', 'khoanh']],
    ['Ở tab Cấu hình, điền tên nhà phân phối của mình và tỷ giá USD.', ['sg', 'npp', 'khoanh']]],
    ly: 'Sau khi sửa tab Hoạt chất hoặc tab Hãng, chọn menu Kết quả thầu, Xếp lại hoạt chất, tên hãng.' }] },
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
    ['Gõ hoặc nói bằng tiếng Việt, rồi gửi.', ['c3b', 'o', 'go', 'Thêm vào thẻ hoạt chất biểu đồ đơn giá trúng bình quân theo tỉnh, hiện mười tỉnh mua nhiều nhất'], ['c3c', 'gui', 'bam']],
    ['Claude Code tự đọc mã, sửa, mở ứng dụng để thử và gửi ảnh kết quả.', ['c4']]] },
  { ten: 'Xem ảnh và gộp vào ứng dụng', tt: [
    ['Chưa vừa ý thì nhắn tiếp ngay bên dưới, không cần làm lại từ đầu.', ['c5', 'anh', 'khoanh'], ['c5', 'o', 'go', 'Sắp xếp từ giá cao xuống thấp giúp tôi']],
    ['Vừa ý thì bấm Create PR, sang GitHub bấm Merge pull request. Có thể nhắn Claude Code gộp giúp.', ['c5b', 'pr', 'bam'], ['g14', 'gop', 'bam'], ['g14b', 'xac', 'bam']],
    ['Một đến hai phút sau, mọi máy đã cài đều có bản mới khi mở lại ứng dụng.', ['dt3']]] },
  { ten: 'Khi phải sửa máy chủ', tt: [
    ['Claude Code sửa tệp may-chu/Ma.gs trong kho và báo cần dán lại. Mở tệp đó trên GitHub, bấm biểu tượng sao chép.', ['g15', 'sao', 'bam']],
    ['Mở Apps Script, xóa mã cũ, dán mã mới, bấm Lưu.', ['a2x', 'ma', 'bam'], ['a3', 'luu', 'bam']],
    ['Chọn Triển khai, Quản lý các lần triển khai, bấm bút chì, đổi Phiên bản thành Phiên bản mới rồi bấm Triển khai.', ['a5', 'ql', 'bam'], ['a16', 'but', 'bam'], ['a16b', 'pb', 'chon', ['Phiên bản 1', 'Phiên bản mới*']], ['a16b', 'nut', 'bam']]],
    ly: 'Làm đúng cách này thì địa chỉ máy chủ giữ nguyên. Muốn GitHub tự làm bước dán, xem mẫu Nối máy chủ tự động ở phần Cải tiến.' },
  { ten: 'Cho Claude xem Google Sheet', tt: [
    ['Trong claude.ai, mở Settings, Connectors, chọn Google Drive rồi bấm Connect.', ['c6', 'gd', 'bam']],
    ['Từ đó có thể nhờ Claude đọc bảng để tìm tên hãng viết sai, gợi ý từ khóa cho thuốc chưa xếp nhóm.', ['c7', 'o', 'go', 'Đọc tab Kết quả trong bảng Kết quả thầu, tìm tên hãng viết khác nhau của cùng một hãng'], ['sh', 'cot', 'khoanh']]],
    ly: 'Bước này không bắt buộc. Có thể chép vài chục dòng từ Google Sheet rồi dán vào cuộc trò chuyện.' }] },
{ id: 'prompt', ten: 'Prompt đầy đủ', mota: 'Điền vài thông tin, sao chép và dán vào Claude Code', loai: 'pr' },
{ id: 'cai-app', ten: 'Cài ứng dụng', mota: 'Điện thoại và máy tính cùng dùng một địa chỉ', b: [
  { ten: 'Máy tính', tt: [
    ['Mở địa chỉ ứng dụng bằng Chrome hoặc Edge, vào mục Thêm, bấm Cài ứng dụng.', ['tq', 'mnTh', 'bam'], ['th', 'cai', 'bam']],
    ['Trình duyệt hỏi lại, bấm Cài đặt.', ['tqc', 'nut', 'bam']],
    ['Ứng dụng mở thành cửa sổ riêng, biểu tượng nằm trên thanh tác vụ.', ['wa'], ['wa', 'bt', 'khoanh']]],
    ly: 'Với Safari trên máy Mac, chọn Tệp, Thêm vào Dock.' },
  { ten: 'iPhone, iPad', tt: [
    ['Mở địa chỉ ứng dụng bằng Safari, bấm nút Chia sẻ.', ['i1', 'cs', 'bam']],
    ['Kéo xuống, chọn Thêm vào MH chính.', ['i2', 'them', 'bam']],
    ['Bấm Thêm. Biểu tượng xuất hiện trên màn hình chính.', ['i3', 'ok', 'bam'], ['i4', 'app', 'bam'], ['i5']]],
    ly: 'Không thấy nút Chia sẻ thì bấm nút ba chấm ở góc trang trước.' },
  { ten: 'Điện thoại Android', tt: [
    ['Mở địa chỉ ứng dụng bằng Chrome, bấm Thêm ở góc dưới, rồi bấm Cài ứng dụng.', ['n1', 'them', 'bam'], ['n2', 'cai', 'bam']],
    ['Bấm Cài đặt. Biểu tượng xuất hiện cùng các ứng dụng khác.', ['n3', 'ok', 'bam'], ['i4', 'app', 'khoanh']]],
    ly: 'Mở liên kết trong Zalo hoặc Facebook thì chưa cài được. Bấm nút ba chấm rồi chọn mở bằng trình duyệt.' },
  { ten: 'Mời đồng nghiệp', tt: [
    ['Thêm email đồng nghiệp vào tab Người dùng, cột Đang dùng chọn Có.', ['su', 'them', 'go', 'lan@congty.com']],
    ['Gửi địa chỉ ứng dụng. Đồng nghiệp nhập email, nhận mã 6 số là dùng được.', ['dn1', 'em', 'go', 'lan@congty.com'], ['dn1', 'nut', 'bam']],
    ['Khi có người nghỉ việc, đổi cột Đang dùng thành Không. Ứng dụng trên máy người đó khóa ở lần mở kế tiếp.', ['su2', 'khong', 'khoanh']]] }] },
{ id: 'thong-bao', ten: 'Thông báo và email', mota: 'Dữ liệu mới về lúc nào thì báo đúng người lúc đó', b: [
  { ten: 'Thông báo trong ứng dụng', tt: [
    ['Chuông ở góc trên báo số kết quả mới kể từ lần xem trước.', ['tq', 'chuong', 'bam'], ['tb', 'the', 'khoanh']],
    ['Tin chưa xem, nơi đang theo dõi và gói có hãng mình trúng được ghi ngay trong dòng.', ['tb', 'dong', 'khoanh']]] },
  { ten: 'Email khi có kết quả mới', tt: [
    ['Máy chủ nạp tệp xong thì gửi email ngay cho người chọn Khi có kết quả mới.', ['hm0', 'thu', 'khoanh']],
    ['Đầu thư là nơi đang theo dõi, sau đó là số mặt hàng theo nhóm và nút Mở ứng dụng.', ['h1', 'than', 'khoanh']]] },
  { ten: 'Bản tin sáng thứ Hai', tt: [
    ['Bản tin tổng hợp tuần qua, nhà thầu trúng nhiều nhất và hợp đồng sắp hết hạn trong 90 ngày.', ['h2', 'than', 'khoanh']]] },
  { ten: 'Chọn cách nhận', tt: [
    ['Mỗi người tự chọn trong ứng dụng, ở mục Thêm, dòng Hãng của mình, đối thủ, email.', ['tq', 'mnTh', 'bam'], ['th', 'cd', 'bam'], ['cd', 'em', 'khoanh']],
    ['Người quản lý có thể đặt sẵn ở tab Người dùng. Cột Tỉnh quan tâm để trống là nhận cả nước.', ['su', 'nhan', 'khoanh']],
    ['Muốn xem thử, chọn menu Kết quả thầu, Gửi thử bản tin cho tôi.', ['sk3', 'thu', 'bam']]],
    ly: 'Tài khoản Gmail thường gửi được tới 100 người nhận mỗi ngày.' }] },
{ id: 'noi-bot', ten: 'Nối BOT và nghiên cứu đối thủ', mota: 'BOT tải kết quả về, ứng dụng tự đọc', b: [
  { ten: 'Cho BOT đưa tệp về', tt: [
    ['BOT Hồ sơ thầu tải danh mục thuốc trúng thầu và đưa vào thư mục Ho so thau trên Google Drive.', ['db', 'hs', 'kep'], ['db1', 'kq', 'kep']],
    ['Mở thư mục Ket qua trung thau và chép địa chỉ trên thanh trình duyệt.', ['db2', 'dc', 'khoanh']],
    ['Dán vào tab Cấu hình, ô Thư mục chứa tệp kết quả, cách địa chỉ cũ bằng dấu chấm phẩy.', ['sg', 'tm', 'go', 'https://drive.google.com/…/1aB…; https://drive.google.com/…/1xY…']]],
    ly: 'BOT và máy chủ nên dùng chung một tài khoản Google. Dùng hai tài khoản thì chia sẻ thư mục cho tài khoản chạy máy chủ.' },
  { ten: 'Theo dõi thêm bệnh viện', tt: [
    ['Trong ứng dụng, mở thẻ bệnh viện rồi bấm ngôi sao.', ['cs1', 'sao', 'bam']],
    ['Mở màn hình Theo dõi, bấm Chép danh sách.', ['tq', 'mnTd', 'bam'], ['td', 'chep', 'bam']],
    ['Mở BOT, tìm từng tên trong danh sách và bấm Thêm. Từ hôm sau BOT tự lấy kết quả của các nơi này.', ['bot2', 'them', 'bam']]] },
  { ten: 'Ghi chép về đối thủ', tt: [
    ['Ở màn hình Đối thủ, mở thẻ của một hãng, kéo xuống cuối rồi bấm Thêm ghi chép.', ['dt', 'the', 'khoanh'], ['dt3a', 'them', 'bam']],
    ['Chọn chủ đề, ghi nội dung và nguồn rồi lưu. Cả nhóm cùng xem được.', ['gc', 'form', 'khoanh'], ['gc', 'nut', 'bam'], ['dt3a', 'ghi', 'khoanh']]],
    ly: 'Phần Cải tiến có mẫu nhờ Claude tìm hiểu đối thủ từ tài liệu công khai.' }] },
{ id: 'cai-tien', ten: 'Cải tiến bằng lời nói', mota: 'Mở đúng kho của ứng dụng trong Claude Code, dán một mẫu dưới đây rồi sửa phần trong ngoặc', loai: 'mau' },
{ id: 'hoi-dap', ten: 'Sự cố thường gặp', mota: 'Tìm đúng tình huống rồi làm theo', loai: 'hoi', hoi: [
  ['Ứng dụng vẫn hiện dữ liệu mẫu', 'Mở tệp cau-hinh.js trên GitHub, kiểm tra dòng mayChu đã có địa chỉ kết thúc bằng /exec. Đợi hai phút rồi tải lại trang.'],
  ['Báo email chưa có trong danh sách', 'Thêm email vào tab Người dùng và chọn Có ở cột Đang dùng.'],
  ['Không nhận được mã 6 số', 'Tìm trong mục Thư rác. Nếu vẫn không có, chọn menu Kết quả thầu, Kiểm tra cài đặt để xem số email còn gửi được trong ngày.'],
  ['Đã kéo tệp mà không có dòng mới', 'Mở tab Tệp đã nạp, xem cột Ghi chú. Báo không thấy dòng tiêu đề thì thêm tên cột của tệp vào tab Tên cột.'],
  ['Nhiều thuốc ở mục Chưa xếp nhóm', 'Thêm từ khóa hoặc thêm dòng vào tab Hoạt chất, rồi chọn menu Kết quả thầu, Xếp lại hoạt chất, tên hãng.'],
  ['Thuốc nằm sai loại hoặc sai nhóm thầu', 'Máy chủ đọc cột Nhóm thuốc trong tệp, không có cột này thì đọc tên gói thầu. Cần sửa thì chọn lại ở cột Loại thuốc, cột Nhóm thầu của tab Kết quả, rồi chọn menu Kết quả thầu, Đóng gói cho ứng dụng.'],
  ['Đã nộp hồ sơ mà vẫn báo chưa thấy NPP dự', 'Ghi tên nhà phân phối vào cột Nhà thầu tham dự ở tab Gói thầu, viết đúng như ở tab Cấu hình, rồi chọn menu Kết quả thầu, Đóng gói cho ứng dụng.'],
  ['Có hợp đồng chưa tính vào tổng', 'Dòng đó chưa có đơn giá. Điền cột Đơn giá trúng thầu ở tab Kết quả, rồi chọn menu Kết quả thầu, Đóng gói cho ứng dụng.'],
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
