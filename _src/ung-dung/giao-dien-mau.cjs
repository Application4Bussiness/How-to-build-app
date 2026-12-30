/* Gộp ứng dụng mẫu thành MỘT tệp HTML mở được khi không có mạng: chữ, hình, logo, phông và dữ liệu mẫu nằm hết bên trong.
   node _src/ung-dung/giao-dien-mau.cjs  ⇒  tai-ve/ung-dung-thau/giao-dien-mau.html */
const fs = require('fs'), path = require('path'), G = path.resolve(__dirname, '../..'), A = G + '/ung-dung-thau/app/', RA = G + '/tai-ve/ung-dung-thau/giao-dien-mau.html', doc = f => fs.readFileSync(A + f, 'utf8');
const LOAI = { woff2: 'font/woff2', svg: 'image/svg+xml', png: 'image/png' }, data = f => `data:${LOAI[f.split('.').pop()]};base64,${fs.readFileSync(A + f).toString('base64')}`;
const css = doc('ung-dung.css').replace(/url\((font\/[^)]+)\)/g, (_, f) => `url(${data(f)})`), js = f => doc(f).replace(/<\/script/g, '<\\/script');
let h = doc('index.html'); const v = f => new RegExp(`<link[^>]*href="${f}[^>]*>`);
h = h.replace(v('manifest'), '').replace(v('icon/180'), '').replace('href="icon/192.png"', `href="${data('icon/192.png')}"`).replace(/<link rel="stylesheet"[^>]*>/, () => `<style>${css}</style>`).replace('<title>Kết quả thầu</title>', '<title>Kết quả thầu, giao diện mẫu</title>');
const TEP = [...h.matchAll(/<script src="([\w-]+\.js)/g)].map(m => m[1]), mau = js('du-lieu-mau.js').replace(/"logo\/[\w-]+\.svg"/g, m => JSON.stringify(data(JSON.parse(m))));
const ch = js('cau-hinh.js').replace("huongDan: '../'", "huongDan: 'https://application4bussiness.github.io/How-to-build-app/ung-dung-thau/'").replace(/tep: '[^']*'/, "tep: ''");
h = h.replace(/<script[\s\S]*<\/script>/, () => '<script>window.MOT_TEP=true;</script>' + ['cau-hinh.js', 'bieu-tuong.js', 'ban-do.js', 'du-lieu-mau.js', ...TEP.filter(t => !/cau-hinh|bieu-tuong|ban-do|du-lieu-mau/.test(t))].map(t => `<script>\n${t === 'cau-hinh.js' ? ch : t === 'du-lieu-mau.js' ? mau : js(t)}\n</script>`).join('\n'));
if (/(src|href)="(?!data:|https:|#|\$)[^"]+\.(js|css|png|svg)"/.test(h.replace(/<script[\s\S]*?<\/script>/g, ''))) throw new Error('còn tệp ngoài');
fs.mkdirSync(path.dirname(RA), { recursive: true }); fs.writeFileSync(RA, h); console.log('giao-dien-mau.html', Math.round(h.length / 1024), 'KB');
