/* Chạy máy chủ thật (Ma.gs) trên dữ liệu mẫu, vừa kiểm thử vừa sinh: tam/bang.json (file Sheet mẫu), ung-dung-thau/app/du-lieu-mau.js (dữ liệu bản dùng thử), tam/thu.json (email mẫu) */
const fs = require('fs'), path = require('path'), { tao } = require('./gia-lap.cjs'), T = __dirname + '/tam', D = JSON.parse(fs.readFileSync(T + '/tho.json'));
let dat = 0, loi = 0; const ok = (c, m) => { c ? dat++ : loi++; console.log((c ? '  đạt  ' : '  LỖI  ') + m); };
const XL = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', g = tao({ nay: '2026-12-01T01:00:00+07:00' }), c = g.ctx;
c.caiDat(); ok(Object.keys(g.tabs).length === 11 && g.hen.length === 2, 'caiDat tạo 11 tab, 2 hẹn giờ'); c.caiDat(); ok(g.hen.length === 2 && c.dong_('ng').length === 1, 'chạy caiDat lần 2 không nhân đôi');
const VAI = { 'Hừng Đông': 'Của tôi', 'Sunmeda': 'Đối thủ', 'Sao Biển': 'Đối thủ', 'Zentora': 'Đối thủ', 'Đồi Chè': 'Đối thủ' };
c.ghiThem_('hang', D.hang.map(h => [h[0], h[1], VAI[h[0]] || '', h[2], ''])); c.ghiThem_('cs', D.cs.map(x => [x[0], '', x[1], c.loaiCS_(x[0]), '']));
c.datCauHinh_('Địa chỉ ứng dụng', 'https://ten-cua-ban.github.io/ket-qua-thau/');
const tm = Object.values(g.tmD)[0];
D.cu.forEach(t => tm.tep.push(g.tep(t.ten, fs.readFileSync(`${T}/cu/${t.ten}`), XL)));
let r = c.napTepMoi(); const n0 = D.cu.reduce((s, t) => s + t.dong.length, 0);
ok(r.them === n0 && r.trung === 0 && r.tep === 6, `nạp 6 tệp cũ: ${r.them}/${n0} dòng`); ok(c.napTepMoi().tep === 0, 'chạy lại không có tệp mới');
const kq = c.dong_('kq'); ok(kq.every(x => x[3] !== 'Chưa xếp nhóm'), 'mọi dòng đã có nhóm hàng'); ok(new Set(kq.map(x => x[9])).size === 17, 'gộp về 17 hãng từ ' + new Set(kq.map(x => x[10])).size + ' cách viết'); ok(kq.every(x => x[16]), 'mọi dòng có tỉnh');
{ const m = {}; D.nhom.forEach(([l, n]) => m[n] = 0); kq.forEach(x => m[x[3]]++); ok(Object.values(m).every(Boolean), 'đủ ' + Object.keys(m).length + ' nhóm: ' + JSON.stringify(m)); }
/* tên hàng gốc phải rơi đúng nhóm đã định khi sinh dữ liệu */
const chup = k => ({ dau: c.DAU[k], dong: c.dong_(k).map(d => d.map(v => v && v.getTime ? { d: c.ngayVN_(v) } : v)) }); const bang = {}; for (const k of ['kq', 'nhom', 'hang', 'cs', 'cot', 'ch']) bang[c.TAB[k]] = chup(k); fs.writeFileSync(T + '/bang.json', JSON.stringify(bang));
/* người dùng + theo dõi, rồi tệp mới lần lượt đổ về */
c.ghiThem_('ng', [['lan@example.com', 'Lan', 'Xem', 'Có', 'Khi có kết quả mới', '', ''], ['minh@example.com', 'Minh', 'Xem', 'Có', 'Hằng tuần', 'Hà Nội; Nghệ An', ''], ['cu@example.com', 'Đã nghỉ', 'Xem', 'Không', 'Khi có kết quả mới', '', '']]);
const dem = {}; D.moi.forEach(t => t.dong.forEach(x => { const s = x[t.cot.indexOf('Tên CĐT')]; dem[s] = (dem[s] || 0) + 1; })); const top = Object.keys(dem).sort((a, b) => dem[b] - dem[a]);
c.ghiThem_('td', [['lan@example.com', 'Cơ sở y tế', top[0], new Date()], ['lan@example.com', 'Cơ sở y tế', top[2], new Date()], ['lan@example.com', 'Hãng', 'Sunmeda', new Date()]]);
let them = 0, trung = 0, thu0 = g.thu.length; D.moi.forEach((t, i) => { g.chinh(`2026-12-${['09', '09', '18', '18', '27', '27'][i]}T0${6 + i % 2}:00:00+07:00`); tm.tep.push(g.tep(t.ten, fs.readFileSync(`${T}/moi/${t.ten}`), XL)); const q = c.napTepMoi(); them += q.them; trung += q.trung; });
ok(trung > 0 && them + trung === D.moi.reduce((s, t) => s + t.dong.length, 0), `6 tệp mới: thêm ${them}, bỏ trùng ${trung}`);
{ const d = v => v && v.getTime ? { d: c.ngayVN_(v) } : v; fs.writeFileSync(T + '/sau-nap.json', JSON.stringify({ moi: c.dong_('kq').slice(-9).map(r => r.map(d)), tep: c.dong_('tep').map(r => r.map(d)) })); }   // cho ảnh minh họa của bài hướng dẫn
const thu = g.thu.slice(thu0); ok(thu.length && thu.every(m => ['lan@example.com', 'chu.app@example.com'].includes(m.to)), 'chỉ gửi người chọn nhận ngay: ' + thu.length + ' email'); ok(thu.some(m => /nơi đang theo dõi/.test(m.subject)), 'tiêu đề nêu nơi theo dõi: ' + thu[thu.length - 1].subject);
g.chinh('2026-12-28T07:00:00+07:00'); const b0 = g.thu.length; c.banTinTuan(); const tuan = g.thu.slice(b0); ok(tuan.length === 3, 'bản tin tuần 3 người: ' + tuan[1].subject);
/* đăng nhập */
ok(g.goi({ viec: 'mo' }).ma === 'DANGNHAP', 'chưa đăng nhập thì không trả dữ liệu'); ok(!g.goi({ viec: 'guiMa', email: 'la@example.com' }).ok, 'email lạ bị từ chối'); ok(!g.goi({ viec: 'guiMa', email: 'cu@example.com' }).ok, 'người đã tắt bị từ chối');
g.goi({ viec: 'guiMa', email: 'Lan@example.com ' }); const ma = g.thu[g.thu.length - 1].subject.slice(0, 6); ok(!g.goi({ viec: 'nhapMa', email: 'lan@example.com', ma: ma === '111111' ? '222222' : '111111' }).ok, 'mã sai bị từ chối'); const p = g.goi({ viec: 'nhapMa', email: 'lan@example.com', ma }); ok(p.ok && p.tk, 'mã đúng thì vào');
ok(!g.goi({ viec: 'nhapMa', email: 'lan@example.com', ma }).ok, 'mã chỉ dùng một lần'); ok(g.goi({ viec: 'mo', tk: p.tk.slice(0, -2) + 'xx' }).ma === 'DANGNHAP', 'phiên bị sửa thì từ chối');
const m = g.goi({ viec: 'mo', tk: p.tk }); ok(m.ok && m.td.length === 3 && m.vai.toi[0] === 'Hừng Đông', 'mở: vai trò hãng, danh sách theo dõi'); ok(!g.goi({ viec: 'mo', tk: p.tk, v: m.v }).b64, 'dữ liệu chưa đổi thì không tải lại');
const goi = g.giai(m.b64), n = goi.d.nh.length; ok(n === n0 + them && Object.values(goi.d).every(a => a.length === n), 'gói dữ liệu ' + n + ' dòng, ' + Math.round(m.b64.length / 1024) + ' KB nén'); g.dem.clear(); ok(g.goi({ viec: 'mo', tk: p.tk }).b64 === m.b64, 'hết bộ nhớ đệm vẫn đọc được từ Drive');
g.goi({ viec: 'theoDoi', tk: p.tk, loai: 'Hãng', ten: 'Zentora' }); g.goi({ viec: 'theoDoi', tk: p.tk, loai: 'Hãng', ten: 'Zentora' }); ok(g.goi({ viec: 'mo', tk: p.tk }).td.length === 4, 'theo dõi 2 lần chỉ ghi 1 dòng'); g.goi({ viec: 'theoDoi', tk: p.tk, loai: 'Hãng', ten: 'Zentora', bo: 1 }); ok(g.goi({ viec: 'mo', tk: p.tk }).td.length === 3, 'bỏ theo dõi');
g.goi({ viec: 'ghiDoiThu', tk: p.tk, ma: 'x1', hang: 'Sunmeda', cd: 'Sản phẩm', nd: '=1+1', nguon: '' }); ok(g.goi({ viec: 'mo', tk: p.tk }).dt[0].nd === '=1+1', 'ghi chú đối thủ, chữ bắt đầu bằng = không thành công thức'); g.goi({ viec: 'nhanEmail', tk: p.tk, nhan: 'Không', tinh: '' }); ok(c.nguoi_()[1].nhan === 'Không', 'đổi lịch nhận email');
c.tab_('ng').getRange(3, 4).setValue('Không'); ok(g.goi({ viec: 'mo', tk: p.tk }).ma === 'DANGNHAP', 'tắt người dùng thì phiên mất ngay');
/* đổi bảng Hãng rồi xếp lại; đơn giá, số kiểu Việt Nam, ngày */
ok(c.so_('8.800.000') === 8800000 && c.so_('1.234,5') === 1234.5 && c.so_('12,5') === 12.5 && c.so_('1,234,000') === 1234000 && c.so_(7) === 7, 'đọc số kiểu Việt Nam'); ok(c.tinh_('Tỉnh Thừa Thiên Huế') === 'Huế' && c.tinh_('Tỉnh Hà Nam') === 'Ninh Bình' && c.tinh_('Phòng cho thuê') === '', 'đổi tỉnh cũ sang tỉnh mới');
const hs = c.dong_('hang'); c.tab_('hang').getRange(hs.findIndex(h => h[0] === 'Sao Biển') + 2, 1).setValue('Sao Biển Med'); c.chuanHoaLai(); ok(c.dong_('kq').some(x => x[9] === 'Sao Biển Med') && !c.dong_('kq').some(x => x[9] === 'Sao Biển'), 'đổi tên hãng rồi xếp lại toàn bộ');
/* dữ liệu cho bản dùng thử */
fs.writeFileSync(T + '/thu.json', JSON.stringify([thu.filter(m => m.to === 'lan@example.com').sort((a, b) => b.htmlBody.length - a.htmlBody.length)[0], tuan[1], g.thu.find(x => /mã đăng nhập/.test(x.subject))]));
if (!loi) { const js = '/* Dữ liệu mẫu cho bản dùng thử. Mọi tên bệnh viện, công ty, hãng đều do máy đặt, không phải số liệu thật. */\nwindow.DU_LIEU_MAU=' + JSON.stringify({ moc: D.moc, vai: { toi: ['Hừng Đông'], doi: ['Sunmeda', 'Sao Biển', 'Zentora', 'Đồi Chè'] }, goi: { ...goi, v: 'mau', luc: '2026-12-27T00:00:00Z' } }) + ';\n'; fs.writeFileSync(path.join(__dirname, '../../ung-dung-thau/app/du-lieu-mau.js'), js); console.log('du-lieu-mau.js', Math.round(js.length / 1024), 'KB,', Math.round(require('zlib').gzipSync(js).length / 1024), 'KB nén'); }
console.log(`${dat} đạt, ${loi} lỗi`); process.exit(loi ? 1 : 0);
