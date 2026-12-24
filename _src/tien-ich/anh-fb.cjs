// Ảnh bài Facebook 4:5 (2160×2700):  node _src/tien-ich/anh-fb.cjs  ⇒ tai-ve/bot-ho-so-thau.png
const { chromium } = require('playwright'), path = require('path');
(async () => { const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }), p = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
  await p.goto('file://' + path.join(__dirname, 'anh-fb.html')); await p.waitForTimeout(800); await p.screenshot({ path: path.join(__dirname, '../../tai-ve/bot-ho-so-thau.png') }); require('fs').copyFileSync(path.join(__dirname, '../../tai-ve/bot-ho-so-thau.png'), path.join(__dirname, '../../tai-ve/afb-tai-ho-so-thau.png')); /* liên kết cũ */ await b.close(); })();
