/**
 * MÁY CHỦ CỦA ỨNG DỤNG KẾT QUẢ THẦU (Google Apps Script, nằm trong file Google Sheet)
 *
 * Việc của tệp này:
 *   1. Mở thư mục Google Drive, tìm tệp kết quả trúng thầu mới (Excel tải từ cổng đấu thầu, BOT Hồ sơ thầu gửi lên, hoặc tự kéo vào).
 *   2. Đọc từng dòng, bỏ dòng trùng, thống nhất tên hãng và tên bệnh viện, xếp nhóm hàng, ghi vào tab "Kết quả".
 *   3. Gói toàn bộ dữ liệu thành một tệp nhẹ cho ứng dụng tải về.
 *   4. Gửi email khi có kết quả mới và bản tin mỗi sáng thứ Hai.
 *   5. Chỉ trả dữ liệu cho người có tên trong tab "Người dùng", sau khi nhập đúng mã 6 số gửi qua email.
 *
 * Cài lần đầu: dán tệp này, chọn hàm caiDat, bấm Chạy, cho phép. Sau đó Triển khai, chọn Ứng dụng web.
 * Khóa bí mật do caiDat tự tạo và cất trong Thuộc tính tập lệnh, không nằm trong mã.
 */

var TAB = { kq: 'Kết quả', nhom: 'Nhóm hàng', hang: 'Hãng', cs: 'Cơ sở y tế', ng: 'Người dùng', td: 'Theo dõi', dt: 'Đối thủ', cot: 'Tên cột', tep: 'Tệp đã nạp', ch: 'Cấu hình', nk: 'Nhật ký' };
var DAU = {
  kq: ['Mã dòng', 'Ngày nạp', 'Lĩnh vực', 'Nhóm hàng', 'Tên hàng hóa', 'Quy cách, hàm lượng', 'Đơn vị tính', 'Số lượng', 'Đơn giá trúng thầu', 'Hãng', 'Hãng (theo tệp gốc)', 'Xuất xứ', 'Số lưu hành, số đăng ký', 'Nhà thầu trúng', 'Mã nhà thầu', 'Cơ sở y tế', 'Tỉnh, thành phố', 'Mã gói thầu (TBMT)', 'Hình thức', 'Ngày có kết quả', 'Số quyết định', 'Thời gian hợp đồng (tháng)', 'Số nhà thầu dự', 'Tệp nguồn'],
  nhom: ['Lĩnh vực', 'Nhóm hàng', 'Từ khóa nhận vào', 'Từ khóa loại ra'],
  hang: ['Hãng', 'Cách viết khác', 'Vai trò', 'Nước', 'Ghi chú'],
  cs: ['Cơ sở y tế', 'Cách viết khác', 'Tỉnh, thành phố', 'Loại hình', 'Ghi chú'],
  ng: ['Email', 'Họ tên', 'Vai trò', 'Đang dùng', 'Nhận email', 'Tỉnh quan tâm', 'Đăng nhập lần cuối'],
  td: ['Email', 'Loại', 'Tên', 'Ngày thêm'],
  dt: ['Mã', 'Ngày', 'Người ghi', 'Hãng', 'Chủ đề', 'Nội dung', 'Nguồn'],
  cot: ['Cột của ứng dụng', 'Tên cột có thể gặp trong tệp tải về'],
  tep: ['Mã tệp', 'Tên tệp', 'Sửa lần cuối', 'Nạp lúc', 'Số dòng đọc', 'Thêm mới', 'Trùng, bỏ qua', 'Ghi chú'],
  ch: ['Mục', 'Giá trị', 'Giải thích'],
  nk: ['Lúc', 'Việc', 'Chi tiết']
};
/* Vị trí cột trong tab Kết quả (bắt đầu từ 0) */
var C = { ma: 0, nap: 1, lv: 2, nh: 3, ten: 4, qc: 5, dv: 6, sl: 7, gia: 8, hg: 9, hgg: 10, xx: 11, sdk: 12, nt: 13, mnt: 14, cs: 15, tinh: 16, tb: 17, ht: 18, ngay: 19, qd: 20, thang: 21, tg: 22, tep: 23 };

/* ───────────── GIÁ TRỊ KHỞI ĐẦU, sau này sửa thẳng trên Sheet ───────────── */
var MAU_CH = [
  ['Tên ứng dụng', 'Kết quả thầu', 'Hiện trong email'],
  ['Địa chỉ ứng dụng', '', 'Địa chỉ trang GitHub Pages, dùng cho nút Mở ứng dụng trong email'],
  ['Thư mục chứa tệp kết quả', '', 'Mã hoặc link thư mục Google Drive, nhiều thư mục thì cách nhau bằng dấu chấm phẩy'],
  ['Thời gian hợp đồng mặc định (tháng)', 12, 'Dùng khi tệp kết quả không ghi thời gian thực hiện'],
  ['Báo trước khi hết hạn (ngày)', 90, 'Hợp đồng còn từng này ngày thì đưa vào bản tin thứ Hai'],
  ['Số ngày giữ đăng nhập', 60, 'Quá số ngày này thì ứng dụng hỏi lại mã 6 số'],
  ['Gửi email', 'Có', 'Ghi Không để tạm ngừng mọi email']
];
var MAU_COT = [
  ['ten', 'Tên thiết bị, vật tư y tế; Tên thuốc; Tên hàng hóa; Danh mục hàng hóa'],
  ['hoatchat', 'Tên hoạt chất; Hoạt chất'],
  ['qc', 'Cấu hình, tính năng kỹ thuật cơ bản; Nồng độ, hàm lượng; Quy cách; Quy cách, hàm lượng'],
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
  ['tinh', 'Địa điểm; Tỉnh; Tỉnh, thành phố']
];
var MAU_NHOM = [
  ['Vật tư y tế', 'Găng tay y tế', 'găng tay; găng khám; găng phẫu thuật', 'hộp đựng găng'],
  ['Vật tư y tế', 'Khẩu trang y tế', 'khẩu trang', ''],
  ['Vật tư y tế', 'Kim luồn tĩnh mạch', 'kim luồn; kim cánh bướm', ''],
  ['Vật tư y tế', 'Dây truyền dịch', 'dây truyền dịch; bộ dây truyền; dây nối bơm tiêm', 'dây truyền máu'],
  ['Vật tư y tế', 'Bơm kim tiêm', 'bơm tiêm; bơm kim tiêm', 'bơm tiêm điện'],
  ['Vật tư y tế', 'Băng, gạc', 'gạc; băng cuộn; băng dính; bông y tế', ''],
  ['Vật tư y tế', 'Dung dịch sát khuẩn', 'sát khuẩn; khử khuẩn; cồn 70; cồn 90; povidon', ''],
  ['Vật tư y tế', 'Ống thông, dẫn lưu', 'ống thông; dẫn lưu; dây thở; nội khí quản', ''],
  ['Vật tư y tế', 'Vật tư xét nghiệm', 'ống nghiệm; lọ đựng nước tiểu; đầu côn; lam kính', ''],
  ['Vật tư y tế', 'Test nhanh', 'test nhanh; test thử; que thử', ''],
  ['Thuốc', 'Kháng sinh', 'amoxicilin; ceftriaxon; levofloxacin; cefuroxim; meropenem; cefotaxim; ciprofloxacin', ''],
  ['Thuốc', 'Giảm đau, hạ sốt', 'paracetamol; ibuprofen; diclofenac; meloxicam', ''],
  ['Thuốc', 'Tim mạch, huyết áp', 'amlodipin; losartan; bisoprolol; atorvastatin; telmisartan', ''],
  ['Thuốc', 'Đái tháo đường', 'metformin; gliclazid; insulin; empagliflozin', ''],
  ['Thuốc', 'Dạ dày, tiêu hóa', 'omeprazol; esomeprazol; bacillus; pantoprazol', ''],
  ['Thuốc', 'Dịch truyền', 'natri clorid; ringer lactat; glucose; acid amin', ''],
  ['Thuốc', 'Hô hấp', 'salbutamol; ambroxol; budesonid; montelukast', ''],
  ['Thuốc', 'Vitamin, khoáng chất', 'vitamin; calci carbonat; sắt sulfat; acid folic', '']
];
/* Tỉnh cũ và tỉnh, thành phố hiện nay (34 đơn vị) */
var TINH = 'An Giang|Bắc Ninh|Cà Mau|Cần Thơ|Cao Bằng|Đà Nẵng|Đắk Lắk|Điện Biên|Đồng Nai|Đồng Tháp|Gia Lai|Hà Nội|Hà Tĩnh|Hải Phòng|Hồ Chí Minh|Huế|Hưng Yên|Khánh Hòa|Lai Châu|Lâm Đồng|Lạng Sơn|Lào Cai|Nghệ An|Ninh Bình|Phú Thọ|Quảng Ngãi|Quảng Ninh|Quảng Trị|Sơn La|Tây Ninh|Thái Nguyên|Thanh Hóa|Tuyên Quang|Vĩnh Long'.split('|');
var TINH_CU = { 'Kiên Giang': 'An Giang', 'Bắc Giang': 'Bắc Ninh', 'Bạc Liêu': 'Cà Mau', 'Hậu Giang': 'Cần Thơ', 'Sóc Trăng': 'Cần Thơ', 'Quảng Nam': 'Đà Nẵng', 'Phú Yên': 'Đắk Lắk', 'Bình Phước': 'Đồng Nai', 'Tiền Giang': 'Đồng Tháp', 'Bình Định': 'Gia Lai', 'Hải Dương': 'Hải Phòng', 'Bà Rịa': 'Hồ Chí Minh', 'Vũng Tàu': 'Hồ Chí Minh', 'Bình Dương': 'Hồ Chí Minh', 'Thừa Thiên': 'Huế', 'Thái Bình': 'Hưng Yên', 'Ninh Thuận': 'Khánh Hòa', 'Bình Thuận': 'Lâm Đồng', 'Đắk Nông': 'Lâm Đồng', 'Yên Bái': 'Lào Cai', 'Hà Nam': 'Ninh Bình', 'Nam Định': 'Ninh Bình', 'Hòa Bình': 'Phú Thọ', 'Vĩnh Phúc': 'Phú Thọ', 'Kon Tum': 'Quảng Ngãi', 'Quảng Bình': 'Quảng Trị', 'Long An': 'Tây Ninh', 'Bắc Kạn': 'Thái Nguyên', 'Hà Giang': 'Tuyên Quang', 'Bến Tre': 'Vĩnh Long', 'Trà Vinh': 'Vĩnh Long' };

/* ═════════════ 1. CÀI ĐẶT, MENU ═════════════ */
function onOpen() {
  SpreadsheetApp.getUi().createMenu('Kết quả thầu')
    .addItem('Nạp tệp mới ngay', 'napTepMoi').addItem('Xếp lại nhóm hàng, tên hãng', 'chuanHoaLai').addItem('Đóng gói cho ứng dụng', 'dongGoi')
    .addSeparator().addItem('Gửi thử bản tin cho tôi', 'guiThuBanTin').addItem('Kiểm tra cài đặt', 'kiemTra').addItem('Cài đặt lần đầu', 'caiDat').addToUi();
}
function caiDat() {
  var ss = SpreadsheetApp.getActive(), P = PropertiesService.getScriptProperties();
  ss.setSpreadsheetTimeZone(Session.getScriptTimeZone());                // ngày trong Sheet và trong mã cùng một múi giờ
  Object.keys(TAB).forEach(function (k) { tab_(k); });
  if (dong_('ch').length === 0) ghiThem_('ch', MAU_CH);
  if (dong_('cot').length === 0) ghiThem_('cot', MAU_COT);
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
  var s = ['Số dòng kết quả: ' + n, 'Thư mục đọc được: ' + (tm.map(function (f) { return f.getName(); }).join(', ') || 'chưa có'), 'Người dùng đang bật: ' + nguoi_().length,
    'Hẹn giờ: ' + ScriptApp.getProjectTriggers().length, 'Khóa bí mật: ' + (P.getProperty('KHOA') ? 'đã có' : 'chưa có'), 'Email còn gửi được hôm nay: ' + MailApp.getRemainingDailyQuota(), 'Địa chỉ ứng dụng: ' + (ch['Địa chỉ ứng dụng'] || 'chưa điền')].join('\n');
  return s;
}

/* ═════════════ 2. NẠP TỆP MỚI ═════════════ */
function tuDong() { napTepMoi(); }
function napTepMoi() {
  var khoa = LockService.getScriptLock(); if (!khoa.tryLock(5000)) return { them: 0, ban: true };
  try {
    var da = {}, t0 = Date.now(), moi = [], ds = [], tong = { them: 0, trung: 0, tep: 0 };
    dong_('tep').forEach(function (r) { da[r[0]] = String(r[2]); });
    quet_(thuMuc_(), 0, function (f) {
      var ten = f.getName(), loai = f.getMimeType(), sua = String(f.getLastUpdated().getTime());
      if (!/^~\$/.test(ten) && da[f.getId()] !== sua && (/\.(xlsx|csv)$/i.test(ten) || loai === 'application/vnd.google-apps.spreadsheet')) ds.push({ f: f, ten: ten, loai: loai, sua: sua });
    });
    if (!ds.length) { bao_('Không có tệp mới'); return tong; }           // không có tệp mới thì nghỉ ngay
    var bo = boChuan_(), co = {}; dong_('kq').forEach(function (r) { co[r[C.ma]] = 1; });
    ds.sort(function (a, b) { return a.sua - b.sua; }).every(function (x) {
      if (Date.now() - t0 > 240000) return false;                        // gần hết 6 phút của Google thì dừng, lượt sau đọc tiếp
      var kq = { doc: 0, them: 0, trung: 0, ghi: '' };
      try {
        var bang = docTep_(x.f, x.loai, x.ten), dau = timDau_(bang, bo.cot);
        if (!dau) kq.ghi = 'Không thấy dòng tiêu đề, xem tab Tên cột';
        else {
          var dg = bienDoi_(bang, dau, bo, x.ten); kq.doc = dg.length;
          dg.forEach(function (r) { if (co[r[C.ma]]) kq.trung++; else { co[r[C.ma]] = 1; moi.push(r); kq.them++; } });
        }
      } catch (e) { kq.ghi = 'Lỗi: ' + e.message; }
      ghiTep_(x.f.getId(), [x.f.getId(), x.ten, x.sua, new Date(), kq.doc, kq.them, kq.trung, kq.ghi]);
      tong.tep++; tong.them += kq.them; tong.trung += kq.trung; return true;
    });
    if (bo.hangMoi.length) ghiThem_('hang', bo.hangMoi); if (bo.csMoi.length) ghiThem_('cs', bo.csMoi);
    if (moi.length) { ghiThem_('kq', moi); dongGoi(); }
    if (tong.tep) nhatKy_('Nạp tệp', tong.tep + ' tệp, thêm ' + tong.them + ' dòng, bỏ ' + tong.trung + ' dòng trùng');
    bao_('Đã đọc ' + tong.tep + ' tệp, thêm ' + tong.them + ' dòng, bỏ ' + tong.trung + ' dòng trùng');
    if (moi.length) baoMoi_(moi);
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
  return tot && tot.v.ten != null && tot.v.cs != null ? tot : null;
}
function bienDoi_(bang, dau, bo, tep) {
  var v = dau.v, lap = {}, ra = [], nay = new Date(), thuoc = v.hoatchat != null;
  for (var i = dau.dong + 1; i < bang.length; i++) {
    var d = bang[i], g = function (k) { return v[k] == null || d[v[k]] == null ? '' : d[v[k]]; }, ten = sach_(g('ten')) || sach_(g('hoatchat')), cs0 = sach_(g('cs')); if (!ten || !cs0) continue;
    var qc = sach_(g('qc')), hc = sach_(g('hoatchat')), hg0 = sach_(g('hg')) || sach_(g('nhan')), sl = so_(g('sl')), ngay = ngay_(g('ngay')), tinh = tinh_(g('tinh')) || tinh_(cs0);
    var hg = bo.hang(hg0, sach_(g('xx'))), cs = bo.coSo(cs0, tinh), lv = thuoc ? 'Thuốc' : 'Vật tư y tế', nh = bo.nhom(lv, ten + ' ' + hc);
    var goc = [sach_(g('tb')), gon_(cs.ten), gon_(sach_(g('nt'))), gon_(ten), gon_(qc), gon_(hg), sl].join('|'); lap[goc] = (lap[goc] || 0) + 1;
    var r = []; r[C.ma] = bam_(goc + '#' + lap[goc]); r[C.nap] = nay; r[C.lv] = lv; r[C.nh] = nh; r[C.ten] = ten; r[C.qc] = qc; r[C.dv] = sach_(g('dv')); r[C.sl] = sl; r[C.gia] = so_(g('gia')) || ''; r[C.hg] = hg; r[C.hgg] = hg0; r[C.xx] = sach_(g('xx')); r[C.sdk] = sach_(g('sdk'));
    r[C.nt] = sach_(g('nt')); r[C.mnt] = sach_(g('mnt')); r[C.cs] = cs.ten; r[C.tinh] = cs.tinh || tinh; r[C.tb] = sach_(g('tb')); r[C.ht] = sach_(g('ht')); r[C.ngay] = ngay || ''; r[C.qd] = sach_(g('qd')); r[C.thang] = parseInt(g('thang'), 10) || ''; r[C.tg] = so_(g('tg')) || ''; r[C.tep] = tep;
    ra.push(r);
  }
  return ra;
}
/* Bộ quy tắc đọc từ các tab Nhóm hàng, Hãng, Cơ sở y tế, Tên cột */
function boChuan_() {
  var cot = {}, H = {}, K = {}, nhom = [], hangMoi = [], csMoi = [], tach = function (s) { return String(s || '').split(';').map(gon_).filter(String); };
  dong_('cot').forEach(function (r) { tach(r[1]).forEach(function (x) { cot[x] = r[0]; }); });
  dong_('nhom').forEach(function (r) { nhom.push({ lv: r[0], ten: r[1], co: tach(r[2]), tru: tach(r[3]) }); });
  dong_('hang').forEach(function (r) { [gon_(r[0])].concat(tach(r[1])).forEach(function (x) { if (x) H[x] = r[0]; }); });
  dong_('cs').forEach(function (r) { [gon_(r[0])].concat(tach(r[1])).forEach(function (x) { if (x) K[x] = { ten: r[0], tinh: r[2] }; }); });
  return {
    cot: cot, hangMoi: hangMoi, csMoi: csMoi,
    nhom: function (lv, s) { var t = ' ' + gon_(s) + ' '; for (var i = 0; i < nhom.length; i++) { var n = nhom[i]; if (n.lv === lv && n.co.some(function (x) { return t.indexOf(' ' + x) >= 0; }) && !n.tru.some(function (x) { return t.indexOf(x) >= 0; })) return n.ten; } return 'Chưa xếp nhóm'; },
    hang: function (s, nuoc) { if (!s) return 'Chưa ghi hãng'; var k = gon_(s); if (H[k]) return H[k]; H[k] = s; hangMoi.push([s, '', '', nuoc || '', 'Mới gặp, cần xem']); return s; },
    coSo: function (s, tinh) { var k = gon_(s); if (K[k]) return K[k]; K[k] = { ten: s, tinh: tinh }; csMoi.push([s, '', tinh, loaiCS_(s), 'Mới gặp, cần xem']); return K[k]; }
  };
}
/* Sửa bảng Hãng, Nhóm hàng, Cơ sở y tế xong thì chạy hàm này để áp lại cho dữ liệu cũ */
function chuanHoaLai() {
  var bo = boChuan_(), ds = dong_('kq'); if (!ds.length) return 0;
  ds.forEach(function (r) { r[C.hg] = bo.hang(r[C.hgg] || r[C.hg], r[C.xx]); var k = bo.coSo(r[C.cs], r[C.tinh]); r[C.cs] = k.ten; if (k.tinh) r[C.tinh] = k.tinh; r[C.nh] = bo.nhom(r[C.lv], r[C.ten]); });
  tab_('kq').getRange(2, 1, ds.length, DAU.kq.length).setValues(ds.map(function (r) { return r.map(anToan_); }));
  dongGoi(); nhatKy_('Xếp lại', ds.length + ' dòng'); return ds.length;
}

/* ═════════════ 3. ĐÓNG GÓI CHO ỨNG DỤNG ═════════════ */
function dongGoi() {
  var ds = dong_('kq'), ch = cauHinh_(), th0 = +ch['Thời gian hợp đồng mặc định (tháng)'] || 12, tu = {}, vt = {};
  var so = function (bang, khoa, o) { var T = vt[bang] || (vt[bang] = {}), L = tu[bang] || (tu[bang] = []); if (T[khoa] == null) { T[khoa] = L.length; L.push(o === undefined ? khoa : o); } return T[khoa]; };
  var nuoc = {}, loai = {}; dong_('hang').forEach(function (r) { nuoc[r[0]] = r[3]; }); dong_('cs').forEach(function (r) { loai[r[0]] = r[3]; });
  dong_('nhom').forEach(function (r) { so('nh', r[0] + '|' + r[1], [r[0] === 'Thuốc' ? 0 : 1, r[1]]); }); TINH.forEach(function (t) { so('ti', t); });
  var d = { nh: [], sp: [], qc: [], dv: [], sl: [], gi: [], hg: [], xx: [], sd: [], nt: [], cs: [], tb: [], ht: [], ng: [], th: [], tg: [], na: [] };
  ds.forEach(function (r) {
    var ng = ngay_(r[C.ngay]); if (!ng) return;
    d.nh.push(so('nh', r[C.lv] + '|' + r[C.nh], [r[C.lv] === 'Thuốc' ? 0 : 1, r[C.nh]])); d.sp.push(so('sp', r[C.ten])); d.qc.push(so('qc', r[C.qc])); d.dv.push(so('dv', r[C.dv])); d.sl.push(+r[C.sl] || 0); d.gi.push(+r[C.gia] || 0);
    d.hg.push(so('hg', r[C.hg], [r[C.hg], nuoc[r[C.hg]] || ''])); d.xx.push(so('xx', r[C.xx])); d.sd.push(so('sd', r[C.sdk])); d.nt.push(so('nt', r[C.nt])); d.cs.push(so('cs', r[C.cs], [r[C.cs], r[C.tinh] ? so('ti', r[C.tinh]) : -1, loai[r[C.cs]] || loaiCS_(r[C.cs])]));
    d.tb.push(so('tb', r[C.tb])); d.ht.push(so('ht', r[C.ht])); d.ng.push(soNgay_(ng)); d.th.push(+r[C.thang] || th0); d.tg.push(+r[C.tg] || 0); d.na.push(soNgay_(ngay_(r[C.nap]) || ng));
  });
  var v = String(Date.now()), goi = JSON.stringify({ v: v, luc: new Date().toISOString(), bao: +ch['Báo trước khi hết hạn (ngày)'] || 90, tu: tu, d: d });
  var b64 = Utilities.base64Encode(Utilities.gzip(Utilities.newBlob(goi, 'application/json', 'goi.json')).getBytes()), P = PropertiesService.getScriptProperties(), id = P.getProperty('GOI_ID'), f = null;
  if (id) try { f = DriveApp.getFileById(id); if (f.isTrashed()) f = null; } catch (e) { f = null; }
  if (f) f.setContent(b64); else { f = DriveApp.createFile('goi-du-lieu-ung-dung.txt', b64, 'text/plain'); P.setProperty('GOI_ID', f.getId()); }
  P.setProperty('GOI_V', v); catDem_(b64, v); return d.nh.length;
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
    var g = p.v && p.v === PropertiesService.getScriptProperties().getProperty('GOI_V') ? { v: p.v } : layGoi_(), vai = { toi: [], doi: [] };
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
function baoMoi_(moi) {
  if (gon_(cauHinh_()['Gửi email']) === 'khong') return 0; var td = dong_('td'), toi = hangCua_('Của tôi'), n = 0;
  nguoi_().forEach(function (u) {
    if (gon_(u.nhan) !== 'khi co ket qua moi' || MailApp.getRemainingDailyQuota() < 2) return;
    var ds = moi.filter(loc_(u)), ts = {}; td.forEach(function (r) { if (gon_(r[0]) === u.email) ts[r[1] + '|' + r[2]] = 1; }); if (!ds.length) return;
    var quan = ds.filter(function (r) { return ts['Cơ sở y tế|' + r[C.cs]] || ts['Hãng|' + r[C.hg]] || ts['Nhà thầu|' + r[C.nt]]; }), cua = ds.filter(function (r) { return toi[r[C.hg]]; });
    var than = '<p>Vừa có ' + goi_(ds) + ' gói thầu công bố kết quả, gồm ' + ds.length + ' mặt hàng.</p>' + (quan.length ? muc_('Nơi đang theo dõi', bang_(quan, 12)) : '') + (cua.length ? muc_('Hãng của mình trúng', bang_(cua, 8)) : '') + muc_('Theo nhóm hàng', dem_(ds, C.nh, 8));
    MailApp.sendEmail({ to: u.email, name: cauHinh_()['Tên ứng dụng'], subject: 'Kết quả thầu mới, ' + goi_(ds) + ' gói' + (quan.length ? ', ' + goi_(quan) + ' gói ở nơi đang theo dõi' : ''), htmlBody: thu_('Kết quả trúng thầu mới', than, '#/moi') }); n++;
  });
  if (n) nhatKy_('Gửi email', 'Kết quả mới, ' + n + ' người nhận'); return n;
}
function banTinTuan() { return banTin_(function (u) { return gon_(u.nhan) !== 'khong'; }); }
function guiThuBanTin() { var toi = gon_(Session.getEffectiveUser().getEmail()); return banTin_(function (u) { return u.email === toi; }); }
function banTin_(ai) {
  if (gon_(cauHinh_()['Gửi email']) === 'khong') return 0; var ds = dong_('kq'), nay = Date.now(), bao = +cauHinh_()['Báo trước khi hết hạn (ngày)'] || 90, th0 = +cauHinh_()['Thời gian hợp đồng mặc định (tháng)'] || 12, toi = hangCua_('Của tôi'), n = 0;
  nguoi_().filter(ai).forEach(function (u) {
    if (MailApp.getRemainingDailyQuota() < 2) return;
    var cua = ds.filter(loc_(u)), tuan = cua.filter(function (r) { var d = ngay_(r[C.nap]); return d && nay - d.getTime() < 7 * 864e5; }), het = [], thay = {};
    cua.forEach(function (r) { var d = ngay_(r[C.ngay]); if (!d) return; var h = new Date(d.getTime()); h.setMonth(h.getMonth() + (+r[C.thang] || th0)); var con = Math.ceil((h.getTime() - nay) / 864e5), k = r[C.tb] + r[C.nh]; if (con > 0 && con <= bao && !thay[k]) { thay[k] = 1; het.push([con, r]); } });
    het.sort(function (a, b) { return a[0] - b[0]; });
    var than = '<p>Tuần qua có ' + goi_(tuan) + ' gói thầu công bố kết quả, ' + tuan.length + ' mặt hàng, trong đó hãng của mình trúng ' + tuan.filter(function (r) { return toi[r[C.hg]]; }).length + ' mặt hàng.</p>' + (tuan.length ? muc_('Nhóm hàng có kết quả', dem_(tuan, C.nh, 8)) + muc_('Nhà thầu trúng nhiều nhất', dem_(tuan, C.nt, 5)) : '')
      + (het.length ? muc_('Hợp đồng sắp hết hạn trong ' + bao + ' ngày', '<table style="border-collapse:collapse;width:100%">' + het.slice(0, 12).map(function (x) { return o_([x[1][C.cs], x[1][C.nh], x[1][C.hg], 'còn ' + x[0] + ' ngày']); }).join('') + '</table>') : '');
    MailApp.sendEmail({ to: u.email, name: cauHinh_()['Tên ứng dụng'], subject: 'Bản tin thầu tuần này, ' + goi_(tuan) + ' gói mới, ' + het.length + ' hợp đồng sắp hết hạn', htmlBody: thu_('Bản tin thầu trong tuần', than, '#/') }); n++;
  });
  if (n) nhatKy_('Gửi email', 'Bản tin tuần, ' + n + ' người nhận'); return n;
}
function loc_(u) { var t = u.tinh.split(';').map(gon_).filter(String); return function (r) { return !t.length || t.indexOf(gon_(r[C.tinh])) >= 0; }; }
function hangCua_(vai) { var o = {}; dong_('hang').forEach(function (r) { if (r[2] === vai) o[r[0]] = 1; }); return o; }
function goi_(ds) { var o = {}; ds.forEach(function (r) { o[r[C.tb]] = 1; }); return Object.keys(o).length; }
function o_(a) { return '<tr>' + a.map(function (x, i) { return '<td style="padding:8px 10px 8px 0;border-bottom:1px solid #E3E8E7;vertical-align:top' + (i === a.length - 1 ? ';text-align:right;white-space:nowrap' : '') + '">' + thoat_(x) + '</td>'; }).join('') + '</tr>'; }
function bang_(ds, n) { return '<table style="border-collapse:collapse;width:100%">' + ds.slice(0, n).map(function (r) { return o_([r[C.cs], r[C.ten], r[C.hg], soVN_(r[C.sl]) + ' ' + String(r[C.dv]).toLowerCase()]); }).join('') + '</table>' + (ds.length > n ? '<p style="color:#5B6B70">Còn ' + (ds.length - n) + ' dòng nữa trong ứng dụng.</p>' : ''); }
function dem_(ds, cot, n) { var o = {}; ds.forEach(function (r) { o[r[cot]] = (o[r[cot]] || 0) + 1; }); return '<table style="border-collapse:collapse;width:100%">' + Object.keys(o).sort(function (a, b) { return o[b] - o[a]; }).slice(0, n).map(function (k) { return o_([k, o[k] + ' mặt hàng']); }).join('') + '</table>'; }
function muc_(ten, x) { return '<h3 style="font-size:16px;margin:24px 0 6px;color:#0F5E63">' + ten + '</h3>' + x; }
function thu_(ten, than, neo) {
  var ch = cauHinh_(), dc = String(ch['Địa chỉ ứng dụng'] || '').replace(/#.*$/, '');
  return '<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#16313B;max-width:640px"><h2 style="font-size:21px;margin:0 0 12px">' + ten + '</h2>' + than + (dc && neo ? '<p style="margin:26px 0"><a href="' + dc + neo + '" style="background:#0F5E63;color:#fff;text-decoration:none;padding:12px 22px;border-radius:8px;font-weight:700">Mở ứng dụng</a></p>' : '') + '<p style="color:#5B6B70;font-size:13px">Đổi lịch nhận email trong ứng dụng, mục Cài đặt.</p></div>';
}

/* ═════════════ 6. VIỆC NHỎ DÙNG CHUNG ═════════════ */
function tab_(k) {
  var ss = SpreadsheetApp.getActive(), sh = ss.getSheetByName(TAB[k]); if (sh) return sh;
  sh = ss.insertSheet(TAB[k]); sh.getRange(1, 1, 1, DAU[k].length).setValues([DAU[k]]).setFontWeight('bold').setBackground('#DCEBEA'); sh.setFrozenRows(1); return sh;
}
function dong_(k) { var sh = tab_(k), n = sh.getLastRow(); return n < 2 ? [] : sh.getRange(2, 1, n - 1, DAU[k].length).getValues().filter(function (r) { return r[0] !== '' && r[0] != null; }); }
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
