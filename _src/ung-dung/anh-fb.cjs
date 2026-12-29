// Ảnh bài Facebook 4:5 (2160×2700), cùng khuôn với ảnh bài BOT Hồ sơ thầu:  node _src/ung-dung/anh-fb.cjs  ⇒ tai-ve/ung-dung-ket-qua-thau.png
const { chromium } = require('playwright'), path = require('path');
(async () => { const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }), p = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
  p.on('console', m => m.type() === 'error' && console.log('LỖI', m.text())); p.on('pageerror', e => console.log('LỖI', e.message));
  await p.goto('file://' + path.join(__dirname, 'anh-fb.html')); await p.waitForTimeout(900);
  const tran = await p.evaluate(() => [...document.querySelectorAll('.mc,.ba div,.ba b,.k,.dau h1,.dau p')].filter(e => e.scrollWidth > e.clientWidth + 1 || e.getBoundingClientRect().right > 1033).map(e => e.innerText.slice(0, 40))); if (tran.length) console.log('tràn', tran);
  await p.screenshot({ path: path.join(__dirname, '../../tai-ve/ung-dung-ket-qua-thau.png') }); await b.close(); })();
