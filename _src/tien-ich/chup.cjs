// Chụp ảnh thật cho hướng dẫn (chrome://extensions + app, dữ liệu minh hoạ). Chạy: xvfb-run -a node _src/tien-ich/chup.cjs
// Ra ext/anh/*.png tạm + ext/anh/vung.js (toạ độ % các nút để khoanh); rồi python3 _src/tien-ich/nen.py đổi sang webp.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), os = require('os');
const EXT = path.join(__dirname, 'ext'), OUT = path.join(EXT, 'anh'), W = 1180, H = 740; fs.mkdirSync(OUT, { recursive: true });
const V = {}, box = (r, p = 5) => [r.x - p, r.y - p, r.width + 2 * p, r.height + 2 * p].map((v, i) => +(v / (i % 2 ? H : W) * 100).toFixed(2));
const mo = a => chromium.launchPersistentContext(fs.mkdtempSync(path.join(os.tmpdir(), 'chup-')), { headless: false, viewport: { width: W, height: H }, deviceScaleFactor: 2, locale: 'vi-VN', env: Object.assign({}, process.env, { LANGUAGE: 'vi', LC_ALL: 'C.UTF-8' }), args: ['--lang=vi', ...a] });
const TB = `document.querySelector('extensions-manager').shadowRoot.querySelector('extensions-toolbar').shadowRoot`;
// dòng "tổ chức quản lý trình duyệt" chỉ có ở máy dựng ảnh
const sach = pg => pg.evaluate(`(()=>{const m=document.querySelector('extensions-manager').shadowRoot;for(const t of ['extensions-item-list'])m.querySelector(t)?.shadowRoot.querySelectorAll('managed-footnote,.banner').forEach(e=>e.remove())})()`);
const deep = (pg, js) => pg.evaluate(`(()=>{const r=(${js}).getBoundingClientRect();return{x:r.x,y:r.y,width:r.width,height:r.height}})()`);
(async () => {
  let c = await mo([]), p = c.pages()[0]; await p.goto('chrome://extensions'); await p.waitForTimeout(1200);
  await sach(p); await p.screenshot({ path: OUT + '/c1.png' }); V.c1 = { dev: box(await deep(p, TB + `.querySelector('#devMode')`), 8) };
  await p.evaluate(TB + `.querySelector('#devMode').click()`); await p.waitForTimeout(1000); await sach(p); await p.screenshot({ path: OUT + '/c2.png' }); V.c2 = { load: box(await deep(p, TB + `.querySelector('#loadUnpacked')`)) }; await c.close();
  c = await mo(['--disable-extensions-except=' + EXT, '--load-extension=' + EXT]); const sw = c.serviceWorkers()[0] || await c.waitForEvent('serviceworker'), id = sw.url().split('/')[2];
  await sw.evaluate(() => { chrome.alarms.clearAll(); });
  p = await c.newPage(); await p.goto('chrome://extensions'); await p.waitForTimeout(1200); await p.evaluate(`${TB}.querySelector('#devMode').checked||${TB}.querySelector('#devMode').click()`); await p.waitForTimeout(1200);
  await sach(p); await p.screenshot({ path: OUT + '/c3.png' }); V.c3 = { card: box(await deep(p, `document.querySelector('extensions-manager').shadowRoot.querySelector('extensions-item-list').shadowRoot.querySelector('extensions-item')`), 4) };
  /* các màn hình nối tiếp nhau, đúng thứ tự một người dùng app: trạng thái được đặt sẵn, dữ liệu minh hoạ */
  await sw.evaluate(async () => {
    self.A = 'Bệnh viện Đa khoa khu vực Long Khánh'; self.B = 'Bệnh viện Đa khoa khu vực Định Quán'; self.C = 'Bệnh viện Phổi tỉnh Đồng Nai'; self.d = x => isoAdd(homNay(), x);
    self.HH = (ds, xong) => { BV = ds.map((n, i) => ({ k: norm(n) + '|Đồng Nai', n, p: 'Đồng Nai', name: n, code: '' + i, last: xong ? homNay() : '', st: '', cand: [] })); };
    self.G = (no, t, name, inv, pub, close, st, n, win, hop) => { PK[no] = { no, t, name, inv, prov: 'Đồng Nai', price: '', pub: d(pub), close: close ? d(close) + 'T09:00' : '', win: win || '', sig: '', hop: hop || [], st, n, note: st === 'xong' ? n + ' tệp' : '', need: [], at: d(0), url: 'https://muasamcong.mof.gov.vn/', dr: 'https://drive.google.com/', sk: { l: t, luc: Date.now() } }; };
    self.BO = n => { PK = {}; const s = i => i < n ? 'xong' : i === n ? 'dang' : 'cho', m = [7, 12, 6, 2];
      G('IB2600000001', 'tb', 'Mua găng tay y tế năm 2026', A, -1, 9, s(0), 7, '', ['găng tay']); G('IB2600000008', 'kq', 'Mua găng tay phẫu thuật, găng tay khám năm 2026', B, -2, -40, s(1), 12, 'Công ty Minh Họa', ['găng tay']);
      G('IB2600000006', 'tb', 'Mua phim khô y tế năm 2026', C, -8, 6, s(2), 6); G('PL2600000002', 'kh', 'Kế hoạch lựa chọn nhà thầu mua vật tư y tế năm 2026', A, -20, 0, s(3), 2); };
    self.TT = async (busy, msg, job) => { Object.assign(ST, { busy: !!busy, msg, job: job || '', agent: true }); await ghi(); };
    CF.auto = true; ST.agent = true; ST.msg = ''; await ghi();
  });
  p = await c.newPage(); await p.goto('chrome-extension://' + id + '/app.html'); await p.waitForTimeout(1500);
  const chup = async (ten, vung, cuon = 0) => { await p.waitForTimeout(450); await p.evaluate(y => { document.activeElement.blur(); scrollTo(0, y); }, cuon); await p.waitForTimeout(80); await p.screenshot({ path: OUT + '/' + ten + '.png' }); V[ten] = {}; for (const k in vung) { const l = p.locator(vung[k]).first(); if (await l.count() && await l.isVisible()) V[ten][k] = box(await l.boundingBox()); else console.log('không thấy', ten, k); } };
  const dat = f => sw.evaluate(f), tab = v => p.click('nav button[data-v=' + v + ']'), RA = { ra: '#ra' };
  await chup('b0', { vung: '#vung', tinh: '#tinh', mh: 'nav button[data-v=mh]' });
  await p.selectOption('#vung', { label: 'Đông Nam Bộ' }); await p.selectOption('#tinh', 'Đồng Nai'); await chup('b1', { loc: '#v-bv .loc', tim: '#tim', het: '#themhet' });
  await p.fill('#tim', 'long khanh'); await chup('b2', { tim: '#tim', them: '#kq li button' });
  await dat(async () => { HH([A]); await ghi(); }); await chup('b3', { ds: '#v-bv .the:nth-child(2)', tim: '#tim' });
  await p.fill('#tim', 'khu vuc'); await dat(async () => { HH([A, B, C]); await ghi(); }); await chup('b4', { ds: '#v-bv .the:nth-child(2)', bo: '#bv li button', mh: 'nav button[data-v=mh]', ...RA });
  await tab('mh'); await chup('m0', { nhom: '#nhom button:nth-child(1)', kw: '#kw' });
  await p.click('#nhom button:nth-child(1)'); await chup('m1', { kw: '#kw', nhom: '#nhom' });
  await p.fill('#kw', 'găng tay\ngăng khám'); await chup('m2', { kw: '#kw', khop: '#v-mh label:has(#khop)', kq: '#kwds', ngay: '#v-mh .the:nth-child(2) .loc', login: '#login', taikq: '#taikq', cd: 'nav button[data-v=cd]', goi: 'nav button[data-v=goi]', ...RA });
  await dat(() => TT(1, 'Đang tải kết quả trúng thầu', 'găng tay')); await chup('m3', { tt: '#tt' }); await dat(() => TT(0, 'Xong. 214 dòng kết quả trong 2 tệp Excel')); await chup('m4', { tt: '#tt' });
  await tab('goi'); await dat(async () => { HH([A, B, C]); await TT(0, ''); }); await chup('r0', RA);
  await dat(() => TT(1, 'Đang rà bệnh viện 2/3', B)); await chup('r1', { tt: '#tt' });
  await dat(async () => { BO(0); await TT(1, 'Đang tải hồ sơ', 'IB2600000001'); }); await chup('r2', { hang: '#goi tr:nth-child(1)', hop: '#goi mark' });
  await dat(async () => { BO(2); await TT(1, 'Đang tải hồ sơ', 'IB2600000006'); }); await chup('r3', { hang: '#goi tr:nth-child(3)' });
  await dat(async () => { HH([A, B, C], 1); BO(9); await TT(0, 'Rà xong 3 bệnh viện. 4 gói mới hoặc có bước mới. Tải xong. 4 gói'); }); await chup('r4', { hang: '#goi tr:nth-child(1)', loc: '#v-goi .loc', st: '#goi tr:nth-child(1) td:nth-child(6)', buoc: '#goi tr:nth-child(1) td:nth-child(4)', cd: 'nav button[data-v=cd]', hopl: '#v-goi label:has(#g-hop)' });
  await dat(async () => { G('IB2600000001', 'kq', 'Mua găng tay y tế năm 2026', A, 0, -20, 'xong', 13, 'Công ty Minh Họa', ['găng tay']); await TT(0, 'Rà xong 3 bệnh viện. 1 gói mới hoặc có bước mới. Tải xong. 1 gói'); }); await chup('r5', { hang: '#goi tr:nth-child(1)' });
  await tab('cd'); await chup('d0', { auto: '#v-cd label:has(#auto)', gio: '#v-cd .loc', want: '#want', agent: '#agent', copy: '#copy', lk: '#v-cd ol a', goi: 'nav button[data-v=goi]', ...RA, url: '#drive', noi: '#v-cd .the:nth-child(2) label:nth-of-type(2)' });
  await p.evaluate(() => { document.querySelector('#copy').textContent = 'Đã sao chép'; }); await chup('d1', { copy: '#copy', lk: '#v-cd ol a' }); await p.evaluate(() => { document.querySelector('#copy').textContent = 'Sao chép mã'; });
  await p.fill('#drive', 'https://script.google.com/macros/s/AKfycb…/exec'); await chup('d2', { url: '#drive', nut: '#noidrive' });
  await dat(async () => { CF.noi = 'ca2'; CF.drive = 'x'; await ghi(); }); await p.evaluate(() => { document.querySelector('#d-bao').innerHTML = 'Đã nối. <a href="#">Mở thư mục Ho so thau trên Drive</a>'; }); await chup('d3', { em: 'nav button[data-v=em]', bao: '#d-bao', noi: '#v-cd .the:nth-child(2) label:nth-of-type(2)' });
  /* báo cáo email: e0 trống, e1 cuộn xuống chọn địa bàn, e2 đã chọn, e3 đã gửi thử, e4 bật tự gửi; em = email thật do tiện ích lập */
  await dat(async () => { BO(9); [480e6, 1250e6, 210e6, 2360e6].forEach((g, i) => { Object.values(PK)[i].price = g; }); await TT(0, 'Rà xong 3 bệnh viện. 4 gói mới hoặc có bước mới. Tải xong. 4 gói'); }); await p.evaluate(() => document.querySelector('#e-xem').removeAttribute('sandbox')); await tab('em'); await p.waitForTimeout(700);
  await chup('e0', { to: '#e-to', cc: '#e-cc', lich: '#e-lich', loai: '#e-loai' });
  await p.fill('#e-to', 'dauthau@example.com'); await p.fill('#e-cc', 'truongphong@example.com'); await p.dispatchEvent('#e-cc', 'change'); await chup('e1', { tinh: '#e-tinh', hop: '#v-em label:has(#e-hop)' }, 400);
  await p.selectOption('#e-tinh', 'Đồng Nai'); await chup('e2', { chip: '#e-chip', bv: '#e-bv', hop: '#v-em label:has(#e-hop)', gui: '#e-gui' }, 400);
  await p.evaluate(() => { document.querySelector('#e-bao').textContent = 'Đã gửi tới dauthau@example.com, đồng gửi truongphong@example.com'; }); await chup('e3', { bao: '#e-bao' }, 400);
  await p.click('#e-bat'); await p.waitForTimeout(500); await chup('e4', { bat: '#e-tu', xem: '#e-xem' });
  { const q = await c.newPage(); await q.setViewportSize({ width: 760, height: 900 }); await q.setContent('<body style="margin:0">' + (await sw.evaluate(() => baoCao(Date.now(), 0).html))); await q.waitForTimeout(400); const r = q.locator('body > div'); await r.screenshot({ path: OUT + '/em.png' }); console.log('em', JSON.stringify(await r.boundingBox())); await q.close(); }
  Object.assign(V, {"s3":{"tim":[1.1,25.44,40.59,5.6],"nut":[41.7,25.44,5,5.6]},"s4":{"tbmt":[66.5,51.6,6.8,4.4],"hsmt":[13.86,47,9.1,3.9],"lamro":[24.12,47,8.4,3.9]},"s5":{"mo":[14.8,41,10,4],"kq":[25.6,41,14.4,4]}});   // s3, s4, s5: chup-msc.cjs
  V.s1 = { tim: [0.2, 23.8, 38.6, 5.6], dn: [83.4, 10.3, 7.4, 5] }; V.s2 = { tbmt: [67, 49.3, 7.2, 4], hsmt: [13.4, 44.9, 9.4, 3.8], lamro: [23.4, 44.9, 8.6, 3.8], mo: [14.8, 39, 10, 4], kq: [25.4, 39, 14.6, 4] };   // muasamcong
  await c.close(); fs.writeFileSync(path.join(OUT, 'vung.js'), 'const VUNG_ANH=' + JSON.stringify(V) + ';\n'); console.log(Object.keys(V).join(' '));
})();
