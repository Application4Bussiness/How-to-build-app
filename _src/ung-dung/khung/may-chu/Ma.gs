/**
 * MÁY CHỦ CỦA ỨNG DỤNG KẾT QUẢ THẦU (Google Apps Script, nằm trong file Google Sheet)
 *
 * Việc của tệp này:
 *   1. Mở thư mục Google Drive, tìm tệp mới (tệp kết quả trúng thầu, tệp danh sách gói thầu; BOT Hồ sơ thầu gửi lên hoặc tự kéo vào).
 *   2. Đọc từng dòng, bỏ dòng trùng, thống nhất tên hãng và tên bệnh viện, xếp nhóm điều trị, hoạt chất, dạng bào chế, loại thuốc (generic hay biệt dược gốc), nhóm thầu, ghi vào tab "Kết quả".
 *      Tệp có cột "Thời điểm đóng thầu" là danh sách gói thầu, ghi vào tab "Gói thầu"; gói đã có thì cập nhật.
 *   3. Gói toàn bộ dữ liệu thành một tệp nhẹ cho ứng dụng tải về.
 *   4. Gửi email khi có kết quả mới, gói thầu mới và bản tin mỗi sáng thứ Hai.
 *   5. Chỉ trả dữ liệu cho người có tên trong tab "Người dùng", sau khi nhập đúng mã 6 số gửi qua email.
 *
 * Cài lần đầu: dán tệp này, chọn hàm caiDat, bấm Chạy, cho phép. Sau đó Triển khai, chọn Ứng dụng web.
 * Khóa bí mật do caiDat tự tạo và cất trong Thuộc tính tập lệnh, không nằm trong mã.
 */

var TAB = { kq: 'Kết quả', goi: 'Gói thầu', nhom: 'Hoạt chất', hang: 'Hãng', cs: 'Cơ sở y tế', ng: 'Người dùng', td: 'Theo dõi', dt: 'Đối thủ', cot: 'Tên cột', tep: 'Tệp đã nạp', ch: 'Cấu hình', nk: 'Nhật ký' };
var DAU = {
  kq: ['Mã dòng', 'Ngày nạp', 'Nhóm điều trị', 'Phân nhóm', 'Hoạt chất', 'Dạng bào chế', 'Loại thuốc', 'Nhóm thầu', 'Tên thuốc', 'Nồng độ, hàm lượng', 'Đơn vị tính', 'Số lượng', 'Đơn giá trúng thầu', 'Hãng', 'Hãng (theo tệp gốc)', 'Nước sản xuất', 'Số đăng ký', 'Nhà thầu trúng', 'Mã nhà thầu', 'Cơ sở y tế', 'Tỉnh, thành phố', 'Mã gói thầu (TBMT)', 'Hình thức', 'Ngày có kết quả', 'Số quyết định', 'Thời gian hợp đồng (tháng)', 'Số nhà thầu dự', 'Tệp nguồn'],
  goi: ['Mã dòng', 'Ngày nạp', 'Mã kế hoạch', 'Mã gói thầu (TBMT)', 'Tên gói thầu', 'Cơ sở y tế', 'Tỉnh, thành phố', 'Ngày đăng', 'Thời điểm đóng thầu', 'Giá gói thầu', 'Nhóm điều trị', 'Phân nhóm', 'Hoạt chất', 'Dạng bào chế', 'Loại thuốc', 'Nhóm thầu', 'Tên trong hồ sơ', 'Nồng độ, hàm lượng', 'Đơn vị tính', 'Số lượng', 'Đơn giá kế hoạch', 'Nhà thầu tham dự', 'Liên kết hồ sơ', 'Cập nhật lúc', 'Tệp nguồn'],
  nhom: ['Nhóm điều trị', 'Phân nhóm', 'Thế hệ', 'Hoạt chất', 'Dạng bào chế', 'Từ khóa nhận vào', 'Từ khóa loại ra', 'Hình'],
  hang: ['Hãng', 'Cách viết khác', 'Vai trò', 'Nước', 'Ghi chú', 'Logo'],
  cs: ['Cơ sở y tế', 'Cách viết khác', 'Tỉnh, thành phố', 'Loại hình', 'Ghi chú'],
  ng: ['Email', 'Họ tên', 'Vai trò', 'Đang dùng', 'Nhận email', 'Tỉnh quan tâm', 'Đăng nhập lần cuối'],
  td: ['Email', 'Loại', 'Tên', 'Ngày thêm'],
  dt: ['Mã', 'Ngày', 'Người ghi', 'Hãng', 'Chủ đề', 'Nội dung', 'Nguồn'],
  cot: ['Cột của ứng dụng', 'Tên cột có thể gặp trong tệp tải về'],
  tep: ['Mã tệp', 'Tên tệp', 'Sửa lần cuối', 'Nạp lúc', 'Số dòng đọc', 'Thêm mới', 'Trùng, bỏ qua', 'Ghi chú'],
  ch: ['Mục', 'Giá trị', 'Giải thích'],
  nk: ['Lúc', 'Việc', 'Chi tiết']
};
/* Vị trí cột trong tab Kết quả và tab Gói thầu (bắt đầu từ 0) */
var C = { ma: 0, nap: 1, td: 2, lv: 3, nh: 4, dang: 5, loai: 6, tn: 7, ten: 8, qc: 9, dv: 10, sl: 11, gia: 12, hg: 13, hgg: 14, xx: 15, sdk: 16, nt: 17, mnt: 18, cs: 19, tinh: 20, tb: 21, ht: 22, ngay: 23, qd: 24, thang: 25, tg: 26, tep: 27 };
var G = { ma: 0, nap: 1, kh: 2, tb: 3, ten: 4, cs: 5, tinh: 6, ngay: 7, dong: 8, giagoi: 9, td: 10, lv: 11, nh: 12, dang: 13, loai: 14, tn: 15, hang: 16, qc: 17, dv: 18, sl: 19, gia: 20, du: 21, lk: 22, sua: 23, tep: 24 };

/* ───────────── GIÁ TRỊ KHỞI ĐẦU, sau này sửa thẳng trên Sheet ───────────── */
var MAU_CH = [
  ['Tên ứng dụng', 'Kết quả thầu', 'Hiện trong email'],
  ['Địa chỉ ứng dụng', '', 'Địa chỉ trang GitHub Pages, dùng cho nút Mở ứng dụng trong email'],
  ['Thư mục chứa tệp kết quả', '', 'Mã hoặc link thư mục Google Drive, nhiều thư mục thì cách nhau bằng dấu chấm phẩy'],
  ['Nhà phân phối của mình', '', 'Tên đúng như trong tab Kết quả, nhiều tên thì cách nhau bằng dấu chấm phẩy'],
  ['Tỷ giá USD', 26000, 'Dùng cho nút đổi USD và VNĐ'],
  ['Chỉ giữ hàng đã xếp nhóm', 'Không', 'Ghi Có thì thuốc không có trong tab Hoạt chất sẽ không ghi vào Sheet, hợp với tệp cả nước'],
  ['Thời gian hợp đồng mặc định (tháng)', 12, 'Dùng khi tệp kết quả không ghi thời gian thực hiện'],
  ['Báo trước khi hết hạn (ngày)', 90, 'Hợp đồng còn từng này ngày thì đưa vào bản tin thứ Hai'],
  ['Số ngày giữ đăng nhập', 60, 'Quá số ngày này thì ứng dụng hỏi lại mã 6 số'],
  ['Gửi email', 'Có', 'Ghi Không để tạm ngừng mọi email']
];
var MAU_COT = [
  ['ten', 'Tên thiết bị, vật tư y tế; Tên thuốc; Tên hàng hóa; Danh mục hàng hóa'],
  ['hoatchat', 'Tên hoạt chất; Hoạt chất'],
  ['qc', 'Cấu hình, tính năng kỹ thuật cơ bản; Nồng độ, hàm lượng; Quy cách; Quy cách, hàm lượng'],
  ['dang', 'Dạng bào chế; Dạng bào chế, đường dùng'],
  ['tn', 'Nhóm thuốc; Nhóm thầu; Nhóm TCKT; Nhóm tiêu chí kỹ thuật'],
  ['dv', 'Đơn vị tính; ĐVT'],
  ['sl', 'Khối lượng; Số lượng; Số lượng trúng thầu'],
  ['gia', 'Đơn giá trúng thầu; Đơn giá'],
  ['hg', 'Hãng sản xuất; Cơ sở sản xuất; Nhà sản xuất; Tên hãng sản xuất'],
  ['nhan', 'Nhãn hiệu'],
  ['xx', 'Xuất xứ (quốc gia, vùng lãnh thổ); Nước sản xuất; Xuất xứ'],
  ['sdk', 'Số lưu hành hoặc số giấy phép nhập khẩu; Số đăng ký; SĐK; Số lưu hành'],
  ['nt', 'Tên NT trúng thầu; Tên nhà thầu trúng thầu; Nhà thầu trúng'],
  ['mnt', 'Mã định danh NT trúng thầu; Mã nhà thầu'],
  ['cs', 'Tên CĐT; Tên chủ đầu tư; Chủ đầu tư; Bên mời thầu; Cơ sở y tế'],
  ['tb', 'Mã TBMT; Số TBMT; Mã thông báo mời thầu'],
  ['ht', 'Hình thức LCNT; Hình thức lựa chọn nhà thầu'],
  ['ngay', 'Ngày đăng tải KQLCNT; Ngày đăng tải; Ngày có kết quả'],
  ['qd', 'Số quyết định'],
  ['thang', 'Thời gian thực hiện (tháng); Thời gian thực hiện hợp đồng; Thời gian thực hiện gói thầu'],
  ['tg', 'Số nhà thầu tham dự; Số nhà thầu dự'],
  ['tinh', 'Địa điểm; Tỉnh; Tỉnh, thành phố'],
  ['kh', 'Mã KHLCNT; Mã kế hoạch; Số KHLCNT'],
  ['tengoi', 'Tên gói thầu'],
  ['dong', 'Thời điểm đóng thầu; Ngày đóng thầu'],
  ['giagoi', 'Giá gói thầu'],
  ['giakh', 'Đơn giá kế hoạch; Giá kế hoạch'],
  ['du', 'Nhà thầu tham dự; Nhà thầu dự thầu'],
  ['lk', 'Liên kết hồ sơ; Đường dẫn hồ sơ; Link']
];
/* Mỗi dòng là một hoạt chất ở một dạng bào chế, xếp theo nhóm điều trị rồi tới phân nhóm. Từ khóa có dấu + thì phải thấy đủ các phần; khớp dòng nào trước thì lấy dòng đó.
   Hình: lọ, túi, chai, ống, bút, bình xịt, gói, vỉ, nang, hộp, hoặc dán địa chỉ một tấm ảnh */
var MAU_NHOM = [
  ['Kháng sinh', 'Penicilin', '', 'Ampicilin + Sulbactam', 'Bột pha tiêm', 'ampicilin + sulbactam', 'viên', 'lọ'],
  ['Kháng sinh', 'Penicilin', '', 'Amoxicilin + Acid clavulanic', 'Viên nén bao phim', 'amoxicilin + acid clavulanic; amoxicilin + clavulanat', 'tiêm; hỗn dịch', 'vỉ'],
  ['Kháng sinh', 'Penicilin', '', 'Amoxicilin + Acid clavulanic', 'Bột pha tiêm', 'amoxicilin + acid clavulanic; amoxicilin + clavulanat', 'viên; hỗn dịch', 'lọ'],
  ['Kháng sinh', 'Penicilin', '', 'Piperacilin + Tazobactam', 'Bột pha tiêm', 'piperacilin + tazobactam', '', 'lọ'],
  ['Kháng sinh', 'Cephalosporin', 'Thế hệ 1', 'Cefazolin', 'Bột pha tiêm', 'cefazolin', '', 'lọ'],
  ['Kháng sinh', 'Cephalosporin', 'Thế hệ 2', 'Cefuroxim', 'Viên nén bao phim', 'cefuroxim', 'tiêm; hỗn dịch', 'vỉ'],
  ['Kháng sinh', 'Cephalosporin', 'Thế hệ 2', 'Cefuroxim', 'Bột pha tiêm', 'cefuroxim', 'viên; hỗn dịch', 'lọ'],
  ['Kháng sinh', 'Cephalosporin', 'Thế hệ 3', 'Cefixim', 'Viên nang cứng', 'cefixim', 'hỗn dịch', 'nang'],
  ['Kháng sinh', 'Cephalosporin', 'Thế hệ 3', 'Ceftriaxon', 'Bột pha tiêm', 'ceftriaxon', '', 'lọ'],
  ['Kháng sinh', 'Cephalosporin', 'Thế hệ 3', 'Ceftazidim', 'Bột pha tiêm', 'ceftazidim', 'avibactam', 'lọ'],
  ['Kháng sinh', 'Cephalosporin', 'Thế hệ 3', 'Cefoperazon + Sulbactam', 'Bột pha tiêm', 'cefoperazon + sulbactam', '', 'lọ'],
  ['Kháng sinh', 'Cephalosporin', 'Thế hệ 4', 'Cefepim', 'Bột pha tiêm', 'cefepim', '', 'lọ'],
  ['Kháng sinh', 'Carbapenem', '', 'Meropenem', 'Bột pha tiêm', 'meropenem', '', 'lọ'],
  ['Kháng sinh', 'Carbapenem', '', 'Imipenem + Cilastatin', 'Bột pha tiêm', 'imipenem + cilastatin', '', 'lọ'],
  ['Kháng sinh', 'Quinolon', '', 'Levofloxacin', 'Dung dịch tiêm truyền', 'levofloxacin', 'viên; nhỏ mắt', 'túi'],
  ['Kháng sinh', 'Quinolon', '', 'Levofloxacin', 'Viên nén bao phim', 'levofloxacin', 'truyền; tiêm; nhỏ mắt', 'vỉ'],
  ['Kháng sinh', 'Quinolon', '', 'Ciprofloxacin', 'Dung dịch tiêm truyền', 'ciprofloxacin', 'viên; nhỏ mắt; nhỏ tai', 'chai'],
  ['Kháng sinh', 'Aminoglycosid', '', 'Amikacin', 'Dung dịch tiêm', 'amikacin', 'nhỏ mắt', 'ống'],
  ['Kháng sinh', 'Aminoglycosid', '', 'Gentamicin', 'Dung dịch tiêm', 'gentamicin', 'nhỏ mắt; tra mắt; bôi', 'ống'],
  ['Kháng sinh', 'Glycopeptid', '', 'Vancomycin', 'Bột pha tiêm', 'vancomycin', '', 'lọ'],
  ['Kháng sinh', 'Macrolid', '', 'Azithromycin', 'Viên nén bao phim', 'azithromycin', 'tiêm; hỗn dịch; nhỏ mắt', 'vỉ'],
  ['Kháng sinh', 'Macrolid', '', 'Clarithromycin', 'Viên nén bao phim', 'clarithromycin', 'tiêm; hỗn dịch', 'vỉ'],
  ['Tim mạch', 'Tăng huyết áp', '', 'Amlodipin', 'Viên nén', 'amlodipin', 'phối hợp; +', 'vỉ'],
  ['Tim mạch', 'Tăng huyết áp', '', 'Telmisartan', 'Viên nén', 'telmisartan', 'phối hợp; +', 'vỉ'],
  ['Tim mạch', 'Tăng huyết áp', '', 'Perindopril', 'Viên nén', 'perindopril', 'phối hợp; +', 'vỉ'],
  ['Tim mạch', 'Tăng huyết áp', '', 'Bisoprolol', 'Viên nén bao phim', 'bisoprolol', 'phối hợp; +', 'vỉ'],
  ['Tim mạch', 'Rối loạn lipid máu', '', 'Atorvastatin', 'Viên nén bao phim', 'atorvastatin', 'phối hợp; +', 'vỉ'],
  ['Tim mạch', 'Rối loạn lipid máu', '', 'Rosuvastatin', 'Viên nén bao phim', 'rosuvastatin', 'phối hợp; +', 'vỉ'],
  ['Tim mạch', 'Chống huyết khối', '', 'Clopidogrel', 'Viên nén bao phim', 'clopidogrel', 'phối hợp; +', 'vỉ'],
  ['Tim mạch', 'Chống huyết khối', '', 'Rivaroxaban', 'Viên nén bao phim', 'rivaroxaban', '', 'vỉ'],
  ['Tim mạch', 'Đau thắt ngực', '', 'Trimetazidin', 'Viên giải phóng có kiểm soát', 'trimetazidin', '', 'vỉ'],
  ['Đái tháo đường', 'Insulin', '', 'Insulin glargine', 'Dung dịch tiêm', 'insulin glargine', 'lixisenatid', 'bút'],
  ['Đái tháo đường', 'Insulin', '', 'Insulin người trộn 30/70', 'Hỗn dịch tiêm', 'insulin người trộn; insulin người 30/70', '', 'lọ'],
  ['Đái tháo đường', 'Biguanid', '', 'Metformin', 'Viên nén bao phim', 'metformin', 'phối hợp; +', 'vỉ'],
  ['Đái tháo đường', 'Sulfonylurea', '', 'Gliclazid', 'Viên giải phóng có kiểm soát', 'gliclazid', 'phối hợp; +', 'vỉ'],
  ['Đái tháo đường', 'Ức chế DPP-4', '', 'Sitagliptin', 'Viên nén bao phim', 'sitagliptin', 'phối hợp; +', 'vỉ'],
  ['Đái tháo đường', 'Ức chế SGLT2', '', 'Empagliflozin', 'Viên nén bao phim', 'empagliflozin', 'phối hợp; +', 'vỉ'],
  ['Đái tháo đường', 'Ức chế SGLT2', '', 'Dapagliflozin', 'Viên nén bao phim', 'dapagliflozin', 'phối hợp; +', 'vỉ'],
  ['Tiêu hóa', 'Ức chế bơm proton', '', 'Esomeprazol', 'Viên nang cứng', 'esomeprazol', 'tiêm', 'nang'],
  ['Tiêu hóa', 'Ức chế bơm proton', '', 'Esomeprazol', 'Bột pha tiêm', 'esomeprazol', 'viên', 'lọ'],
  ['Tiêu hóa', 'Ức chế bơm proton', '', 'Pantoprazol', 'Viên bao tan ở ruột', 'pantoprazol', 'tiêm', 'vỉ'],
  ['Tiêu hóa', 'Bảo vệ niêm mạc dạ dày', '', 'Rebamipid', 'Viên nén bao phim', 'rebamipid', 'nhỏ mắt', 'vỉ'],
  ['Tiêu hóa', 'Chống nôn', '', 'Ondansetron', 'Dung dịch tiêm', 'ondansetron', 'viên', 'ống'],
  ['Tiêu hóa', 'Gan mật', '', 'Acid ursodeoxycholic', 'Viên nang cứng', 'acid ursodeoxycholic; ursodeoxycholic', '', 'nang'],
  ['Giảm đau, chống viêm', 'Giảm đau, hạ sốt', '', 'Paracetamol', 'Dung dịch tiêm truyền', 'paracetamol', 'viên; phối hợp; +', 'chai'],
  ['Giảm đau, chống viêm', 'Giảm đau, hạ sốt', '', 'Paracetamol', 'Viên nén', 'paracetamol', 'truyền; tiêm; sủi; phối hợp; +', 'vỉ'],
  ['Giảm đau, chống viêm', 'Chống viêm không steroid', '', 'Celecoxib', 'Viên nang cứng', 'celecoxib', '', 'nang'],
  ['Giảm đau, chống viêm', 'Chống viêm không steroid', '', 'Etoricoxib', 'Viên nén bao phim', 'etoricoxib', '', 'vỉ'],
  ['Giảm đau, chống viêm', 'Chống viêm không steroid', '', 'Meloxicam', 'Dung dịch tiêm', 'meloxicam', 'viên', 'ống'],
  ['Hô hấp', 'Giãn phế quản', '', 'Salbutamol', 'Khí dung định liều', 'salbutamol', 'dung dịch; ipratropium; viên', 'bình xịt'],
  ['Hô hấp', 'Giãn phế quản', '', 'Salbutamol', 'Dung dịch khí dung', 'salbutamol', 'định liều; ipratropium; viên', 'ống'],
  ['Hô hấp', 'Corticoid hít', '', 'Budesonid', 'Hỗn dịch khí dung', 'budesonid', 'formoterol; viên', 'ống'],
  ['Hô hấp', 'Kháng leukotrien', '', 'Montelukast', 'Viên nén bao phim', 'montelukast', '', 'vỉ'],
  ['Hô hấp', 'Long đờm', '', 'Acetylcystein', 'Bột pha uống', 'acetylcystein', 'tiêm; viên', 'gói']
];
/* Quy định đấu thầu thuốc tại cơ sở y tế công lập tách hai loại gói: thuốc generic có Nhóm 1 đến Nhóm 5, biệt dược gốc không chia nhóm */
var LOAI_THUOC = ['Generic', 'Biệt dược gốc'], NHOM_THAU = ['Nhóm 1', 'Nhóm 2', 'Nhóm 3', 'Nhóm 4', 'Nhóm 5', 'Biệt dược gốc', 'Chưa ghi nhóm'];
/* Tỉnh cũ và tỉnh, thành phố hiện nay (34 đơn vị) */
var TINH = 'An Giang|Bắc Ninh|Cà Mau|Cần Thơ|Cao Bằng|Đà Nẵng|Đắk Lắk|Điện Biên|Đồng Nai|Đồng Tháp|Gia Lai|Hà Nội|Hà Tĩnh|Hải Phòng|Hồ Chí Minh|Huế|Hưng Yên|Khánh Hòa|Lai Châu|Lâm Đồng|Lạng Sơn|Lào Cai|Nghệ An|Ninh Bình|Phú Thọ|Quảng Ngãi|Quảng Ninh|Quảng Trị|Sơn La|Tây Ninh|Thái Nguyên|Thanh Hóa|Tuyên Quang|Vĩnh Long'.split('|');
var TINH_CU = { 'Kiên Giang': 'An Giang', 'Bắc Giang': 'Bắc Ninh', 'Bạc Liêu': 'Cà Mau', 'Hậu Giang': 'Cần Thơ', 'Sóc Trăng': 'Cần Thơ', 'Quảng Nam': 'Đà Nẵng', 'Phú Yên': 'Đắk Lắk', 'Bình Phước': 'Đồng Nai', 'Tiền Giang': 'Đồng Tháp', 'Bình Định': 'Gia Lai', 'Hải Dương': 'Hải Phòng', 'Bà Rịa': 'Hồ Chí Minh', 'Vũng Tàu': 'Hồ Chí Minh', 'Bình Dương': 'Hồ Chí Minh', 'Thừa Thiên': 'Huế', 'Thái Bình': 'Hưng Yên', 'Ninh Thuận': 'Khánh Hòa', 'Bình Thuận': 'Lâm Đồng', 'Đắk Nông': 'Lâm Đồng', 'Yên Bái': 'Lào Cai', 'Hà Nam': 'Ninh Bình', 'Nam Định': 'Ninh Bình', 'Hòa Bình': 'Phú Thọ', 'Vĩnh Phúc': 'Phú Thọ', 'Kon Tum': 'Quảng Ngãi', 'Quảng Bình': 'Quảng Trị', 'Long An': 'Tây Ninh', 'Bắc Kạn': 'Thái Nguyên', 'Hà Giang': 'Tuyên Quang', 'Bến Tre': 'Vĩnh Long', 'Trà Vinh': 'Vĩnh Long' };

/* ═════════════ 1. CÀI ĐẶT, MENU ═════════════ */
function onOpen() {
  SpreadsheetApp.getUi().createMenu('Kết quả thầu')
    .addItem('Nạp tệp mới ngay', 'napTepMoi').addItem('Xếp lại hoạt chất, tên hãng', 'chuanHoaLai').addItem('Đóng gói cho ứng dụng', 'dongGoi')
    .addSeparator().addItem('Gửi thử bản tin cho tôi', 'guiThuBanTin').addItem('Kiểm tra cài đặt', 'kiemTra').addItem('Cài đặt lần đầu', 'caiDat').addToUi();
}
function caiDat() {
  var ss = SpreadsheetApp.getActive(), P = PropertiesService.getScriptProperties();
  ss.setSpreadsheetTimeZone(Session.getScriptTimeZone());                // ngày trong Sheet và trong mã cùng một múi giờ
  Object.keys(TAB).forEach(function (k) { tab_(k); });
  ['ch', 'cot'].forEach(function (k) { var co = {}; dong_(k).forEach(function (r) { co[r[0]] = 1; }); ghiThem_(k, (k === 'ch' ? MAU_CH : MAU_COT).filter(function (r) { return !co[r[0]]; })); });   // chạy lại thì chỉ thêm mục còn thiếu
  if (dong_('nhom').length === 0) ghiThem_('nhom', MAU_NHOM);
  if (!P.getProperty('KHOA')) P.setProperty('KHOA', Utilities.getUuid() + Utilities.getUuid());
  var toi = String(Session.getEffectiveUser().getEmail()).toLowerCase();
  if (toi && !dong_('ng').some(function (r) { return gon_(r[0]) === toi; })) ghiThem_('ng', [[toi, '', 'Quản trị', 'Có', 'Khi có kết quả mới', '', '']]);
  if (!cauHinh_()['Thư mục chứa tệp kết quả']) {
    var tm = DriveApp.createFolder('Tep ket qua trung thau'); datCauHinh_('Thư mục chứa tệp kết quả', tm.getUrl());
  }
  ScriptApp.getProjectTriggers().forEach(function (t) { if (/^(tuDong|banTinTuan)$/.test(t.getHandlerFunction())) ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('tuDong').timeBased().everyHours(1).create();
  ScriptApp.newTrigger('banTinTuan').timeBased().onWeekDay(ScriptApp.WeekDay.MONDAY).atHour(7).create();
  dongGoi(); nhatKy_('Cài đặt', 'Đã tạo đủ tab, hẹn giờ và khóa bí mật');
  var s = tinhTrang_(); Logger.log(s); bao_('Đã cài đặt xong'); return s;
}
function kiemTra() { var s = tinhTrang_(), ui = SpreadsheetApp.getUi(); ui.alert('Kiểm tra cài đặt', s, ui.ButtonSet.OK); }
function bao_(s) { try { SpreadsheetApp.getActive().toast(s, 'Kết quả thầu', 8); } catch (e) {} }
function tinhTrang_() {
  var ch = cauHinh_(), n = dong_('kq').length, tm = thuMuc_(), P = PropertiesService.getScriptProperties();
  var s = ['Số dòng kết quả: ' + n + ', dòng gói thầu: ' + dong_('goi').length, 'Thư mục đọc được: ' + (tm.map(function (f) { return f.getName(); }).join(', ') || 'chưa có'), 'Người dùng đang bật: ' + nguoi_().length,
    'Hẹn giờ: ' + ScriptApp.getProjectTriggers().length, 'Khóa bí mật: ' + (P.getProperty('KHOA') ? 'đã có' : 'chưa có'), 'Email còn gửi được hôm nay: ' + MailApp.getRemainingDailyQuota(), 'Địa chỉ ứng dụng: ' + (ch['Địa chỉ ứng dụng'] || 'chưa điền')].join('\n');
  return s;
}

/* ═════════════ 2. NẠP TỆP MỚI ═════════════ */
function tuDong() { napTepMoi(); if (PropertiesService.getScriptProperties().getProperty('DAU_TAY') !== dauTay_()) dongGoi(); }      // có người sửa tay trên Sheet thì đóng gói lại
function dauTay_() { return bam_(JSON.stringify(['goi', 'nhom', 'hang', 'cs', 'ch'].map(tho_))); }
function napTepMoi() {
  var khoa = LockService.getScriptLock(); if (!khoa.tryLock(5000)) return { them: 0, ban: true };
  try {
    var da = {}, t0 = Date.now(), moi = [], goiMoi = [], ds = [], tong = { them: 0, trung: 0, tep: 0, goi: 0, sua: 0 };
    dong_('tep').forEach(function (r) { da[r[0]] = String(r[2]); });
    quet_(thuMuc_(), 0, function (f) {
      var ten = f.getName(), loai = f.getMimeType(), sua = String(f.getLastUpdated().getTime());
      if (!/^~\$/.test(ten) && da[f.getId()] !== sua && (/\.(xlsx|csv)$/i.test(ten) || loai === 'application/vnd.google-apps.spreadsheet')) ds.push({ f: f, ten: ten, loai: loai, sua: sua });
    });
    if (!ds.length) { bao_('Không có tệp mới'); return tong; }           // không có tệp mới thì nghỉ ngay
    var bo = boChuan_(), co = {}, kho = khoGoi_(); dong_('kq').forEach(function (r) { co[r[C.ma]] = 1; });
    ds.sort(function (a, b) { return a.sua - b.sua; }).every(function (x) {
      if (Date.now() - t0 > 240000) return false;                        // gần hết 6 phút của Google thì dừng, lượt sau đọc tiếp
      var kq = { doc: 0, them: 0, trung: 0, ghi: '' };
      try {
        var bang = docTep_(x.f, x.loai, x.ten), dau = timDau_(bang, bo.cot);
        if (!dau) kq.ghi = 'Không thấy dòng tiêu đề, xem tab Tên cột';
        else if (dau.v.dong != null && dau.v.nt == null) {                 // danh sách gói thầu: gói mới thì thêm, gói cũ thì cập nhật
          var q = kho.nhan(bienGoi_(bang, dau, bo, x.ten)); kq.doc = q.doc; kq.them = q.them; kq.trung = q.doc - q.them; kq.ghi = q.sua ? 'Cập nhật ' + q.sua + ' dòng gói thầu' : ''; goiMoi = goiMoi.concat(q.moi); tong.goi += q.them; tong.sua += q.sua;
        }
        else {
          var dg = bienDoi_(bang, dau, bo, x.ten); kq.doc = dg.length;
          dg.forEach(function (r) { if (co[r[C.ma]]) kq.trung++; else { co[r[C.ma]] = 1; moi.push(r); kq.them++; } }); tong.them += kq.them; tong.trung += kq.trung;
        }
      } catch (e) { kq.ghi = 'Lỗi: ' + e.message; }
      ghiTep_(x.f.getId(), [x.f.getId(), x.ten, x.sua, new Date(), kq.doc, kq.them, kq.trung, kq.ghi]);
      tong.tep++; return true;
    });
    if (bo.hangMoi.length) ghiThem_('hang', bo.hangMoi); if (bo.csMoi.length) ghiThem_('cs', bo.csMoi);
    ghiThem_('kq', moi); kho.ghi(); if (moi.length || tong.goi || tong.sua) dongGoi();
    if (tong.tep) nhatKy_('Nạp tệp', tong.tep + ' tệp, thêm ' + tong.them + ' dòng kết quả, bỏ ' + tong.trung + ' dòng trùng, thêm ' + tong.goi + ' và cập nhật ' + tong.sua + ' dòng gói thầu');
    bao_('Đã đọc ' + tong.tep + ' tệp, thêm ' + tong.them + ' dòng kết quả, ' + tong.goi + ' dòng gói thầu');
    if (moi.length || goiMoi.length) baoMoi_(moi, goiMoi);
    return tong;
  } finally { khoa.releaseLock(); }
}
function quet_(ds, sau, viec) {                                          // đi hết thư mục con, tối đa 4 tầng (đủ cho thư mục BOT Hồ sơ thầu tạo)
  ds.forEach(function (tm) {
    var t = tm.getFiles(); while (t.hasNext()) viec(t.next());
    if (sau < 4) { var c = tm.getFolders(), a = []; while (c.hasNext()) a.push(c.next()); quet_(a, sau + 1, viec); }
  });
}
function thuMuc_() {
  return String(cauHinh_()['Thư mục chứa tệp kết quả'] || '').split(/[;\n]/).map(function (s) { var m = s.match(/[-\w]{20,}/); return m ? m[0] : ''; }).filter(String)
    .map(function (id) { try { return DriveApp.getFolderById(id); } catch (e) { return null; } }).filter(Boolean);
}
/* Đọc tệp thành bảng 2 chiều */
function docTep_(f, loai, ten) {
  if (loai === 'application/vnd.google-apps.spreadsheet') return SpreadsheetApp.openById(f.getId()).getSheets()[0].getDataRange().getValues();
  if (/\.csv$/i.test(ten)) return Utilities.parseCsv(f.getBlob().getDataAsString('UTF-8').replace(/^\uFEFF/, ''));
  return docXlsx_(f.getBlob());
}
function docXlsx_(blob) {                                                // tệp .xlsx thực chất là tệp nén chứa các tệp XML
  var tep = {}; Utilities.unzip(blob.setContentType('application/zip')).forEach(function (b) { tep[b.getName()] = b; });
  var giai = function (s) { return s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&#(\d+);/g, function (_, n) { return String.fromCharCode(n); }).replace(/&#x([0-9a-f]+);/gi, function (_, n) { return String.fromCharCode(parseInt(n, 16)); }).replace(/&amp;/g, '&'); };
  var chu = function (x) { var s = '', re = /<(?:\w+:)?t(?:\s[^>]*)?>([\s\S]*?)<\/(?:\w+:)?t>/g, m; while ((m = re.exec(x))) s += m[1]; return giai(s); };
  var ss = [], sst = tep['xl/sharedStrings.xml']; if (sst) { var X = sst.getDataAsString('UTF-8'), r1 = /<(?:\w+:)?si>([\s\S]*?)<\/(?:\w+:)?si>/g, m1; while ((m1 = r1.exec(X))) ss.push(chu(m1[1])); }
  var ten = Object.keys(tep).filter(function (n) { return /^xl\/worksheets\/[^\/]+\.xml$/.test(n); }).sort()[0]; if (!ten) return [];
  var S = tep[ten].getDataAsString('UTF-8'), bang = [], rr = /<(?:\w+:)?row[^>]*>([\s\S]*?)<\/(?:\w+:)?row>/g, m;
  while ((m = rr.exec(S))) {
    var dong = [], rc = /<(?:\w+:)?c\s([^>]*?)(?:\/>|>([\s\S]*?)<\/(?:\w+:)?c>)/g, c, k = -1;
    while ((c = rc.exec(m[1]))) {
      var o = (c[1].match(/r="([A-Z]+)\d+"/) || [])[1]; k = o ? cotSo_(o) : k + 1;
      var kieu = (c[1].match(/t="(\w+)"/) || [])[1], v = (/<(?:\w+:)?v>([\s\S]*?)<\/(?:\w+:)?v>/.exec(c[2] || '') || [])[1];
      while (dong.length < k) dong.push('');
      dong[k] = kieu === 's' ? ss[+v] || '' : kieu === 'inlineStr' ? chu(c[2] || '') : v == null ? '' : kieu === 'str' ? giai(v) : isNaN(v) ? v : +v;
    }
    bang.push(dong);
  }
  return bang;
}
function cotSo_(s) { var n = 0; for (var i = 0; i < s.length; i++) n = n * 26 + s.charCodeAt(i) - 64; return n - 1; }
/* Dòng tiêu đề là dòng khớp nhiều tên cột nhất trong 12 dòng đầu */
function timDau_(bang, cot) {
  var tot = null;
  for (var i = 0; i < Math.min(12, bang.length); i++) { var v = {}, n = 0; bang[i].forEach(function (o, j) { var k = cot[gon_(o)]; if (k && v[k] == null) { v[k] = j; n++; } }); if (n >= 5 && (!tot || n > tot.n)) tot = { dong: i, v: v, n: n }; }
  return tot && (tot.v.ten != null || tot.v.hoatchat != null) && tot.v.cs != null ? tot : null;
}
function bienDoi_(bang, dau, bo, tep) {
  var v = dau.v, lap = {}, ra = [], nay = new Date();
  for (var i = dau.dong + 1; i < bang.length; i++) {
    var d = bang[i], g = function (k) { return v[k] == null || d[v[k]] == null ? '' : d[v[k]]; }, ten = sach_(g('ten')) || sach_(g('hoatchat')), cs0 = sach_(g('cs')); if (!ten || !cs0) continue;
    var qc = sach_(g('qc')), hc = sach_(g('hoatchat')), da = sach_(g('dang')), lt = loaiThuoc_(g('tn'), g('tengoi')), hg0 = sach_(g('hg')) || sach_(g('nhan')), sl = so_(g('sl')), ngay = ngay_(g('ngay')), tinh = tinh_(g('tinh')) || tinh_(cs0);
    var hg = bo.hang(hg0, sach_(g('xx'))), cs = bo.coSo(cs0, tinh), nh = bo.nhom([ten, hc, qc, da].join(' ')); if (!nh[0] && bo.chiNhom) continue;
    var goc = [sach_(g('tb')), gon_(cs.ten), gon_(sach_(g('nt'))), gon_(ten), gon_(qc), gon_(hg), lt.join(''), sl].join('|'); lap[goc] = (lap[goc] || 0) + 1;
    var r = []; r[C.ma] = bam_(goc + '#' + lap[goc]); r[C.nap] = nay; r[C.td] = nh[0]; r[C.lv] = nh[1]; r[C.nh] = nh[0] ? nh[2] : hc || nh[2]; r[C.dang] = nh[3] || da; r[C.loai] = lt[0]; r[C.tn] = lt[1]; r[C.ten] = ten; r[C.qc] = qc; r[C.dv] = sach_(g('dv')); r[C.sl] = sl; r[C.gia] = so_(g('gia')) || ''; r[C.hg] = hg; r[C.hgg] = hg0; r[C.xx] = sach_(g('xx')); r[C.sdk] = sach_(g('sdk'));
    r[C.nt] = sach_(g('nt')); r[C.mnt] = sach_(g('mnt')); r[C.cs] = cs.ten; r[C.tinh] = cs.tinh || tinh; r[C.tb] = sach_(g('tb')); r[C.ht] = sach_(g('ht')); r[C.ngay] = ngay || ''; r[C.qd] = sach_(g('qd')); r[C.thang] = parseInt(g('thang'), 10) || ''; r[C.tg] = so_(g('tg')) || ''; r[C.tep] = tep;
    ra.push(r);
  }
  return ra;
}
/* Danh sách gói thầu: mỗi dòng là một mặt hàng trong một gói */
function bienGoi_(bang, dau, bo, tep) {
  var v = dau.v, lap = {}, ra = [], nay = new Date();
  for (var i = dau.dong + 1; i < bang.length; i++) {
    var d = bang[i], g = function (k) { return v[k] == null || d[v[k]] == null ? '' : d[v[k]]; }, ten = sach_(g('ten')) || sach_(g('hoatchat')), cs0 = sach_(g('cs')); if (!ten || !cs0) continue;
    var qc = sach_(g('qc')), tinh = tinh_(g('tinh')) || tinh_(cs0), cs = bo.coSo(cs0, tinh), da = sach_(g('dang')), lt = loaiThuoc_(g('tn'), g('tengoi')), hc = sach_(g('hoatchat')), nh = bo.nhom([ten, hc, qc, da].join(' ')); if (!nh[0] && bo.chiNhom) continue;
    var goc = ['goi', sach_(g('kh')) || sach_(g('tb')), gon_(cs.ten), gon_(ten), gon_(qc), gon_(nh[3] || da), lt.join('')].join('|'); lap[goc] = (lap[goc] || 0) + 1;
    var r = []; r[G.ma] = bam_(goc + '#' + lap[goc]); r[G.nap] = nay; r[G.kh] = sach_(g('kh')); r[G.tb] = sach_(g('tb')); r[G.ten] = sach_(g('tengoi')); r[G.cs] = cs.ten; r[G.tinh] = cs.tinh || tinh; r[G.ngay] = ngay_(g('ngay')) || ''; r[G.dong] = ngay_(g('dong')) || ''; r[G.giagoi] = so_(g('giagoi')) || '';
    r[G.td] = nh[0]; r[G.lv] = nh[1]; r[G.nh] = nh[0] ? nh[2] : hc || nh[2]; r[G.dang] = nh[3] || da; r[G.loai] = lt[0]; r[G.tn] = lt[1]; r[G.hang] = ten; r[G.qc] = qc; r[G.dv] = sach_(g('dv')); r[G.sl] = so_(g('sl')) || ''; r[G.gia] = so_(g('giakh')) || ''; r[G.du] = sach_(g('du')); r[G.lk] = sach_(g('lk')); r[G.sua] = nay; r[G.tep] = tep; ra.push(r);
  }
  return ra;
}
/* Tab Gói thầu: ô nào tệp mới để trống thì giữ chữ đang có, nhờ vậy phần tự ghi tay không bị xóa */
function khoGoi_() {
  var cu = tho_('goi'), vt = {}, moi = [], doi = false; cu.forEach(function (r) { if (r[G.ma]) vt[r[G.ma]] = r; });
  var giong = function (a, b) { var f = function (x) { return x && x.getTime ? x.getTime() : String(x); }; return f(a) === f(b); };
  return {
    nhan: function (ds) {
      var q = { doc: ds.length, them: 0, sua: 0, moi: [] };
      ds.forEach(function (r) {
        var c = vt[r[G.ma]]; if (!c) { vt[r[G.ma]] = r; moi.push(r); q.them++; q.moi.push(r); return; }
        var khac = false, moiMo = !c[G.tb] && r[G.tb];
        ['tb', 'ten', 'ngay', 'dong', 'giagoi', 'sl', 'gia', 'du', 'lk'].forEach(function (k) { if (r[G[k]] !== '' && !giong(c[G[k]], r[G[k]])) { c[G[k]] = r[G[k]]; khac = true; } });
        if (khac) { c[G.sua] = r[G.sua]; q.sua++; if (moi.indexOf(c) < 0) doi = true; if (moiMo) q.moi.push(c); }
      });
      return q;
    },
    ghi: function () { if (doi) ghiLai_('goi', cu); ghiThem_('goi', moi); }
  };
}
/* Dòng tự gõ vào tab Gói thầu chỉ cần bệnh viện, tên thuốc, ngày đăng; máy điền mã dòng, tỉnh, nhóm điều trị, hoạt chất và loại thuốc */
function nhapTay_() {
  var ds = tho_('goi'), bo = null;
  ds.forEach(function (r) {
    if (r[G.ma] || !r[G.hang] || !r[G.cs]) return; bo = bo || boChuan_(); var cs = bo.coSo(sach_(r[G.cs]), tinh_(r[G.tinh]) || tinh_(r[G.cs])), n = bo.nhom([r[G.hang], r[G.nh], r[G.qc], r[G.dang]].join(' ')), lt = loaiThuoc_(r[G.tn] || r[G.loai], r[G.ten]);
    r[G.ma] = Utilities.getUuid().slice(0, 13); r[G.nap] = r[G.sua] = new Date(); r[G.ngay] = r[G.ngay] || new Date(); r[G.cs] = cs.ten; r[G.tinh] = r[G.tinh] || cs.tinh; r[G.td] = n[0]; r[G.lv] = n[1]; r[G.nh] = n[0] ? n[2] : r[G.nh] || n[2]; r[G.dang] = n[3] || r[G.dang]; r[G.loai] = lt[0]; r[G.tn] = lt[1]; r[G.kh] = r[G.kh] || r[G.tb] || r[G.ten] || r[G.ma]; r[G.tep] = 'Gõ tay';
  });
  if (bo) { ghiThem_('cs', bo.csMoi); ghiLai_('goi', ds); }
}
/* Bộ quy tắc đọc từ các tab Hoạt chất, Hãng, Cơ sở y tế, Tên cột */
function boChuan_() {
  var cot = {}, H = {}, K = {}, nhom = [], hangMoi = [], csMoi = [], tach = function (s) { return String(s || '').split(';').map(gon_).filter(String); };
  dong_('cot').forEach(function (r) { tach(r[1]).forEach(function (x) { cot[x] = r[0]; }); });
  dong_('nhom').forEach(function (r) { nhom.push({ ra: [r[0], r[1], r[3], r[4]], co: tach(r[5]).map(function (x) { return x.split(/\s*\+\s*/); }), tru: tach(r[6]) }); });
  dong_('hang').forEach(function (r) { [gon_(r[0])].concat(tach(r[1])).forEach(function (x) { if (x) H[x] = r[0]; }); });
  dong_('cs').forEach(function (r) { [gon_(r[0])].concat(tach(r[1])).forEach(function (x) { if (x) K[x] = { ten: r[0], tinh: r[2] }; }); });
  return {
    cot: cot, hangMoi: hangMoi, csMoi: csMoi, chiNhom: gon_(cauHinh_()['Chỉ giữ hàng đã xếp nhóm']) === 'co',
    nhom: function (s) { var t = ' ' + gon_(s) + ' '; for (var i = 0; i < nhom.length; i++) { var n = nhom[i]; if (n.co.some(function (ph) { return ph.every(function (x) { return t.indexOf(' ' + x) >= 0; }); }) && !n.tru.some(function (x) { return t.indexOf(x) >= 0; })) return n.ra; } return ['', '', 'Chưa xếp nhóm', '']; },
    hang: function (s, nuoc) { if (!s) return 'Chưa ghi hãng'; var k = gon_(s); if (H[k]) return H[k]; H[k] = s; hangMoi.push([s, '', '', nuoc || '', 'Mới gặp, cần xem']); return s; },
    coSo: function (s, tinh) { var k = gon_(s); if (K[k]) return K[k]; K[k] = { ten: s, tinh: tinh }; csMoi.push([s, '', tinh, loaiCS_(s), 'Mới gặp, cần xem']); return K[k]; }
  };
}
/* Trả về [loại thuốc, nhóm thầu]. "N4", "4", "Nhóm 4" là một; gói biệt dược gốc không có nhóm. Ô nhóm để trống thì nhìn tên gói thầu */
function loaiThuoc_(s, tenGoi) {
  var t = gon_(s), m = t.match(/^(?:nhom|n)?\s*([1-5])$/), g = gon_(tenGoi); if (m) return ['Generic', 'Nhóm ' + m[1]];
  return /biet duoc goc|^bdg$/.test(t) || !t && /biet duoc goc/.test(g) ? ['Biệt dược gốc', ''] : t === 'generic' || /generic/.test(g) ? ['Generic', ''] : ['', ''];
}
/* Sửa bảng Hãng, Hoạt chất, Cơ sở y tế xong thì chạy hàm này để áp lại cho dữ liệu cũ */
function chuanHoaLai() {
  var bo = boChuan_(), ds = tho_('kq'), dg = tho_('goi'), n = 0;
  dg.forEach(function (r) { if (!r[G.ma]) return; var x = bo.nhom([r[G.hang], r[G.nh], r[G.qc], r[G.dang]].join(' ')); r[G.td] = x[0]; r[G.lv] = x[1]; if (x[0]) { r[G.nh] = x[2]; r[G.dang] = x[3]; } r[G.cs] = bo.coSo(r[G.cs], r[G.tinh]).ten; }); ghiLai_('goi', dg);
  ds.forEach(function (r) { if (!r[C.ma]) return; r[C.hg] = bo.hang(r[C.hgg] || r[C.hg], r[C.xx]); var k = bo.coSo(r[C.cs], r[C.tinh]), x = bo.nhom([r[C.ten], r[C.nh], r[C.qc], r[C.dang]].join(' ')); r[C.cs] = k.ten; if (k.tinh) r[C.tinh] = k.tinh; r[C.td] = x[0]; r[C.lv] = x[1]; if (x[0]) { r[C.nh] = x[2]; r[C.dang] = x[3]; } n++; }); ghiLai_('kq', ds);
  dongGoi(); nhatKy_('Xếp lại', n + ' dòng'); return n;
}

/* ═════════════ 3. ĐÓNG GÓI CHO ỨNG DỤNG ═════════════ */
function dongGoi() {
  nhapTay_();
  var ds = dong_('kq'), ch = cauHinh_(), th0 = +ch['Thời gian hợp đồng mặc định (tháng)'] || 12, tu = {}, vt = {};
  var so = function (bang, khoa, o) { var T = vt[bang] || (vt[bang] = {}), L = tu[bang] || (tu[bang] = []); if (T[khoa] == null) { T[khoa] = L.length; L.push(o === undefined ? khoa : o); } return T[khoa]; };
  var nuoc = {}, anh = {}, loai = {}; dong_('hang').forEach(function (r) { nuoc[r[0]] = r[3]; anh[r[0]] = r[5]; }); dong_('cs').forEach(function (r) { loai[r[0]] = r[3]; });
  var nh = function (td, lv, ten, dang, hinh, phu) { lv = lv || td; return so('nh', [td, lv, ten, dang].join('|'), [so('lv', td + '|' + lv, [lv, so('td', td)]), ten, hinh || '', dang || '', phu || '']); };
  dong_('nhom').forEach(function (r) { nh(r[0], r[1], r[3], r[4], r[7], r[2]); }); NHOM_THAU.forEach(function (t) { so('tn', t); }); TINH.forEach(function (t) { so('ti', t); });
  var coSo = function (ten, tinh) { return so('cs', ten, [ten, tinh ? so('ti', tinh) : -1, loai[ten] || loaiCS_(ten)]); }, chua = 0, tn = function (loai, nhom) { return so('tn', loai === LOAI_THUOC[1] ? loai : nhom || NHOM_THAU[6]); };
  var d = { nh: [], tn: [], sp: [], qc: [], dv: [], sl: [], gi: [], hg: [], xx: [], sd: [], nt: [], cs: [], tb: [], ht: [], ng: [], th: [], tg: [], na: [] };
  ds.forEach(function (r) {
    var ng = ngay_(r[C.ngay]); if (!ng) return; if (!r[C.td]) { chua++; return; }          // thuốc chưa có trong tab Hoạt chất: không gửi về ứng dụng, chỉ báo số dòng
    d.nh.push(nh(r[C.td], r[C.lv], r[C.nh], r[C.dang])); d.tn.push(tn(r[C.loai], r[C.tn])); d.sp.push(so('sp', r[C.ten])); d.qc.push(so('qc', r[C.qc])); d.dv.push(so('dv', r[C.dv])); d.sl.push(+r[C.sl] || 0); d.gi.push(+r[C.gia] || 0);
    d.hg.push(so('hg', r[C.hg], [r[C.hg], nuoc[r[C.hg]] || '', anh[r[C.hg]] || ''])); d.xx.push(so('xx', r[C.xx])); d.sd.push(so('sd', r[C.sdk])); d.nt.push(so('nt', r[C.nt])); d.cs.push(coSo(r[C.cs], r[C.tinh]));
    d.tb.push(so('tb', r[C.tb])); d.ht.push(so('ht', r[C.ht])); d.ng.push(soNgay_(ng)); d.th.push(+r[C.thang] || th0); d.tg.push(+r[C.tg] || 0); d.na.push(soNgay_(ngay_(r[C.nap]) || ng));
  });
  /* gói thầu: g là danh sách gói, h là hàng trong gói (cột g của h là vị trí gói) */
  var g = { km: [], tb: [], ten: [], cs: [], ng: [], dg: [], gi: [], du: [], lk: [], na: [], su: [] }, h = { g: [], nh: [], tn: [], sp: [], qc: [], dv: [], sl: [], gi: [] }, vg = {}, cu = Date.now() - 550 * 864e5;
  dong_('goi').forEach(function (r) {
    var ng = ngay_(r[G.ngay]); if (!ng || ng.getTime() < cu || !r[G.td]) return; var k = (r[G.kh] || r[G.tb]) + '|' + r[G.cs], i = vg[k], dong = ngay_(r[G.dong]);
    if (i == null) { i = vg[k] = g.km.length; g.km.push(r[G.kh]); g.tb.push(r[G.tb] ? so('tb', r[G.tb]) : -1); g.ten.push(r[G.ten]); g.cs.push(coSo(r[G.cs], r[G.tinh])); g.ng.push(soNgay_(ng)); g.dg.push(dong ? soNgay_(dong) : 0); g.gi.push(+r[G.giagoi] || 0); g.du.push(String(r[G.du] || '').split(';').map(sach_).filter(String).map(function (x) { return so('nt', x); })); g.lk.push(/^https?:/.test(r[G.lk]) ? r[G.lk] : ''); g.na.push(soNgay_(ngay_(r[G.nap]) || ng)); g.su.push(soNgay_(ngay_(r[G.sua]) || ng)); }
    h.g.push(i); h.nh.push(nh(r[G.td], r[G.lv], r[G.nh], r[G.dang])); h.tn.push(tn(r[G.loai], r[G.tn])); h.sp.push(so('sp', r[G.hang])); h.qc.push(so('qc', r[G.qc])); h.dv.push(so('dv', r[G.dv])); h.sl.push(+r[G.sl] || 0); h.gi.push(+r[G.gia] || 0);
  });
  var v = String(Date.now()), goi = JSON.stringify({ v: v, luc: new Date().toISOString(), bao: +ch['Báo trước khi hết hạn (ngày)'] || 90, ty: +ch['Tỷ giá USD'] || 26000, chua: chua, tu: tu, d: d, g: g, h: h });
  var b64 = Utilities.base64Encode(Utilities.gzip(Utilities.newBlob(goi, 'application/json', 'goi.json')).getBytes()), P = PropertiesService.getScriptProperties(), id = P.getProperty('GOI_ID'), f = null;
  if (id) try { f = DriveApp.getFileById(id); if (f.isTrashed()) f = null; } catch (e) { f = null; }
  if (f) f.setContent(b64); else { f = DriveApp.createFile('goi-du-lieu-ung-dung.txt', b64, 'text/plain'); P.setProperty('GOI_ID', f.getId()); }
  P.setProperty('GOI_V', v); P.setProperty('DAU_TAY', dauTay_()); catDem_(b64, v); return d.nh.length;
}
function catDem_(b64, v) { try { var c = CacheService.getScriptCache(), o = {}, n = Math.ceil(b64.length / 90000); if (n > 60) return; for (var i = 0; i < n; i++) o['goi_' + v + '_' + i] = b64.substr(i * 90000, 90000); o['goi_' + v] = String(n); c.putAll(o, 21600); } catch (e) {} }
function layGoi_() {
  var P = PropertiesService.getScriptProperties(), v = P.getProperty('GOI_V'), c = CacheService.getScriptCache(), n = +c.get('goi_' + v);
  if (n) { var ks = []; for (var i = 0; i < n; i++) ks.push('goi_' + v + '_' + i); var o = c.getAll(ks), s = ks.map(function (k) { return o[k] || ''; }); if (s.every(String)) return { v: v, b64: s.join('') }; }
  var b = DriveApp.getFileById(P.getProperty('GOI_ID')).getBlob().getDataAsString(); catDem_(b, v); return { v: v, b64: b };
}

/* ═════════════ 4. ỨNG DỤNG HỎI, MÁY CHỦ TRẢ LỜI ═════════════ */
function doGet() { return ContentService.createTextOutput('Máy chủ đang chạy. Dán địa chỉ này vào tệp cau-hinh.js của ứng dụng.'); }
function doPost(e) {
  var p = {}, r; try { p = JSON.parse(e.postData.contents); } catch (x) {}
  try {
    if (p.viec === 'guiMa') r = guiMa_(p); else if (p.viec === 'nhapMa') r = nhapMa_(p); else if (p.viec === 'thu') r = { ok: true, ten: cauHinh_()['Tên ứng dụng'], dong: Math.max(0, tab_('kq').getLastRow() - 1) };
    else { var u = phien_(p.tk); r = !u ? { ok: false, ma: 'DANGNHAP', loi: 'Cần đăng nhập lại' } : VIEC[p.viec] ? VIEC[p.viec](p, u) : { ok: false, loi: 'Không có việc này' }; }
  } catch (x) { r = { ok: false, loi: String(x.message || x) }; }
  return ContentService.createTextOutput(JSON.stringify(r)).setMimeType(ContentService.MimeType.JSON);
}
var VIEC = {
  mo: function (p, u) {
    var g = p.v && p.v === PropertiesService.getScriptProperties().getProperty('GOI_V') ? { v: p.v } : layGoi_(), vai = { toi: [], doi: [], npp: npp_() };
    dong_('hang').forEach(function (r) { if (r[2] === 'Của tôi') vai.toi.push(r[0]); if (r[2] === 'Đối thủ') vai.doi.push(r[0]); });
    return { ok: true, v: g.v, b64: g.b64, vai: vai, toi: { email: u.email, ten: u.ten, quyen: u.quyen, nhan: u.nhan, tinh: u.tinh },
      td: dong_('td').filter(function (r) { return gon_(r[0]) === u.email; }).map(function (r) { return [r[1], r[2]]; }),
      dt: dong_('dt').map(function (r) { return { ma: r[0], ngay: ngayVN_(r[1]), nguoi: r[2], hang: r[3], cd: r[4], nd: r[5], nguon: r[6] }; }) };
  },
  theoDoi: function (p, u) {
    return khoa_(function () {
      var sh = tab_('td'), ds = dong_('td'), i = -1; ds.forEach(function (r, k) { if (gon_(r[0]) === u.email && r[1] === p.loai && r[2] === p.ten) i = k; });
      if (p.bo) { if (i >= 0) sh.deleteRow(i + 2); } else if (i < 0) ghiThem_('td', [[u.email, p.loai, p.ten, new Date()]]);
      return { ok: true };
    });
  },
  ghiDoiThu: function (p, u) {
    return khoa_(function () {
      var ds = dong_('dt'), i = -1; ds.forEach(function (r, k) { if (r[0] === p.ma) i = k; });
      if (p.bo) { if (i >= 0 && (u.quyen === 'Quản trị' || ds[i][2] === (u.ten || u.email))) tab_('dt').deleteRow(i + 2); }
      else if (i < 0) ghiThem_('dt', [[p.ma, new Date(), u.ten || u.email, p.hang, p.cd, String(p.nd || '').slice(0, 2000), String(p.nguon || '').slice(0, 500)]]);
      return { ok: true };
    });
  },
  nhanEmail: function (p, u) { return khoa_(function () { tab_('ng').getRange(u.dong, 5, 1, 2).setValues([[p.nhan, p.tinh || '']]); return { ok: true }; }); }
};
function khoa_(fn) { var l = LockService.getScriptLock(); l.waitLock(20000); try { return fn(); } finally { l.releaseLock(); } }
/* Đăng nhập: email có trong tab Người dùng, nhận mã 6 số, nhập đúng thì cấp phiên có chữ ký */
function guiMa_(p) {
  var em = gon_(p.email), u = nguoi_().filter(function (x) { return x.email === em; })[0], c = CacheService.getScriptCache(), n = +(c.get('lan_' + bam_(em)) || 0);
  if (!u) return { ok: false, loi: 'Email này chưa có trong danh sách người dùng' }; if (n >= 5) return { ok: false, loi: 'Đã gửi nhiều mã, vui lòng thử lại sau 15 phút' };
  var ma = String(Math.floor(100000 + Math.random() * 900000)), ten = cauHinh_()['Tên ứng dụng'] || 'Kết quả thầu';
  c.put('ma_' + bam_(em), ky_(ma + em), 600); c.put('sai_' + bam_(em), '0', 600); c.put('lan_' + bam_(em), String(n + 1), 900);
  MailApp.sendEmail({ to: em, name: ten, subject: ma + ' là mã đăng nhập ' + ten, htmlBody: thu_('Mã đăng nhập', '<p style="font-size:30px;font-weight:700;letter-spacing:6px;margin:8px 0">' + ma + '</p><p>Mã dùng được trong 10 phút.</p>', '') });
  return { ok: true };
}
function nhapMa_(p) {
  var em = gon_(p.email), c = CacheService.getScriptCache(), h = bam_(em), sai = +(c.get('sai_' + h) || 0), dung = c.get('ma_' + h);
  if (!dung || sai >= 5) return { ok: false, loi: 'Mã đã hết hạn, vui lòng lấy mã mới' };
  if (ky_(String(p.ma || '').trim() + em) !== dung) { c.put('sai_' + h, String(sai + 1), 600); return { ok: false, loi: 'Mã chưa đúng' }; }
  c.remove('ma_' + h); var u = nguoi_().filter(function (x) { return x.email === em; })[0]; if (!u) return { ok: false, loi: 'Email này chưa có trong danh sách người dùng' };
  tab_('ng').getRange(u.dong, 7).setValue(new Date());
  var het = Date.now() + (+cauHinh_()['Số ngày giữ đăng nhập'] || 60) * 864e5, than = Utilities.base64EncodeWebSafe(em + '|' + het);
  return { ok: true, tk: than + '.' + ky_(than) };
}
function phien_(tk) {
  var a = String(tk || '').split('.'); if (a.length !== 2 || ky_(a[0]) !== a[1]) return null;
  var b = Utilities.newBlob(Utilities.base64DecodeWebSafe(a[0])).getDataAsString().split('|'); if (+b[1] < Date.now()) return null;
  return nguoi_().filter(function (x) { return x.email === b[0]; })[0] || null;          // xoá tên khỏi tab Người dùng là mất quyền ngay
}
function ky_(s) { return Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(s, PropertiesService.getScriptProperties().getProperty('KHOA'))).replace(/=+$/, ''); }
function nguoi_() { var ra = []; dong_('ng').forEach(function (r, i) { if (r[0] && gon_(r[3]) !== 'khong') ra.push({ dong: i + 2, email: gon_(r[0]), ten: r[1], quyen: r[2], nhan: r[4], tinh: String(r[5] || '') }); }); return ra; }

/* ═════════════ 5. EMAIL ═════════════ */
function baoMoi_(moi, goiMoi) {
  if (gon_(cauHinh_()['Gửi email']) === 'khong') return 0; var td = dong_('td'), toi = hangCua_('Của tôi'), n = 0;
  nguoi_().forEach(function (u) {
    if (gon_(u.nhan) !== 'khi co ket qua moi' || MailApp.getRemainingDailyQuota() < 2) return;
    var ds = moi.filter(loc_(u)), dg = (goiMoi || []).filter(loc_(u, G.tinh)), ts = {}; td.forEach(function (r) { if (gon_(r[0]) === u.email) ts[r[1] + '|' + r[2]] = 1; }); if (!ds.length && !dg.length) return;
    var quan = ds.filter(function (r) { return ts['Cơ sở y tế|' + r[C.cs]] || ts['Tỉnh|' + r[C.tinh]] || ts['Gói thầu|' + r[C.tb]] || ts['Hãng|' + r[C.hg]] || ts['Nhà thầu|' + r[C.nt]]; }), cua = ds.filter(function (r) { return toi[r[C.hg]]; }), a = goi_(ds), b = goi_(dg, G.kh);
    var than = (a ? '<p>Vừa có ' + a + ' gói thầu công bố kết quả, gồm ' + ds.length + ' mặt hàng.</p>' : '') + (quan.length ? muc_('Nơi đang theo dõi', bang_(quan, 12)) : '') + (cua.length ? muc_('Hãng của mình trúng', bang_(cua, 8)) : '') + (a ? muc_('Theo nhóm điều trị', dem_(ds, C.td, 8)) : '') + (b ? muc_('Gói thầu mới', bangGoi_(dg, 10)) : '');
    MailApp.sendEmail({ to: u.email, name: cauHinh_()['Tên ứng dụng'], subject: [a && a + ' gói có kết quả', b && b + ' gói thầu mới', quan.length && goi_(quan) + ' gói ở nơi đang theo dõi'].filter(Boolean).join(', '), htmlBody: thu_('Tin thầu mới', than, a ? '#/ban-do/kq' : '#/goi-thau') }); n++;
  });
  if (n) nhatKy_('Gửi email', 'Tin thầu mới, ' + n + ' người nhận'); return n;
}
function banTinTuan() { return banTin_(function (u) { return gon_(u.nhan) !== 'khong'; }); }
function guiThuBanTin() { var toi = gon_(Session.getEffectiveUser().getEmail()); return banTin_(function (u) { return u.email === toi; }); }
function banTin_(ai) {
  if (gon_(cauHinh_()['Gửi email']) === 'khong') return 0; var ds = dong_('kq'), nay = Date.now(), bao = +cauHinh_()['Báo trước khi hết hạn (ngày)'] || 90, th0 = +cauHinh_()['Thời gian hợp đồng mặc định (tháng)'] || 12, toi = hangCua_('Của tôi'), n = 0;
  nguoi_().filter(ai).forEach(function (u) {
    if (MailApp.getRemainingDailyQuota() < 2) return;
    var cua = ds.filter(loc_(u)), tuan = cua.filter(function (r) { var d = ngay_(r[C.nap]); return d && nay - d.getTime() < 7 * 864e5; }), het = [], thay = {};
    cua.forEach(function (r) { var d = ngay_(r[C.ngay]); if (!d) return; var h = new Date(d.getTime()); h.setMonth(h.getMonth() + (+r[C.thang] || th0)); var con = Math.ceil((h.getTime() - nay) / 864e5), k = r[C.tb]; if (con <= 0 || con > bao) return; if (!thay[k]) het.push(thay[k] = [con, r, {}]); thay[k][2][r[C.td] || 'Khác'] = 1; });
    het.sort(function (a, b) { return a[0] - b[0]; });
    var than = '<p>Tuần qua có ' + goi_(tuan) + ' gói thầu công bố kết quả, ' + tuan.length + ' mặt hàng, trong đó hãng của mình trúng ' + tuan.filter(function (r) { return toi[r[C.hg]]; }).length + ' mặt hàng.</p>' + (tuan.length ? muc_('Nhóm điều trị có kết quả', dem_(tuan, C.td, 8)) + muc_('Nhà thầu trúng nhiều nhất', dem_(tuan, C.nt, 5)) : '')
      + (het.length ? muc_('Hợp đồng sắp hết hạn trong ' + bao + ' ngày', '<table style="border-collapse:collapse;width:100%">' + het.slice(0, 12).map(function (x) { return o_([x[1][C.cs], Object.keys(x[2]).join(', '), 'còn ' + x[0] + ' ngày']); }).join('') + '</table>') : '');
    var sap = dong_('goi').filter(loc_(u, G.tinh)).filter(function (r) { var d = ngay_(r[G.dong]); return r[G.tb] && d && d.getTime() > nay && d.getTime() < nay + 14 * 864e5; }); if (sap.length) than += muc_('Đóng thầu trong 14 ngày', bangGoi_(sap, 10));
    MailApp.sendEmail({ to: u.email, name: cauHinh_()['Tên ứng dụng'], subject: 'Bản tin thầu tuần này, ' + goi_(tuan) + ' gói mới, ' + het.length + ' hợp đồng sắp hết hạn', htmlBody: thu_('Bản tin thầu trong tuần', than, '#/') }); n++;
  });
  if (n) nhatKy_('Gửi email', 'Bản tin tuần, ' + n + ' người nhận'); return n;
}
function loc_(u, cot) { var t = u.tinh.split(';').map(gon_).filter(String), k = cot == null ? C.tinh : cot; return function (r) { return !t.length || t.indexOf(gon_(r[k])) >= 0; }; }
function npp_() { return String(cauHinh_()['Nhà phân phối của mình'] || '').split(';').map(sach_).filter(String); }
function hangCua_(vai) { var o = {}; dong_('hang').forEach(function (r) { if (r[2] === vai) o[r[0]] = 1; }); return o; }
function goi_(ds, cot) { var o = {}, k = cot == null ? C.tb : cot; ds.forEach(function (r) { o[r[k]] = 1; }); return Object.keys(o).length; }
function o_(a) { return '<tr>' + a.map(function (x, i) { return '<td style="padding:8px 10px 8px 0;border-bottom:1px solid #DBE3EA;vertical-align:top' + (i === a.length - 1 ? ';text-align:right;white-space:nowrap' : '') + '">' + thoat_(x) + '</td>'; }).join('') + '</tr>'; }
function bang_(ds, n) { return '<table style="border-collapse:collapse;width:100%">' + ds.slice(0, n).map(function (r) { return o_([r[C.cs], r[C.nh], r[C.ten] + ', ' + r[C.hg] + (r[C.tn] || r[C.loai] ? ', ' + (r[C.tn] || r[C.loai].toLowerCase()) : ''), soVN_(r[C.sl]) + ' ' + String(r[C.dv]).toLowerCase()]); }).join('') + '</table>' + (ds.length > n ? '<p style="color:#566B7D">Còn ' + (ds.length - n) + ' dòng nữa trong ứng dụng.</p>' : ''); }
function bangGoi_(ds, n) {                                                // mỗi gói một dòng: bệnh viện, các nhóm điều trị, ngày đóng thầu
  var o = {}, L = []; ds.forEach(function (r) { var k = r[G.kh] || r[G.tb]; if (!o[k]) L.push(o[k] = { r: r, nh: {} }); if (r[G.td]) o[k].nh[r[G.td]] = 1; });
  L.sort(function (a, b) { return (ngay_(a.r[G.dong]) || 9e15) - (ngay_(b.r[G.dong]) || 9e15); });
  return '<table style="border-collapse:collapse;width:100%">' + L.slice(0, n).map(function (x) { return o_([x.r[G.cs], Object.keys(x.nh).join(', '), x.r[G.tb] ? 'đóng thầu ' + ngayVN_(x.r[G.dong]) : 'kế hoạch']); }).join('') + '</table>' + (L.length > n ? '<p style="color:#566B7D">Còn ' + (L.length - n) + ' gói nữa trong ứng dụng.</p>' : '');
}
function dem_(ds, cot, n) { var o = {}; ds.forEach(function (r) { o[r[cot]] = (o[r[cot]] || 0) + 1; }); return '<table style="border-collapse:collapse;width:100%">' + Object.keys(o).sort(function (a, b) { return o[b] - o[a]; }).slice(0, n).map(function (k) { return o_([k, o[k] + ' mặt hàng']); }).join('') + '</table>'; }
function muc_(ten, x) { return '<h3 style="font-size:16px;margin:24px 0 6px;color:#0F3A56">' + ten + '</h3>' + x; }
function thu_(ten, than, neo) {
  var ch = cauHinh_(), dc = String(ch['Địa chỉ ứng dụng'] || '').replace(/#.*$/, '');
  return '<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#22384A;max-width:640px"><h2 style="font-size:21px;margin:0 0 12px">' + ten + '</h2>' + than + (dc && neo ? '<p style="margin:26px 0"><a href="' + dc + neo + '" style="background:#0F3A56;color:#fff;text-decoration:none;padding:12px 22px;border-radius:8px;font-weight:700">Mở ứng dụng</a></p>' : '') + '<p style="color:#566B7D;font-size:13px">Đổi lịch nhận email trong ứng dụng, mục Cài đặt.</p></div>';
}

/* ═════════════ 6. VIỆC NHỎ DÙNG CHUNG ═════════════ */
function tab_(k) {
  var ss = SpreadsheetApp.getActive(), sh = ss.getSheetByName(TAB[k]); if (sh) return sh;
  sh = ss.insertSheet(TAB[k]); sh.getRange(1, 1, 1, DAU[k].length).setValues([DAU[k]]).setFontWeight('bold').setBackground('#DBE3EA'); sh.setFrozenRows(1); return sh;
}
function tho_(k) { var sh = tab_(k), n = sh.getLastRow(); return n < 2 ? [] : sh.getRange(2, 1, n - 1, DAU[k].length).getValues(); }                     // mọi dòng, kể cả dòng trống ở giữa
function dong_(k) { return tho_(k).filter(function (r) { return r[0] !== '' && r[0] != null; }); }
function ghiLai_(k, ds) { if (ds.length) tab_(k).getRange(2, 1, ds.length, DAU[k].length).setValues(ds.map(function (r) { return r.map(anToan_); })); }
function ghiThem_(k, ds) { if (!ds.length) return; var sh = tab_(k), n = sh.getLastRow() + 1; if (n + ds.length > sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(), n + ds.length - sh.getMaxRows() + 200); sh.getRange(n, 1, ds.length, DAU[k].length).setValues(ds.map(function (r) { var a = []; for (var i = 0; i < DAU[k].length; i++) a.push(anToan_(r[i] == null ? '' : r[i])); return a; })); }
function ghiTep_(id, r) { var ds = dong_('tep'), i = -1; ds.forEach(function (x, k) { if (x[0] === id) i = k; }); if (i >= 0) tab_('tep').getRange(i + 2, 1, 1, r.length).setValues([r]); else ghiThem_('tep', [r]); }
function anToan_(v) { return typeof v === 'string' && /^[=+@]/.test(v) ? "'" + v : v; }      // chữ bắt đầu bằng = không được biến thành công thức
function cauHinh_() { var o = {}; dong_('ch').forEach(function (r) { o[r[0]] = r[1]; }); return o; }
function datCauHinh_(muc, gt) { var ds = dong_('ch'); for (var i = 0; i < ds.length; i++) if (ds[i][0] === muc) return tab_('ch').getRange(i + 2, 2).setValue(gt); ghiThem_('ch', [[muc, gt, '']]); }
function nhatKy_(viec, ct) { ghiThem_('nk', [[new Date(), viec, ct]]); }
function gon_(s) { return String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/\s+/g, ' ').trim(); }
function sach_(s) { return String(s == null ? '' : s).normalize('NFC').replace(/\s+/g, ' ').trim(); }
function so_(v) { if (typeof v === 'number') return v; var s = String(v == null ? '' : v).replace(/\s/g, ''); if (/^\d{1,3}([.]\d{3})+(,\d+)?$/.test(s)) s = s.replace(/\./g, '').replace(',', '.'); else if (/^\d{1,3}(,\d{3})+([.]\d+)?$/.test(s)) s = s.replace(/,/g, ''); else s = s.replace(',', '.'); return parseFloat(s) || 0; }
function ngay_(v) { if (v instanceof Date || Object.prototype.toString.call(v) === '[object Date]') return v; if (typeof v === 'number' && v > 30000) return new Date(Date.UTC(1899, 11, 30) + v * 864e5 - 7 * 36e5); var m = String(v || '').match(/(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})/); if (m) return new Date(+m[3], m[2] - 1, +m[1]); m = String(v || '').match(/(\d{4})-(\d{2})-(\d{2})/); return m ? new Date(+m[1], m[2] - 1, +m[3]) : null; }
function soNgay_(d) { return Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2020, 0, 1)) / 864e5); }
function ngayVN_(v) { var d = ngay_(v); return d ? ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2) + '/' + d.getFullYear() : ''; }
function soVN_(n) { return String(Math.round(+n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
function tinh_(s) { var t = ' ' + gon_(s).replace(/[^a-z0-9]+/g, ' ') + ' ', i, k; for (i = 0; i < TINH.length; i++) if (t.indexOf(' ' + gon_(TINH[i]) + ' ') >= 0) return TINH[i]; for (k in TINH_CU) if (t.indexOf(' ' + gon_(k) + ' ') >= 0) return TINH_CU[k]; return ''; }
function loaiCS_(s) { var t = gon_(s); return /trung tam y te/.test(t) ? 'Trung tâm y tế' : /da khoa/.test(t) ? 'Bệnh viện đa khoa' : /benh vien|^bv /.test(t) ? 'Bệnh viện chuyên khoa' : 'Đơn vị khác'; }
function thoat_(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function bam_(s) { var a = 0xdeadbeef, b = 0x41c6ce57; for (var i = 0; i < s.length; i++) { var c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909); return (b >>> 0).toString(36) + (a >>> 0).toString(36); }
