/* LỜI HƯỚNG DẪN. Sửa chữ ở tệp này, chạy node _src/tien-ich/loi.cjs để xuất bản chữ.
   P: phần; b: bước; tt: thao tác [câu chữ, cảnh, cảnh…]; ly: lưu ý.
   Cảnh = [màn hình, chỗ thao tác, việc làm, chữ gõ / danh sách chọn]; việc: bam kep phai go dan chon khoanh; không có chỗ ⇒ nhìn toàn màn hình. */
const LV = 'Bệnh viện Đa khoa khu vực Long Khánh', GOI = 'IB2600000001 - Mua găng tay y tế năm 2026';
const BIA = { tren: 'BOT Hồ sơ thầu', ten: 'Tải hồ sơ thầu bệnh viện công', mota: 'Tiện ích Chrome tự động tra cứu, tải, lưu hồ sơ và gửi báo cáo email mỗi ngày', nut: 'Xem hướng dẫn', nut2: 'Tải bộ cài đặt' };
const P = [
{ id: 'cong-dung', ten: 'Công dụng', mota: 'Tiện ích dành cho đơn vị kinh doanh thiết bị, vật tư y tế tham gia đấu thầu tại cơ sở y tế công lập', loai: 'the', the: [
  ['bell', 'Theo dõi gói thầu mới', 'Tra cứu hằng ngày các bệnh viện đã chọn, thông báo trên máy tính và gửi báo cáo qua email khi có gói thầu mới.'],
  ['file-text', 'Chuẩn bị hồ sơ dự thầu', 'Tập hợp thông báo mời thầu, hồ sơ mời thầu và nội dung làm rõ vào một thư mục.'],
  ['gavel', 'Theo dõi kết quả mở thầu', 'Tải biên bản mở thầu và danh sách nhà thầu tham dự khi được công bố.'],
  ['trophy', 'Tra cứu hàng hóa trúng thầu', 'Tổng hợp tên hàng, hãng sản xuất, nhà thầu trúng và bệnh viện trong tệp Excel.']] },
{ id: 'nguyen-ly', ten: 'Nguyên lý hoạt động', mota: 'Người dùng thiết lập một lần, tiện ích tự động thực hiện các bước còn lại mỗi ngày', b: [
  { ten: 'Người dùng thiết lập một lần', tt: [
    ['Chọn bệnh viện, nhập từ khóa mặt hàng và đặt giờ chạy hằng ngày.', ['b2', 'them', 'bam'], ['m2', 'kw', 'khoanh'], ['d0', 'gio', 'khoanh']]] },
  { ten: 'Tiện ích tự tra cứu', tt: [
    ['Đến giờ đã đặt, tiện ích tự khởi động, không cần người dùng thao tác.', ['bt'], ['bt', 'q1', 'nhin']],
    ['Tiện ích tự mở một cửa sổ Chrome riêng, vào muasamcong, nhập tên từng bệnh viện và tìm gói thầu.', ['z0'], ['z1', 'tim', 'go', LV], ['z1', 'nut', 'bam']]] },
  { ten: 'Tiện ích tự tải tài liệu', tt: [
    ['Tiện ích mở từng gói thầu, lần lượt vào các thẻ và tải tài liệu đã công bố.', ['z2', 'tbmt', 'bam'], ['z2', 'hsmt', 'bam'], ['z2', 'lamro', 'bam'], ['z3', 'mo', 'bam'], ['z3', 'kq', 'bam'], ['bt', 'q2', 'nhin', 4200]]] },
  { ten: 'Tiện ích tự xử lý dữ liệu', tt: [
    ['Tiện ích đặt lại tên tệp, đối chiếu gói thầu với mặt hàng đã khai báo và cập nhật giai đoạn của gói thầu.', ['bt', 'q3', 'nhin', 5200]]] },
  { ten: 'Tiện ích tự lưu trữ và báo cáo', tt: [
    ['Tệp được xếp theo bệnh viện và gói thầu, lưu trên máy tính và chuyển lên Google Drive.', ['bt', 'q4', 'nhin', 4600]],
    ['Khi có thông tin mới, tiện ích hiển thị thông báo trên máy tính và gửi báo cáo qua email.', ['n0'], ['h0']],
    ['Người dùng mở ứng dụng để xem danh sách gói thầu và hồ sơ đã tải.', ['r4', 'hang', 'khoanh']],
    ['Quy trình lặp lại vào ngày hôm sau.', ['bt', 'tam', 'nhin', 1800], ['bt']]] }] },
{ id: 'tai-lieu', ten: 'Tài liệu tải được', mota: 'Theo từng giai đoạn của gói thầu, từ kế hoạch đến kết quả', loai: 'sau', sau: [
  ['calendar-days', 'Kế hoạch lựa chọn nhà thầu', ['Kế hoạch (PDF)', '*Quyết định phê duyệt kế hoạch']], ['bell', 'Thông báo mời thầu', ['Thông báo (PDF hoặc dạng chữ)', '*Quyết định phê duyệt HSMT']],
  ['book-open', 'Hồ sơ mời thầu', ['*Các chương, yêu cầu kỹ thuật', '*Biểu mẫu dự thầu']], ['message-square-text', 'Làm rõ hồ sơ mời thầu', ['Nội dung hỏi và trả lời', '*Tệp trả lời đính kèm']],
  ['gavel', 'Mở thầu', ['Biên bản mở thầu (PDF)', 'Nhà thầu tham dự (Excel)']], ['trophy', 'Kết quả lựa chọn nhà thầu', ['Hàng hóa trúng thầu (Excel)', '*Báo cáo đánh giá, quyết định']]],
  ghi: ['Tải được ngay sau khi cài đặt', 'Cần cài thêm VNeGP Agent trên Windows'] },
{ id: 'cai-dat', ten: 'Cài đặt tiện ích', mota: 'Thực hiện một lần trên mỗi máy tính, khoảng 3 phút', b: [
  { ten: 'Tải bộ cài đặt', tt: [
    ['Mở trang hướng dẫn và nhấp Tải bộ cài đặt.', ['gh', 'tai', 'bam']],
    ['Khi trình duyệt báo tải xong, nhấp biểu tượng thư mục để mở nơi lưu tệp.', ['ghx', 'mo', 'bam']]] },
  { ten: 'Giải nén bộ cài đặt', tt: [
    ['Nhấp chuột phải vào tệp bot-ho-so-thau.zip.', ['w1', 'zip', 'phai']],
    ['Chọn Giải nén tất cả (Extract All).', ['w2', 'ex', 'bam']],
    ['Nhập nơi lưu cố định, ví dụ thư mục Documents, sau đó nhấp Giải nén (Extract).', ['w3', 'dd', 'go', 'C:\\Users\\ban\\Documents\\bot-ho-so-thau'], ['w3', 'nut', 'bam']],
    ['Mở thư mục vừa giải nén và kiểm tra có thư mục con tien-ich.', ['w4', 'ti', 'khoanh']]],
    ly: 'Không xóa hoặc di chuyển thư mục này sau khi cài đặt. Chrome đọc tiện ích trực tiếp từ đây.' },
  { ten: 'Mở trang quản lý tiện ích', tt: [
    ['Mở thẻ mới, nhập chrome://extensions vào thanh địa chỉ và nhấn Enter.', ['tab', 'dc', 'go', 'chrome://extensions']],
    ['Bật Chế độ dành cho nhà phát triển ở góc trên bên phải.', ['c1', 'dev', 'bam'], ['c2']]],
    ly: 'Với Microsoft Edge, nhập edge://extensions.' },
  { ten: 'Nạp tiện ích vào Chrome', tt: [
    ['Nhấp Tải tiện ích đã giải nén.', ['c2', 'load', 'bam']],
    ['Trong cửa sổ chọn thư mục, mở thư mục bot-ho-so-thau.', ['p1', 'bo', 'kep']],
    ['Nhấp một lần vào thư mục tien-ich, sau đó nhấp Chọn thư mục (Select Folder).', ['p2', 'ti', 'bam'], ['p3', 'nut', 'bam']],
    ['Xác nhận thẻ BOT Hồ sơ thầu đã xuất hiện và đang bật.', ['c3', 'card', 'khoanh']]],
    ly: 'Chọn thư mục tien-ich, không chọn tệp zip.' },
  { ten: 'Ghim và mở ứng dụng', tt: [
    ['Nhấp biểu tượng mảnh ghép trên thanh công cụ của Chrome.', ['c3', 'ghep', 'bam']],
    ['Nhấp biểu tượng ghim bên cạnh BOT Hồ sơ thầu.', ['g1', 'ghim', 'bam']],
    ['Nhấp biểu tượng BOT để mở ứng dụng.', ['g2', 'afb', 'bam'], ['b0']]] }] },
{ id: 'thiet-lap', ten: 'Thiết lập theo dõi', mota: 'Khai báo bệnh viện, mặt hàng và lịch tra cứu', b: [
  { ten: 'Chọn bệnh viện', tt: [
    ['Tại mục Bệnh viện, chọn vùng, sau đó chọn tỉnh hoặc thành phố.', ['b0', 'vung', 'chon', ['Cả nước', 'Trung du và miền núi phía Bắc', 'Đồng bằng sông Hồng', 'Đông Nam Bộ*']], ['b0', 'tinh', 'chon', ['Mọi tỉnh, thành phố', 'Đồng Nai*', 'Hồ Chí Minh', 'Tây Ninh']]],
    ['Nhập tên bệnh viện, có thể nhập không dấu.', ['b1', 'tim', 'go', 'long khanh']],
    ['Nhấp Thêm tại bệnh viện cần theo dõi.', ['b2', 'them', 'bam']],
    ['Kiểm tra bệnh viện trong danh sách Đang theo dõi. Thực hiện tương tự với các bệnh viện khác.', ['b3', 'ds', 'khoanh'], ['b4', 'ds', 'khoanh']]],
    ly: 'Danh sách được lưu lại và cộng dồn. Trường hợp danh mục chưa có đơn vị cần tìm, nhấp Tìm tên này trên muasamcong.' },
  { ten: 'Khai báo mặt hàng', tt: [
    ['Mở mục Mặt hàng.', ['b4', 'mh', 'bam']],
    ['Nhấp nhóm hàng phù hợp để nạp sẵn từ khóa.', ['m0', 'nhom', 'bam']],
    ['Chỉnh sửa từ khóa theo mặt hàng công ty kinh doanh, mỗi dòng một từ khóa.', ['m1', 'kw', 'go', 'găng tay\ngăng khám'], ['m2', 'kw', 'khoanh']],
    ['Nếu địa bàn có nhiều gói thầu, đánh dấu Chỉ tự tải gói có tên khớp mặt hàng.', ['m2', 'khop', 'khoanh']]],
    ly: 'Nên dùng cách gọi thường gặp trong tên gói thầu, không dùng tên thương mại.' },
  { ten: 'Đặt lịch và chọn tài liệu', tt: [
    ['Mở mục Cài đặt, Google Drive.', ['m2', 'cd', 'bam']],
    ['Đánh dấu Tự rà mỗi ngày khi Chrome đang mở và chọn giờ bắt đầu.', ['d0', 'auto', 'khoanh'], ['d0', 'gio', 'khoanh']],
    ['Đánh dấu các loại tài liệu cần tải.', ['d0', 'want', 'khoanh']]],
    ly: 'Máy tính cần bật và Chrome cần mở. Nếu mở máy sau giờ đã hẹn, tiện ích chạy bù.' }] },
{ id: 'tai', ten: 'Tra cứu và tải hồ sơ', mota: 'Chạy ngay khi cần hoặc tự động theo lịch hằng ngày', b: [
  { ten: 'Thực hiện tra cứu', tt: [
    ['Mở mục Gói thầu và nhấp Rà soát và tải ngay.', ['d0', 'goi', 'bam'], ['r0', 'ra', 'bam']],
    ['Tiện ích tự mở một cửa sổ Chrome riêng và tra cứu lần lượt từng bệnh viện trên muasamcong.', ['r1', 'tt', 'khoanh'], ['z0'], ['z1', 'tim', 'go', LV], ['z1', 'nut', 'bam']],
    ['Với mỗi gói thầu, tiện ích tự mở từng thẻ và tải tài liệu đã được công bố.', ['z2', 'tbmt', 'bam'], ['z2', 'hsmt', 'bam'], ['z2', 'lamro', 'bam'], ['z3', 'mo', 'bam'], ['z3', 'kq', 'bam']],
    ['Theo dõi tiến độ trên bảng gói thầu.', ['r2', 'hang', 'khoanh'], ['r3', 'hang', 'khoanh'], ['r4']]],
    ly: 'Cửa sổ này mặc định thu nhỏ trên thanh tác vụ. Để xem tiện ích thao tác, đánh dấu Hiện cửa sổ khi đang tải trong mục Cài đặt. Không đóng cửa sổ, tiện ích tự đóng khi hoàn tất.' },
  { ten: 'Xem danh sách gói thầu', tt: [
    ['Cột Bước thể hiện giai đoạn hiện tại và thời điểm đóng thầu.', ['r4', 'buoc', 'khoanh']],
    ['Cột Hồ sơ thể hiện số tệp đã tải.', ['r4', 'st', 'khoanh']],
    ['Lọc danh sách theo bước, bệnh viện, tình trạng hoặc mặt hàng.', ['r4', 'loc', 'khoanh'], ['r4', 'hopl', 'bam']]] },
  { ten: 'Mở hồ sơ trên máy tính', tt: [
    ['Mở thư mục Tải xuống, sau đó mở thư mục Ho so thau.', ['k0', 'hs', 'kep']],
    ['Mở thư mục mang tên bệnh viện.', ['k1', 'bv', 'kep']],
    ['Mở thư mục mang số và tên gói thầu.', ['k2', 'goi', 'kep']],
    ['Mở tài liệu cần xem.', ['k3', 'tep', 'khoanh'], ['k3', 'lr', 'kep']]] },
  { ten: 'Cập nhật hằng ngày', tt: [
    ['Đến giờ đã hẹn, tiện ích tự tra cứu toàn bộ danh sách bệnh viện.', ['bt', 'tam', 'nhin', 1800], ['r1', 'tt', 'khoanh']],
    ['Khi có gói thầu mới hoặc bước mới, thông báo hiển thị ở góc màn hình. Nhấp thông báo để mở danh sách gói thầu.', ['n0'], ['n1', 'tin', 'bam'], ['r4', 'hang', 'khoanh']],
    ['Khi gói thầu chuyển giai đoạn, trạng thái trên bảng được cập nhật.', ['r4', 'hang', 'khoanh'], ['r5', 'hang', 'khoanh']],
    ['Tài liệu mới được bổ sung vào đúng thư mục của gói thầu.', ['k3m', 'moi', 'khoanh']]],
    ly: 'Nếu không thấy thông báo, kiểm tra Windows đã cho phép Google Chrome gửi thông báo.' }] },
{ id: 'ket-qua', ten: 'Tải danh mục hàng hóa trúng thầu', mota: 'Tra cứu trên phạm vi cả nước theo từ khóa mặt hàng', b: [
  { ten: 'Đăng nhập muasamcong', tt: [
    ['Tại mục Mặt hàng, nhấp Đăng nhập muasamcong.', ['m2', 'login', 'bam']],
    ['Đăng nhập bằng tài khoản nhà thầu trên trang vừa mở.', ['s1', 'dn', 'bam']]],
    ly: 'Tiện ích không đọc và không lưu mật khẩu.' },
  { ten: 'Tải kết quả', tt: [
    ['Đánh dấu từ khóa cần tra cứu.', ['m2', 'kq', 'khoanh']],
    ['Chọn khoảng thời gian, nên bắt đầu với ba tháng gần nhất.', ['m2', 'ngay', 'khoanh']],
    ['Nhấp Tải kết quả trúng thầu và chờ thông báo hoàn tất.', ['m2', 'taikq', 'bam'], ['m3', 'tt', 'khoanh'], ['m4', 'tt', 'khoanh']]] },
  { ten: 'Mở tệp Excel', tt: [
    ['Trong thư mục Ho so thau, mở thư mục Ket qua trung thau.', ['k1', 'kq', 'kep']],
    ['Mở tệp Excel theo từ khóa đã chọn.', ['k4', 'xl', 'kep']],
    ['Lọc theo tên hàng, hãng sản xuất, nhà thầu hoặc bệnh viện.', ['x1', 'dau', 'khoanh'], ['x1']]] }] },
{ id: 'drive', ten: 'Kết nối Google Drive', mota: 'Dùng để lưu hồ sơ và gửi báo cáo email, thực hiện một lần, khoảng 5 phút', b: [
  { ten: 'Sao chép mã kết nối', tt: [
    ['Tại mục Cài đặt, Google Drive, nhấp Sao chép mã.', ['d0', 'copy', 'bam'], ['d1', 'copy', 'khoanh']],
    ['Nhấp liên kết script.google.com và đăng nhập tài khoản Google.', ['d1', 'lk', 'bam']]],
    ly: 'Nên sử dụng một email mới chuyên dụng cho công việc này. Mã chứa khóa riêng của máy tính, không gửi cho người khác.' },
  { ten: 'Dán mã vào Apps Script', tt: [
    ['Nhấp vào vùng soạn thảo, nhấn Ctrl + A rồi nhấn Delete để xóa mã có sẵn.', ['a1', 'ma', 'bam'], ['a2', 'ma', 'khoanh']],
    ['Nhấn Ctrl + V để dán mã vừa sao chép.', ['a2x', 'ma', 'bam'], ['a3']],
    ['Nhấp biểu tượng Lưu.', ['a3', 'luu', 'bam']]] },
  { ten: 'Triển khai ứng dụng web', tt: [
    ['Nhấp Triển khai (Deploy), chọn Tùy chọn triển khai mới (New deployment).', ['a3', 'tk', 'bam'], ['a5', 'moi', 'bam']],
    ['Nhấp biểu tượng bánh răng, chọn Ứng dụng web (Web app).', ['a6', 'rang', 'bam'], ['a7', 'web', 'bam']],
    ['Tại Người có quyền truy cập (Who has access), chọn Bất kỳ ai (Anyone).', ['a8', 'ai', 'chon', ['Chỉ mình tôi', 'Bất kỳ ai có Tài khoản Google', 'Bất kỳ ai*']]],
    ['Nhấp Triển khai (Deploy).', ['a9', 'nut', 'bam']]],
    ly: 'Mã chỉ nhận tệp có đúng khóa riêng của máy tính đã sao chép mã.' },
  { ten: 'Cấp quyền truy cập', tt: [
    ['Nhấp Ủy quyền truy cập (Authorize access) và chọn tài khoản Google.', ['a10', 'uq', 'bam'], ['a11', 'tk', 'bam']],
    ['Tại màn hình cảnh báo, nhấp Nâng cao (Advanced), sau đó nhấp Chuyển tới dự án.', ['a12', 'nc', 'bam'], ['a13', 'ct', 'bam']],
    ['Nhấp Cho phép (Allow).', ['a14', 'cp', 'bam']]],
    ly: 'Google hiển thị cảnh báo vì mã do chính người dùng tạo. Hai quyền này dùng để lưu tệp vào Google Drive và gửi báo cáo email của chính người dùng.' },
  { ten: 'Hoàn tất kết nối', tt: [
    ['Sao chép URL ứng dụng web, địa chỉ kết thúc bằng /exec.', ['a15', 'sc', 'bam']],
    ['Quay lại ứng dụng, dán URL vào ô bên dưới mục Nối Google Drive.', ['d0', 'url', 'dan', 'https://script.google.com/macros/s/AKfycb…/exec']],
    ['Nhấp Kiểm tra và nối, chờ thông báo Đã nối.', ['d2', 'nut', 'bam'], ['d3', 'bao', 'khoanh']],
    ['Chọn nơi lưu hồ sơ là Máy tính và Google Drive, hoặc Chỉ Google Drive.', ['d3', 'noi', 'khoanh']],
    ['Mở Google Drive và kiểm tra thư mục Ho so thau.', ['dr', 'hs', 'khoanh']]] }] },
{ id: 'bao-cao', ten: 'Nhận báo cáo qua email', mota: 'Tiện ích lập báo cáo sau mỗi lượt rà soát và gửi bằng tài khoản Google của người dùng', b: [
  { ten: 'Khai báo người nhận', tt: [
    ['Mở mục Báo cáo email.', ['d3', 'em', 'bam']],
    ['Nhập email người nhận và người nhận đồng gửi (CC). Nhiều địa chỉ cách nhau bằng dấu phẩy.', ['e0', 'to', 'go', 'dauthau@example.com'], ['e0', 'cc', 'go', 'truongphong@example.com']],
    ['Chọn tần suất hằng ngày hoặc hằng tuần.', ['e0', 'lich', 'khoanh']]],
    ly: 'Cần hoàn tất Phần 8 trước. Nếu đã nối Google Drive từ phiên bản cũ, sao chép lại mã, dán đè, sau đó chọn Triển khai, Quản lý các lần triển khai, Chỉnh sửa, Phiên bản mới.' },
  { ten: 'Chọn thông tin và địa bàn', tt: [
    ['Đánh dấu loại thông tin cần nhận.', ['e0', 'loai', 'khoanh']],
    ['Chọn vùng hoặc tỉnh, thành phố cần báo cáo. Có thể chọn nhiều địa bàn.', ['e1', 'tinh', 'chon', ['Cả vùng Đông Nam Bộ', 'Hồ Chí Minh', 'Đồng Nai*', 'Tây Ninh']], ['e2', 'chip', 'khoanh']],
    ['Nếu chỉ quan tâm mặt hàng đã khai báo, đánh dấu Chỉ gồm gói khớp mặt hàng của tôi.', ['e2', 'hop', 'khoanh']]],
    ly: 'Báo cáo gồm các bệnh viện đang theo dõi trong địa bàn. Để bao quát hơn, nhấp Theo dõi thêm bệnh viện trong địa bàn.' },
  { ten: 'Gửi thử và bật tự động', tt: [
    ['Nhấp Gửi thử báo cáo và chờ dòng xác nhận.', ['e2', 'gui', 'bam'], ['e3', 'bao', 'khoanh']],
    ['Đánh dấu Tự gửi báo cáo sau lượt rà soát hằng ngày.', ['e4', 'bat', 'khoanh']]] },
  { ten: 'Đọc báo cáo', tt: [
    ['Sau lượt rà soát, tiện ích tự lập và gửi báo cáo tới hộp thư.', ['bt', 'tam', 'nhin', 1800], ['h0']],
    ['Mở email để xem số lượng gói thầu theo từng loại thông tin.', ['h1', 'thu', 'bam'], ['h2', 'dem', 'khoanh']],
    ['Mỗi gói thầu có giá, thời điểm đóng thầu hoặc nhà thầu trúng. Nhấp tên gói để mở trang muasamcong, nhấp số tệp để mở hồ sơ trên Google Drive.', ['h2', 'goi', 'khoanh'], ['h2', 'hs', 'bam']]],
    ly: 'Báo cáo lập theo quy tắc cố định từ thông tin công khai, không dùng dịch vụ AI và không phát sinh chi phí API.' }] },
{ id: 'agent', ten: 'Cài đặt VNeGP Agent', mota: 'Áp dụng khi cần tải hồ sơ mời thầu và các quyết định, chỉ dùng trên Windows', b: [
  { ten: 'Cài đặt phần mềm', tt: [
    ['Truy cập muasamcong.mof.gov.vn, tìm và tải bộ cài VNeGP Agent do Hệ thống mạng đấu thầu quốc gia cung cấp.', ['s1']],
    ['Mở bộ cài trong thư mục Tải xuống và làm theo hướng dẫn trên màn hình.', ['w5', 'ag', 'kep']]] },
  { ten: 'Kiểm tra và tải tài liệu còn thiếu', tt: [
    ['Tại mục Cài đặt, xác nhận dòng VNeGP Agent đang chạy.', ['d0', 'agent', 'khoanh']],
    ['Nhấp Rà soát và tải ngay để tải các tệp còn thiếu.', ['d0', 'ra', 'bam'], ['r3', 'hang', 'khoanh']]],
    ly: 'Có thể cài đặt sau. Tiện ích ghi nhận các tệp chưa tải được và tải bổ sung khi VNeGP Agent hoạt động.' }] },
{ id: 'hoi-dap', ten: 'Xử lý sự cố', mota: 'Các tình huống thường gặp và cách khắc phục', loai: 'the', the: [
  ['hospital', 'Ứng dụng yêu cầu chọn lại tên bệnh viện', 'Tên trên muasamcong khác với danh mục, thường do đơn vị đổi tên hoặc sáp nhập. Chọn đúng tên trong các gợi ý, chỉ thực hiện một lần.'],
  ['search', 'Không tìm thấy bệnh viện', 'Nhập tên, nhấp Tìm tên này trên muasamcong, sau đó nhấp Thêm.'],
  ['file-text', 'Gói thầu báo còn thiếu tệp', 'Mở VNeGP Agent, sau đó nhấp Rà soát và tải ngay.'],
  ['clock', 'Tiện ích chưa chạy theo lịch', 'Kiểm tra Chrome đang mở, mục Tự rà mỗi ngày đã được đánh dấu và đã qua giờ hẹn.'],
  ['cloud', 'Google Drive không nhận tệp', 'Kiểm tra quyền truy cập đã chọn là Bất kỳ ai. Nếu tài khoản công ty bị giới hạn, sử dụng Gmail chuyên dụng.'],
  ['mail', 'Chưa nhận được báo cáo email', 'Mở mục Báo cáo email và xem dòng trạng thái, sau đó nhấp Gửi thử báo cáo. Kiểm tra cả thư mục Thư rác.'],
  ['package', 'Cập nhật phiên bản tiện ích', 'Giải nén bộ mới đè lên thư mục cũ, mở chrome://extensions và nhấp biểu tượng tải lại. Danh sách theo dõi được giữ nguyên.'],
  ['refresh-cw', 'muasamcong phản hồi chậm hoặc bảo trì', 'Tiện ích tự thử lại ba lần. Nhấp Rà soát và tải ngay khi trang hoạt động trở lại.']] },
{ id: 'du-lieu', ten: 'Bảo mật và phạm vi sử dụng', mota: 'Dữ liệu do người dùng quản lý', loai: 'the', the: [
  ['shield-check', 'Không truyền dữ liệu về nhà phát triển', 'Dữ liệu chỉ lưu trên máy tính và Google Drive của người dùng. Báo cáo gửi từ tài khoản Google của người dùng.'],
  ['lock-keyhole', 'Không yêu cầu đăng ký tài khoản', 'Người dùng chỉ đăng nhập muasamcong khi tải danh mục hàng hóa trúng thầu.'],
  ['cloud', 'Giới hạn dung lượng Google Drive', 'Tệp lớn hơn 34 MB được lưu trên máy tính do giới hạn của Google.'],
  ['globe', 'Nguồn dữ liệu', 'Tiện ích độc lập, không thuộc Hệ thống mạng đấu thầu quốc gia. Danh mục cơ sở y tế từ OpenStreetMap, giấy phép ODbL.']] },
{ id: 'tuy-chinh', ten: 'Tùy chỉnh', mota: 'Trách nhiệm bảo mật và cách mở rộng tiện ích cho ngành hàng khác', loai: 'tuy', the: [
  ['shield-check', 'Bảo mật', 'Tiện ích do người phát triển xây dựng bằng Claude Code và đang sử dụng trong công việc thực tế. Người dùng khác tự chịu trách nhiệm về bảo mật thông tin và dữ liệu khi cung cấp email để sử dụng tiện ích.', 'Tạo một email mới chuyên dụng cho công việc này. Không sử dụng email cá nhân hoặc email công ty đang chứa dữ liệu quan trọng.'],
  ['layers', 'Tính mở rộng', 'Tiện ích hiện hướng tới chủ đầu tư là bệnh viện và cơ sở y tế khám chữa bệnh. Chưa xác định được tính khả thi đối với nhóm mặt hàng thuộc ngành khác.', 'Điền thông tin công việc, sao chép prompt và gửi cho Claude Code để dựng một tiện ích phù hợp với ngành hàng.']],
  o: [['nganh', 'Ngành hàng', 'thiết bị trường học'], ['cdt', 'Chủ đầu tư', 'trường học, sở giáo dục'], ['tukhoa', 'Từ khóa', 'bàn ghế, máy chiếu, bảng tương tác'], ['muctieu', 'Mục tiêu công việc', 'nhận báo cáo gói mới mỗi sáng']] }
];
/* Prompt ở Phần Tùy chỉnh. {{…}} được thay bằng thông tin người dùng điền, để trống thì giữ chỗ cần điền trong ngoặc vuông. */
const PROMPT = `Hãy dựng cho tôi một tiện ích Chrome theo dõi gói thầu trên muasamcong.mof.gov.vn, phù hợp với ngành hàng và mục tiêu công việc dưới đây. Tôi không biết lập trình, hãy trả lời bằng tiếng Việt, giải thích ngắn gọn và hướng dẫn từng bước.

# 1. Thông tin công việc
- Ngành hàng: {{nganh}}
- Chủ đầu tư cần theo dõi: {{cdt}}
- Từ khóa mặt hàng: {{tukhoa}}
- Mục tiêu công việc: {{muctieu}}

Trước khi làm, hãy hỏi tôi tối đa 5 câu về những điểm còn thiếu, ví dụ địa bàn, loại gói thầu, tài liệu cần tải, người nhận báo cáo, tần suất.

# 2. Bản gốc để phát triển tiếp
Tải và đọc bộ cài BOT Hồ sơ thầu, bản dành cho ngành y tế:
https://application4bussiness.github.io/How-to-build-app/tai-ve/bot-ho-so-thau.zip
Nếu không tải được, hãy yêu cầu tôi gửi tệp này.

Vai trò của các tệp trong thư mục tien-ich:
- bg.js: tra cứu theo lịch, tải tài liệu, lưu tệp, gửi thông báo và báo cáo.
- page.js: thao tác trong trang muasamcong.
- csyt.js: danh mục cơ sở y tế theo tỉnh, thành phố.
- mathang.js: nhóm từ khóa mặt hàng.
- baocao.js: lập báo cáo email. drive.js: mã Apps Script để lưu Google Drive và gửi email.
- app.html, app.js, app.css: giao diện.

Giữ phần tra cứu, tải, lưu và báo cáo đang chạy tốt. Chỉ thay những phần gắn với ngành y tế:
- Danh mục trong csyt.js, thay bằng danh mục chủ đầu tư của ngành tôi, có tỉnh hoặc thành phố. Lấy từ nguồn công khai và ghi rõ nguồn.
- Nhóm từ khóa trong mathang.js.
- Hàm laYTe trong bg.js, hiện chỉ gợi ý tên đơn vị y tế.
- Hàm kqOpen trong page.js, hiện mở mục "Thiết bị, vật tư y tế" khi tra cứu hàng hóa trúng thầu.
- Loại cơ sở, tên gọi, ví dụ và câu chữ trong app.html, app.js và baocao.js.

# 3. Đánh giá tính khả thi trước khi viết mã
Khảo sát ít nhất 5 gói thầu thật đã công khai của ngành tôi, gồm gói đang mời thầu, đã mở thầu và đã có kết quả. Sau đó lập bảng cho biết từng nội dung sau làm được, làm được có điều kiện hay không làm được, kèm lý do:
- Tìm gói thầu theo tên và mã chủ đầu tư.
- Các loại gói thường gặp, gồm hàng hóa, xây lắp, tư vấn, phi tư vấn, hỗn hợp, chào giá trực tuyến.
- Tài liệu có ở từng giai đoạn, tài liệu nào cần VNeGP Agent hoặc tài khoản nhà thầu.
- Tra cứu hàng hóa trúng thầu của ngành tôi.
Nếu không truy cập được muasamcong, hãy nói rõ và hướng dẫn tôi cung cấp ảnh chụp hoặc mở quyền truy cập, không tự suy đoán. Chờ tôi đồng ý với bảng này rồi mới viết mã.

# 4. Chức năng cần có
1. Chọn chủ đầu tư theo vùng, tỉnh hoặc tên, tìm được cả khi nhập không dấu. Danh sách được lưu và cộng dồn.
2. Khai báo từ khóa mặt hàng, đánh dấu gói thầu khớp từ khóa.
3. Tự tra cứu mỗi ngày theo giờ đã đặt khi Chrome đang mở. Nếu mở máy muộn thì chạy bù.
4. Phân biệt các bước kế hoạch, đang mời thầu, đã đóng thầu, có kết quả. Cập nhật khi gói thầu thay đổi hoặc gia hạn.
5. Tải tài liệu đã công khai và xếp vào thư mục theo chủ đầu tư và gói thầu, trên máy tính hoặc Google Drive.
6. Hiển thị thông báo trên máy tính. Gửi báo cáo email với người nhận, CC, tần suất, loại thông tin và địa bàn do tôi chọn. Lập báo cáo theo quy tắc cố định, không gọi API trả phí.
7. Hiển thị tiến độ, nhật ký, nút Dừng và câu báo lỗi dễ hiểu.

# 5. Yêu cầu kỹ thuật và bảo mật
- Chrome Manifest V3, chỉ xin những quyền cần thiết và giải thích từng quyền cho tôi.
- Chỉ lấy thông tin công khai. Không vượt mã xác thực, không đọc hoặc lưu mật khẩu. Nghỉ giữa các lượt tải để không gây tải nặng cho muasamcong.
- Dữ liệu chỉ nằm trên máy và tài khoản Google của tôi, không gửi về máy chủ khác.
- Không ghi email, khóa hoặc dữ liệu thật vào mã nguồn. Hướng dẫn tôi dùng một email riêng cho việc này.
- Đặt tên và biểu tượng mới, không dùng tên của cơ quan nhà nước.

# 6. Kiểm thử
- Dựng trang giả lập để thử tự động các trường hợp: có gói mới, gói đổi bước, trang phản hồi chậm, tên chủ đầu tư không khớp, gửi email lỗi.
- Thử trên muasamcong với ít nhất 3 chủ đầu tư và mở từng tệp đã tải để kiểm tra nội dung.
- Báo rõ phần nào đã thử đạt, phần nào chưa thử được.

# 7. Bàn giao
- Tệp zip để cài vào Chrome, kèm hướng dẫn cài đặt từng bước có hình.
- Hướng dẫn nối Google Drive và email.
- Danh sách giới hạn hiện có và cách cập nhật khi muasamcong thay đổi giao diện.

Hãy bắt đầu bằng các câu hỏi ở mục 1.`;
const dienPrompt = v => PROMPT.replace(/\{\{(\w+)\}\}/g, (m, k) => { const o = P[P.length - 1].o.find(x => x[0] === k); return (v[k] || '').trim() || '[điền ' + o[1].toLowerCase() + ', ví dụ ' + o[2] + ']'; });
