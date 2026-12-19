/* AFB · dựng bản HTML tự chứa của hướng dẫn cài đặt (gửi kèm email cho khách, 19/12/2026)
   node _src/offline/build.cjs   ⇒ tender/afb-huong-dan-theo-doi-thau.html
   - Gộp CSS, font, ảnh, prompt, trình phát hoạt ảnh vào 1 tệp; mở được khi không có mạng (Chrome / Edge).
   - Mở sẵn toàn bộ (không có ô điền email), link về trang AFB đổi thành địa chỉ đầy đủ.
   - Trình phát: mỗi khung là iframe srcdoc dựng lúc chạy từ 1 bản engine + CSS duy nhất trong tệp.
   Sửa tender/ (index.html, tender.js, prompts.js, player/…) ⇒ chạy lại lệnh này rồi đẩy cả tệp mới. */
'use strict';
const fs = require('fs'), path = require('path');
const R = path.resolve(__dirname, '../..');
const SITE = 'https://application4bussiness.github.io/How-to-build-app/';
const OUT = 'tender/afb-huong-dan-theo-doi-thau.html';
const OFF_CSS = '\n.offb{background:#FFF8E8;border-bottom:1px solid #F0E2C0;color:#5B4A1F;font-size:14px;line-height:1.5}.offb .wrap{padding-top:10px;padding-bottom:10px}.offb a{color:#1F5BD8}';

const rd = p => fs.readFileSync(path.join(R, p), 'utf8');
const MIME = { webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', svg: 'image/svg+xml', woff2: 'font/woff2' };
const uri = p => 'data:' + MIME[p.split('.').pop()] + ';base64,' + fs.readFileSync(path.join(R, p)).toString('base64');
/* thay đúng 1 lần, không thấy thì dừng (mã gốc đổi ⇒ phải sửa công cụ này) */
function sub(s, from, to, what) {
  const n = s.split(from).length - 1;
  if (n < 1) throw new Error('Không thấy đoạn cần thay: ' + what);
  return s.split(from).join(to);
}
/* chuỗi JS an toàn khi nằm trong <script> */
const js = s => JSON.stringify(s).replace(/<\/(script)/gi, '<\\/$1').replace(/<!--/g, '<\\!--');

/* font: data URI */
const fonts = rd('assets/css/fonts.css').replace(/url\(\.\.\/fonts\/([^)]+)\)/g, (m, f) => 'url(' + uri('assets/fonts/' + f) + ')');

/* ---------- trình phát (player.html) ⇒ khuôn srcdoc ---------- */
let pl = rd('tender/player.html');
pl = sub(pl, '<link rel="stylesheet" href="../assets/css/fonts.css">', '<style>/*F*/</style>', 'player fonts.css');
pl = pl.replace(/<link rel="stylesheet" href="player\/guide\.css[^"]*">/, '<style>/*G*/</style>');
pl = pl.replace(/<script src="player\/engine\.js[^"]*"><\/script>/, '<script>/*E*/</script>');
if (!/\/\*G\*\//.test(pl) || !/\/\*E\*\//.test(pl)) throw new Error('player.html: không thấy guide.css / engine.js');
pl = sub(pl, 'new URLSearchParams(location.search)', 'new URLSearchParams(window.__Q)', 'player location.search');
pl = sub(pl, '<script>window.NOPRINT=1</script>', '<script>window.NOPRINT=1;window.__Q="/*Q*/"</script>', 'player NOPRINT');
let engine = rd('tender/player/engine.js').replace(/(['"])media\/([a-z0-9]+\.webp)\1/g, (m, q, f) => q + uri('tender/media/' + f) + q);
if (/['"]media\//.test(engine)) throw new Error('engine.js: còn ảnh chưa gộp');
const gcss = rd('tender/player/guide.css');

/* ---------- trang hướng dẫn ---------- */
let h = rd('tender/index.html');
h = sub(h, '<title>Hướng dẫn cài đặt · Theo dõi thầu · AFB</title>', '<title>Hướng dẫn cài đặt · Theo dõi thầu · AFB (bản tải về)</title>', 'title');
h = h.replace(/<meta property="og:[^>]*>\n?|<meta name="twitter:[^>]*>\n?|<meta name="description"[^>]*>\n?|<link rel="apple-touch-icon"[^>]*>\n?/g, '');
h = sub(h, '<meta name="theme-color" content="#07080B">', '<meta name="theme-color" content="#FFFFFF">', 'theme-color');
h = sub(h, '<link rel="icon" href="../assets/img/favicon.svg" type="image/svg+xml">', '<link rel="icon" href="' + uri('assets/img/favicon.svg') + '" type="image/svg+xml">', 'favicon');
h = sub(h, '<link rel="stylesheet" href="../assets/css/fonts.css">', '<style>' + fonts + '</style>', 'fonts.css');
h = sub(h, '<link rel="stylesheet" href="../assets/css/base.css">', '<style>' + rd('assets/css/base.css') + '</style>', 'base.css');
h = h.replace(/<link rel="stylesheet" href="tender\.css[^"]*">/, () => '<style>' + rd('tender/tender.css') + OFF_CSS + '</style>');
h = h.replace(/<link rel="stylesheet" href="\.\.\/assets\/css\/lead\.css[^"]*">\n?/, '');
h = h.replace(/<script src="\.\.\/assets\/js\/icons\.js[^"]*"><\/script>/, () => '<script>' + rd('assets/js/icons.js') + '</script>');
h = h.replace(/<script src="\.\.\/assets\/js\/lead\.js[^"]*"[^>]*><\/script>\n?/, '');
h = h.replace(/src="media\/([a-z0-9]+\.webp)"/g, (m, f) => 'src="' + uri('tender/media/' + f) + '"');
h = h.split('href="../giai-phap/').join('href="' + SITE + 'giai-phap/').split('href="../"').join('href="' + SITE + '"');
if (/(src|href)="(\.\.\/|media\/|player)/.test(h)) throw new Error('index.html: còn đường dẫn tương đối');

/* dải báo bản tải về, ngay dưới đầu trang */
h = sub(h, '<section class="th">', '<div class="offb"><div class="wrap">Bản tải về của hướng dẫn, phiên bản ' + (h.match(/Phiên bản ([0-9.]+)/) || [, ''])[1] +
  '. Bản mới nhất luôn có trên <a href="' + SITE + 'tender/">trang AFB</a>.</div></div>\n<section class="th">', 'hero');

/* tender.js: iframe trình phát dùng srcdoc */
let tj = rd('tender/tender.js');
tj = sub(tj, "f.src = 'player.html?p=' + b.dataset.p;", 'f.srcdoc = PLDOC(b.dataset.p, 0, 0);', 'tender.js iframe');
tj = sub(tj, `o.innerHTML = '<iframe title="Hướng dẫn" src="player.html?p=' + encodeURIComponent(d.a4bFull) + '&full=1&set=' + (d.set | 0) + '"></iframe><button class="pfx" type="button" aria-label="Đóng">×</button>';`,
  `o.innerHTML = '<iframe title="Hướng dẫn"></iframe><button class="pfx" type="button" aria-label="Đóng">×</button>'; o.firstChild.srcdoc = PLDOC(d.a4bFull, 1, d.set | 0);`, 'tender.js toàn màn hình');

const boot = '<script>(function(){var T=' + js(pl) + ',F=' + js(fonts) + ',G=' + js(gcss) + ',E=' + js(engine) + ';' +
  'window.PLDOC=function(p,full,set){var q="?p="+encodeURIComponent(p)+(full?"&full=1&set="+(set|0):"");' +
  'return T.split("/*F*/").join(F).split("/*G*/").join(G).split("/*E*/").join(E.replace(/<\\/script/gi,"<\\\\/script")).split("/*Q*/").join(q)};' +
  'document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href^=\\"http\\"]");if(a){a.target="_blank";a.rel="noopener"}});})();</script>\n';
h = h.replace(/<script src="prompts\.js[^"]*"[^>]*><\/script>/, () => boot + '<script>' + rd('tender/prompts.js') + '</script>');
h = h.replace(/<script src="tender\.js[^"]*"[^>]*><\/script>/, () => '<script>' + tj + '</script>');
if (/<script src=/.test(h)) throw new Error('index.html: còn script ngoài');

fs.writeFileSync(path.join(R, OUT), h);
console.log(OUT, (fs.statSync(path.join(R, OUT)).size / 1048576).toFixed(2) + ' MB');
