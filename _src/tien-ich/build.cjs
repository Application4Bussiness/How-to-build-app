// Dựng bộ phát hành từ _src/tien-ich/ext:  node _src/tien-ich/build.cjs
//   tien-ich/index.html              hướng dẫn hoạt ảnh trên web (1 tệp tự chứa)
//   tai-ve/bot-ho-so-thau.zip    tien-ich/ + Huong dan.html
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const G = path.resolve(__dirname, '../..'), X = path.join(__dirname, 'ext'), rd = f => fs.readFileSync(path.join(X, f), 'utf8'), b64 = (f, m) => 'data:' + m + ';base64,' + fs.readFileSync(path.join(X, f)).toString('base64');
const js = s => s.replace(/<\/script/gi, '<\\/script');
const ANH = {}; const dung = rd('hd-loi.js') + rd('hd-man.js') + rd('hd.js'); for (const f of fs.readdirSync(X + '/anh')) if (/webp$/.test(f) && dung.includes("'" + f.slice(0, -5) + "'")) ANH[f.slice(0, -5)] = b64('anh/' + f, 'image/webp');
const font = rd('font.css').replace(/url\((['"]?)font\/([^)'"]+)\1\)/g, (m, q, f) => 'url(' + b64('font/' + f, 'font/woff2') + ')'), icon = b64('icon128.png', 'image/png');
let H = rd('huong-dan.html').replace('<link rel="stylesheet" href="font.css"><link rel="stylesheet" href="hd.css">', () => '<style>' + font + rd('hd.css') + '</style>').replace('href="icon48.png"', () => 'href="' + b64('icon48.png', 'image/png') + '"')
  .replace(/(<script src="[^"]+"><\/script>)+/, () => '<script>const ANH=' + JSON.stringify(ANH) + ',ICON=' + JSON.stringify(icon) + ';</script><script>' + js(['anh/vung.js', 'drive.js', 'hd-ve.js', 'hd-loi.js', 'hd-man.js', 'hd.js'].map(rd).join('\n')) + '</script>');
if (/src="(anh|icon)|href="(font|hd)\./.test(H)) throw new Error('còn đường dẫn ngoài');
fs.mkdirSync(G + '/tien-ich', { recursive: true }); fs.writeFileSync(G + '/tien-ich/index.html', H);
const T = fs.mkdtempSync(path.join(os.tmpdir(), 'bo-')), B = path.join(T, 'bot-ho-so-thau'); fs.mkdirSync(B); fs.cpSync(X, B + '/tien-ich', { recursive: true }); fs.writeFileSync(B + '/Huong dan.html', H);
const Z = G + '/tai-ve/bot-ho-so-thau.zip'; fs.rmSync(Z, { force: true }); execFileSync('zip', ['-qrX', Z, 'bot-ho-so-thau'], { cwd: T }); fs.rmSync(T, { recursive: true });
fs.copyFileSync(Z, G + '/tai-ve/afb-tai-ho-so-thau.zip');   // liên kết cũ đã chia sẻ, giữ cho khỏi hỏng
console.log('index.html', Math.round(H.length / 1024) + ' KB', 'zip', Math.round(fs.statSync(Z).size / 1024) + ' KB', Object.keys(ANH).join(' '));
