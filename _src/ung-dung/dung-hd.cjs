// Dựng trang hướng dẫn ung-dung-thau/index.html + hd.js + hd.css từ _src/ung-dung/hd và bộ trình phát dùng chung _src/tien-ich/ext:
//   node _src/ung-dung/dung-hd.cjs      (chạy sau chay-mau.cjs, chup.cjs)
const fs = require('fs'), path = require('path'), crypto = require('crypto'), G = path.resolve(__dirname, '../..'), H = f => fs.readFileSync(path.join(__dirname, 'hd', f), 'utf8'), X = f => fs.readFileSync(path.join(__dirname, '../tien-ich/ext', f), 'utf8'), RA = G + '/ung-dung-thau';
const bang = JSON.parse(fs.readFileSync(__dirname + '/tam/bang.json')), sau = JSON.parse(fs.readFileSync(__dirname + '/tam/sau-nap.json')), thu = JSON.parse(fs.readFileSync(__dirname + '/tam/thu.json'));
/* dữ liệu mẫu hiện trong màn Google Sheet: 60 dòng đầu rồi 6 dòng cuối của tab Kết quả, 16 dòng của tab khác */
const SHEET = {}; for (const k in bang) SHEET[k] = { dong: k === 'Kết quả' ? [...bang[k].dong.slice(0, 60), ...bang[k].dong.slice(-6)] : bang[k].dong.slice(0, 16) }; SHEET.moi = sau.moi;
/* tab Gói thầu lấy các gói đang mời thầu, là chỗ người đọc sẽ sửa */
const sn = o => +o.d.split('/').reverse().join(''); SHEET['Gói thầu'] = { dong: bang['Gói thầu'].dong.filter(r => r[8] && r[8].d && sn(r[8]) >= 20261228).slice(0, 14) };
const TEPNAP = sau.tep.slice(-6).map(r => [r[1], '28/12/2026 09:05', r[4], r[5], r[6], r[7]]), EMAIL = thu.map(m => m.subject.replace(/^(\d{6})/, '$1')), MA6 = EMAIL[2].slice(0, 6);
const w = {}; new Function('window', fs.readFileSync(RA + '/app/bieu-tuong.js', 'utf8'))(w);
const them = { 'dien-thoai': '<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>', 'chia-se': '<path d="M12 2v13"/><path d="m16 6-4-4-4 4"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/>', nguoi: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>', kho: '<path d="M15 6a9 9 0 0 0-9 9V3"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/>', tailen: '<path d="M12 3v12"/><path d="m17 8-5-5-5 5"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>', maychu: '<rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6 6h.01M6 18h.01M10 6h4M10 18h4"/>', but: '<path d="M21.200 6.800a2.800 2.800 0 0 0-4-4L3.800 16.200a2 2 0 0 0-.5.8l-1.300 4.400a.5.5 0 0 0 .6.6l4.400-1.300a2 2 0 0 0 .8-.5z"/><path d="m15 5 4 4"/>', sao: '<path d="M12 3v18M3 12h18M5.600 5.600l12.800 12.800M18.400 5.600L5.600 18.400"/>', mic: '<path d="M12 19v3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><rect x="9" y="2" width="6" height="13" rx="3"/>' };
const js = [X('hd-ve.js'), `Object.assign(ICONS,${JSON.stringify({ ...w.BT, ...them })});`, `const SHEET=${JSON.stringify(SHEET)},TEPNAP=${JSON.stringify(TEPNAP)},EMAIL=${JSON.stringify(EMAIL)},MA6=${JSON.stringify(MA6)},SODONG=${bang['Kết quả'].dong.length},SOGOI=${bang['Gói thầu'].dong.length},ANHAPP='app/icon/192.png',MA_GS=${JSON.stringify(fs.readFileSync(__dirname + '/khung/may-chu/Ma.gs', 'utf8'))};`,
  H('vung.js'), H('prompt.js'), H('loi.js'), X('hd-man.js').replace("'icon128.png'", "'app/icon/192.png'"), H('man.js'), H('trinh-chieu.js')].join('\n');
new Function(js); // kiểm cú pháp
const font = fs.readFileSync(RA + '/app/ung-dung.css', 'utf8').match(/@font-face\{[^}]+\}/g).join('').replace(/url\((['"]?)font\//g, 'url($1app/font/').replace(/font-family:[^;]+/g, 'font-family:BVP'), css = font + X('hd.css') + H('them.css');
const v = s => crypto.createHash('md5').update(s).digest('hex').slice(0, 8); fs.writeFileSync(RA + '/hd.js', js); fs.writeFileSync(RA + '/hd.css', css);
const dung = [...new Set([...js.matchAll(/'(p_[a-z]+|em\d|[a-z]{2,3}\d?)'/g)].map(m => m[1]))]; for (const f of fs.readdirSync(RA + '/anh')) if (!js.includes(`"${f.slice(0, -5)}"`)) console.log('ảnh chưa dùng', f);
fs.writeFileSync(RA + '/index.html', `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Xây ứng dụng phân tích kết quả thầu | AFB</title>
<meta name="description" content="Hướng dẫn từng bước xây ứng dụng phân tích kết quả trúng thầu tại bệnh viện công, ví dụ với thuốc generic và biệt dược gốc, bằng Claude Code, Google Sheet, Apps Script và GitHub Pages, cài được trên điện thoại và máy tính.">
<meta property="og:title" content="Xây ứng dụng phân tích kết quả thầu"><meta property="og:description" content="Từ tệp kết quả trúng thầu đến ứng dụng cài trên điện thoại và máy tính, không cần biết lập trình."><meta property="og:image" content="https://application4bussiness.github.io/How-to-build-app/ung-dung-thau/anh/tq.webp">
<link rel="icon" href="app/icon/192.png"><link rel="stylesheet" href="hd.css?v=${v(css)}"></head><body>
<main id="sl" aria-live="polite"></main><div id="pr"></div><footer id="ft"></footer><noscript>Trang này cần bật JavaScript.</noscript>
<script src="hd.js?v=${v(js)}"></script></body></html>
`);
console.log('hd.js', Math.round(js.length / 1024) + ' KB, hd.css', Math.round(css.length / 1024) + ' KB');
