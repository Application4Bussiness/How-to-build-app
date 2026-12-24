// Thử tiện ích AFB Tải hồ sơ thầu.
//   Trang giả (máy chủ HTTPS cục bộ):  xvfb-run -a node _src/test/ext.cjs            CANH=bv|lai|so|kq|mail để chạy riêng 1 cảnh
//   muasamcong thật:                   REAL=1 BV="Bệnh viện …" NO="IB… PL…" xvfb-run -a node _src/test/ext.cjs
const { chromium } = require('playwright');
const http = require('http'), https = require('https'), fs = require('fs'), path = require('path'), os = require('os'), { spawn, execFileSync } = require('child_process');
const EXT = process.env.EXT || path.resolve(__dirname, '../tien-ich/ext'), REAL = !!process.env.REAL, CANH = (process.env.CANH || (REAL ? 'that' : 'bv,lai,so,kq,mail')).split(',');
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'afb-')), DL = path.join(TMP, 'dl'), PF = path.join(TMP, 'pf'), OUT = process.env.OUT || path.join(TMP, 'out');
for (const d of [OUT, DL, path.join(PF, 'Default')]) fs.mkdirSync(d, { recursive: true });
fs.writeFileSync(path.join(PF, 'Default/Preferences'), JSON.stringify({ download: { default_directory: DL, prompt_for_download: false }, extensions: { ui: { developer_mode: true } } }));
const CONG = 9333 + CANH[0].charCodeAt(0), WEB = 8443 + CANH[0].charCodeAt(0);   // mỗi cảnh 1 cổng ⇒ chạy song song được
const fails = [], ok = (c, t) => { console.log((c ? '✓ ' : '✗ ') + t); if (!c) fails.push(t); };
const ls = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? ls(path.join(d, e.name)) : [path.relative(DL, path.join(d, e.name)) + '  ' + fs.statSync(path.join(d, e.name)).size]);
const PDF = Buffer.from('%PDF-1.4\n' + 'x'.repeat(4000) + '\n%%EOF'), AG = [];
const agent = () => http.createServer((q, r) => { const o = q.headers.origin || ''; if (/fileId/.test(q.url)) { AG.push(o); if (o !== 'https://muasamcong.mof.gov.vn') { r.writeHead(403); return r.end(); } } r.writeHead(200, { 'Content-Type': 'application/pdf' }); r.end(PDF); }).listen(1234, '127.0.0.1');

/* ── trang muasamcong giả: dữ liệu minh hoạ ── */
const ngay = d => new Date(Date.now() + d * 864e5).toISOString().slice(0, 19);
const A = 'Bệnh viện Đa khoa khu vực Long Khánh', B = 'Bệnh viện Phổi tỉnh Đồng Nai', C = 'Trung tâm Y tế Long Khánh', D = 'Bệnh viện Da liễu tỉnh Đồng Nai';
const tb = (no, i, ten, d, dong, kq, gia) => ({ id: no, type: 'es-notify-contractor', notifyNo: no, notifyVersion: '00', planNo: 'PL2600000002', investorName: [i[0]], investorCode: i[1], bidName: [ten], bidPrice: [gia], publicDate: ngay(d), bidCloseDate: ngay(dong), stepCode: kq ? 'notify-contractor-step-4-kqlcnt' : 'notify-contractor-step-1-tbmt', publicDateKqlcnt: kq ? ngay(kq) : null, winningContractorName: kq ? ['Công ty Minh Họa'] : [], locations: [{ provName: 'Đồng Nai' }] });
const iA = [A, 'vn0000000001'], iB = [B, 'vn0000000002'], iD = ['Bệnh viện Da liễu Đồng Nai', 'vn0000000004'];
let TB = [tb('IB2600000001', iA, 'Mua găng tay y tế năm 2026', -5, 9, 0, 480e6), tb('IB2600000003', iA, 'Mua vật tư y tế tiêu hao năm 2026', -16, -2, 0, 1250e6), tb('IB2600000004', iA, 'Mua bơm tiêm, dây truyền dịch năm 2026', -70, -50, -3, 630e6),
  tb('IB2600000005', iA, 'Mua hóa chất xét nghiệm năm 2025', -300, -280, 0, 900e6), tb('IB2600000006', iB, 'Mua phim khô y tế năm 2026', -8, 6, 0, 210e6), tb('IB2600000007', iD, 'Mua găng tay, khẩu trang năm 2026', -4, 10, 0, 150e6)];
const KH = [{ id: 'PL2600000002', type: 'es-plan-project-p', planNo: 'PL2600000002', planVersion: '00', name: 'Kế hoạch lựa chọn nhà thầu mua vật tư y tế năm 2026', investorName: A, investorCode: iA[1], publicDate: ngay(-20), investTotal: 2360e6, locations: [{ provName: 'Đồng Nai' }] }];
const TIM = [], KQ = [], DRV = [], THU = []; let CHAN = '';
function tim(q) {
  const f = q.query[0], w = f.keyWord.toLowerCase(), t = (f.filters.find(x => x.fieldName === 'type') || { fieldValues: ['es-notify-contractor'] }).fieldValues[0]; TIM.push(f.keyWord + '|' + f.matchFields.join() + '|' + t);
  const L = /plan/.test(t) || /^pl/.test(w) ? KH : TB, g = x => [].concat(x).join(' ').toLowerCase();
  const hop = x => f.matchFields.some(k => k === 'investorName' || k === 'procuringEntityName' ? w.replace(/tỉnh /g, '').split(' ').every(y => g(x.investorName).includes(y)) : g(x[k] || '').includes(w)) || g([x.notifyNo || x.planNo]).includes(w);
  const R = L.filter(hop); return { page: { content: R, totalElements: R.length } };
}
const page = b => '<!doctype html><meta charset="utf-8"><body>' + b;
const JS = `const save=(n,b)=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;a.click()};
const pdf=()=>new Blob(['%PDF-1.4\\n'+'y'.repeat(9e6)],{type:'application/pdf'});const att=id=>fetch('http://localhost:1234/api/download/file/browser/public?fileId='+id);`;
const HOME = page(`<form onsubmit="return false"><input placeholder="IB0002024, KHLCNT"></form><div id=r></div><script>document.querySelector('input').addEventListener('keydown',async e=>{if(e.key!=='Enter')return;
const v=e.target.value,r=await fetch('/o/egp-portal-contractor-selection-v2/services/smart/search?token=x',{method:'POST',body:JSON.stringify([{pageSize:10,pageNumber:'0',query:[{index:'es-contractor-selection',keyWord:v,matchType:'all-1',matchFields:['notifyNo','bidName','investorName','investorCode'],filters:[{fieldName:'type',searchType:'in',fieldValues:[/^PL/.test(v)?'es-plan-project-p':'es-notify-contractor']}]}]}])});
const j=await r.json();document.getElementById('r').innerHTML=j.page.content.map(c=>'<a href="/d?render=detail-v2&id='+c.id+'&notifyNo='+(c.notifyNo||'')+'">x</a>').join('')})</script>`);
const row = (k, v) => `<div class="infomation__content"><span class="infomation__content__title">${k}</span> <span>${v}</span></div>`;
const DET = no => page(`<script>${JS}</script><button onclick="save('a.pdf',pdf())">Tải TBMT</button><button>Thông báo mời thầu</button><button>Hồ sơ mời thầu</button><button onclick="document.getElementById('lr').hidden=0">Làm rõ HSMT</button><button onclick="document.getElementById('lr').hidden=1">Biên bản mở thầu</button><button>Kết quả lựa chọn nhà thầu</button>
${row('Mã TBMT', no)}${row('Mã KHLCNT', 'PL2600000002')}<table><tr><td>Quyết định phê duyệt</td><td><a onclick="att('f1')">QD.pdf</a></td></tr></table><div id="lr" hidden><p>Yêu cầu làm rõ: đề nghị làm rõ kích cỡ găng tay.</p><p>Trả lời: găng tay cỡ S, M, L theo Chương V.</p></div><div>Xuất Excel: </div><a onclick="save('h.xlsx',new Blob(['z'.repeat(3000)]))">Xuất Excel</a>`);
const PLAN = no => page(`<script>${JS}</script><button onclick="save('a.pdf',pdf())">Tải KHLCNT</button>${row('Mã KHLCNT', no)}`);
const XLSX = fs.readFileSync(path.join(__dirname, 'kq-mau.xlsx')).toString('base64');
const EP = page(`<egp-price-search-form><button>Hàng hóa</button><button>Thiết bị, vật tư y tế</button><input placeholder="Từ khóa"><button onclick="fetch('/epricefe/api/search',{method:'POST',body:JSON.stringify({keyWord:'',filters:[]})})">Tìm kiếm</button></egp-price-search-form>
<button onclick="ex()">Xuất Excel</button><script>${JS} const ex=()=>save('k.xlsx',new Blob([Uint8Array.from(atob('${XLSX}'),c=>c.charCodeAt(0))]))</script>`);

/* ── Google Drive giả: chạy đúng đoạn mã người dùng dán vào Apps Script ── */
function drive() {
  const nd = (ten, cha) => ({ ten, con: [], tep: [], cha }), root = nd('goc');
  const it = a => { let i = 0; return { hasNext: () => i < a.length, next: () => a[i++] }; };
  const bc = n => ({ getUrl: () => 'https://drive.google.com/drive/folders/minhhoa', getFoldersByName: t => it(n.con.filter(c => c.ten === t).map(bc)), createFolder: t => { const c = nd(t, n); n.con.push(c); return bc(c); },
    getFilesByName: t => it(n.tep.filter(f => f.ten === t).map(f => ({ getId: () => f.id, setTrashed: () => { n.tep = n.tep.filter(x => x !== f); } }))), createFile: b => { const f = Object.assign({ id: Math.random() }, b); n.tep.push(f); return { getId: () => f.id, getUrl: () => 'u' }; } });
  const nho = {}, env = { MailApp: { sendEmail: m => { if (CHAN) throw new Error(CHAN); THU.push(m); } }, CacheService: { getScriptCache: () => ({ get: k => nho[k] || null, put: (k, v) => { nho[k] = v; } }) }, DriveApp: { getRootFolder: () => bc(root) }, LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) }, ContentService: { MimeType: { JSON: 1 }, createTextOutput: t => ({ setMimeType: () => t }) },
    Utilities: { base64Decode: s => Buffer.from(s, 'base64'), newBlob: (b, m, ten) => ({ b, m, ten }) } };
  return { root, xoaNho: () => { for (const k in nho) delete nho[k]; }, goi: (khoa, body) => { const ma = new Function(fs.readFileSync(path.join(EXT, 'drive.js'), 'utf8') + ';return MA_DRIVE')().replace('__KHOA__', khoa); return new Function(...Object.keys(env), ma + ';return doPost')(...Object.values(env))({ postData: { contents: body } }); } };
}
const G = drive(); let KHOA = '';
function mayChu() {
  execFileSync('openssl', ['req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-days', '2', '-subj', '/CN=muasamcong.mof.gov.vn', '-keyout', TMP + '/k.pem', '-out', TMP + '/c.pem'], { stdio: 'ignore' });
  return https.createServer({ key: fs.readFileSync(TMP + '/k.pem'), cert: fs.readFileSync(TMP + '/c.pem') }, (q, r) => {
    let b = []; q.on('data', x => b.push(x)); q.on('end', () => {
      b = Buffer.concat(b).toString(); const u = q.url, html = t => { r.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); r.end(t); }, json = j => { r.writeHead(200, { 'Content-Type': 'application/json' }); r.end(typeof j === 'string' ? j : JSON.stringify(j)); };
      if (/script\.google/.test(q.headers.host)) { DRV.push(JSON.parse(b).path || JSON.parse(b).lenh); return json(G.goi(KHOA, b)); }
      if (/smart\/search/.test(u)) return json(tim(JSON.parse(b)[0]));
      if (/\/epricefe\/api/.test(u)) { KQ.push(b); return json({ total: 2 }); }
      if (/\/epricefe/.test(u)) return html(EP);
      if (/render=detail/.test(u)) { const no = u.match(/[?&]id=(\w+)/)[1]; return html(/^PL/.test(no) ? PLAN(no) : DET(no)); }
      html(HOME);
    });
  }).listen(WEB, '127.0.0.1');
}
(async () => {
  const web = REAL ? null : mayChu(); let ag = REAL && process.env.AGENT ? agent() : null;
  const pr = spawn(process.env.CHROME || chromium.executablePath(), ['--remote-debugging-port=' + CONG, '--user-data-dir=' + PF, '--no-sandbox', '--no-first-run', '--lang=vi', '--window-size=1366,900', '--disable-extensions-except=' + EXT, '--load-extension=' + EXT,
    ...(REAL ? (process.env.HTTPS_PROXY ? ['--proxy-server=' + process.env.HTTPS_PROXY] : []) : ['--no-proxy-server', '--ignore-certificate-errors', '--host-resolver-rules=MAP muasamcong.mof.gov.vn:443 127.0.0.1:' + WEB + ', MAP script.google.com:443 127.0.0.1:' + WEB]), 'about:blank'], { stdio: 'ignore', env: Object.assign({}, process.env, { LC_ALL: 'C.UTF-8' }) });
  let br; for (let i = 0; i < 40 && !br; i++) { await new Promise(r => setTimeout(r, 500)); br = await chromium.connectOverCDP('http://127.0.0.1:' + CONG).catch(() => null); }
  await (await br.newBrowserCDPSession()).send('Browser.setDownloadBehavior', { behavior: 'default' });   // để Chrome tự lưu như máy người dùng
  const ctx = br.contexts()[0], find = () => ctx.serviceWorkers().find(s => /bg\.js/.test(s.url()));
  for (let i = 0; i < 30 && !find(); i++) await new Promise(r => setTimeout(r, 500));
  const id = find().url().split('/')[2], pp = await ctx.newPage(), errs = []; pp.on('pageerror', e => errs.push(e.message)); pp.on('console', m => m.type() === 'error' && !/1234|ERR_CONNECTION_REFUSED/.test(m.text()) && errs.push(m.text()));
  await pp.setViewportSize({ width: 1366, height: 860 }); await pp.goto('chrome-extension://' + id + '/app.html'); await pp.waitForTimeout(1500);
  const kho = () => pp.evaluate(() => chrome.storage.local.get(['st', 'bv', 'pk', 'cf', 'ngay']));
  const cho = async ms => { const t = Date.now(); await pp.waitForTimeout(1200); while (Date.now() - t < ms) { const s = await kho(); if (!s.st.busy) return s; await pp.waitForTimeout(700); } throw new Error('quá giờ'); };
  const xem = v => pp.click('nav button[data-v=' + v + ']'), chup = n => pp.screenshot({ path: path.join(OUT, n + '.png') }), nk = s => console.log(s.st.log.slice().reverse().join('\n'));
  const gui = m => pp.evaluate(m => chrome.runtime.sendMessage(m), m);
  await gui({ t: 'cf', v: { auto: false, show: true } }); KHOA = (await kho()).cf.khoa; let s;
  const canh = {
    async bv() {
      await pp.selectOption('#vung', { label: 'Đông Nam Bộ' }); await pp.selectOption('#tinh', 'Đồng Nai'); await pp.fill('#tim', 'long khanh'); await pp.waitForTimeout(200);
      await chup('chon'); ok(await pp.locator('#kq li').count() >= 1, 'tìm bệnh viện không dấu trong tỉnh'); await pp.locator('#kq li', { hasText: A }).locator('button').click();
      await pp.fill('#tim', 'phoi tinh dong nai'); await pp.locator('#kq li', { hasText: B }).locator('button').click(); await pp.waitForTimeout(500);
      await pp.reload(); await pp.waitForTimeout(1200); await pp.fill('#tim', 'da lieu tinh dong nai'); await pp.locator('#kq li', { hasText: D }).locator('button').click(); await pp.waitForTimeout(500);
      ok((await kho()).bv.length === 3, 'mở lại vẫn còn bệnh viện cũ, chọn thêm thì cộng dồn');
      await gui({ t: 'cf', v: { want: ['kh', 'tbmt', 'lamro'] } }); await xem('mh'); await pp.fill('#kw', 'găng tay\nbơm tiêm'); await xem('cd'); await pp.fill('#drive', 'https://script.google.com/macros/s/AKmau/exec'); await pp.click('#noidrive'); await pp.waitForTimeout(1500);
      ok(/Đã nối/.test(await pp.textContent('#d-bao')) && (await kho()).cf.noi === 'ca2', 'nối Google Drive'); await chup('cd');
      await pp.click('#ra'); s = await cho(240e3); nk(s); await xem('goi'); await pp.waitForTimeout(300); await chup('goi'); await xem('bv'); await chup('bv');
      const P = s.pk; console.log(Object.values(P).map(p => [p.no, p.t, p.st, p.note, p.hop].join(' | ')).join('\n'));
      ok(P.IB2600000001 && P.IB2600000001.t === 'tb' && P.IB2600000003.t === 'mo' && P.IB2600000004.t === 'kq' && P.PL2600000002.t === 'kh' && P.IB2600000006, 'rà ra đủ 4 bước của gói + kế hoạch');
      ok(!P.IB2600000005, 'bỏ qua gói cũ không có gì mới'); ok(P.IB2600000001.hop.join() === 'găng tay' && !P.IB2600000003.hop.length, 'đánh dấu gói khớp mặt hàng');
      ok(TIM.some(t => /vn0000000001\|investorCode\|es-plan/.test(t)), 'tìm theo mã chủ đầu tư, cả kế hoạch');
      ok(s.bv.find(h => h.n === D).st === 'chonten', 'tên khác trên muasamcong ⇒ hỏi chọn tên');
      const f = ls(DL).join('\n'); ok(f.includes('Ho so thau/' + A + '/IB2600000001 - Mua găng tay y tế năm 2026/'), 'thư mục theo bệnh viện / gói'); ok(/Làm rõ HSMT\.txt/.test(f), 'tải nội dung làm rõ');
      const lr = f.split('\n').find(x => /Làm rõ HSMT\.txt/.test(x)).split('  ')[0]; ok(/cỡ S, M, L/.test(fs.readFileSync(path.join(DL, lr), 'utf8')) && !/Mã TBMT/.test(fs.readFileSync(path.join(DL, lr), 'utf8')), 'nội dung làm rõ đúng, không lẫn phần khác');
      const dA = G.root.con[0].con.find(c => c.ten === A); ok(dA && dA.con.some(c => c.tep.some(t => t.b.length > 8e6)), 'Drive có đúng thư mục và tệp 9 MB');
    },
    async lai() {   // hôm sau: 1 bệnh viện đã rà, 1 bệnh viện chờ chọn tên
      const w = find(), dA = { n: A, p: 'Đồng Nai' };
      await gui({ t: 'themBV', ds: [dA, { n: B, p: 'Đồng Nai' }, { n: D, p: 'Đồng Nai' }] }); await gui({ t: 'cf', v: { drive: 'https://script.google.com/macros/s/AKmau/exec', noi: 'drive', want: ['tbmt', 'lamro'] } });
      await w.evaluate(([A, D, iA, iD]) => { Object.assign(BV.find(h => h.n === A), { code: iA[1], name: A, last: homNay() }); Object.assign(BV.find(h => h.n === D), { st: 'chonten', cand: [{ name: iD[0], code: iD[1], prov: 'Đồng Nai' }] });
        PK.IB2600000001 = { no: 'IB2600000001', t: 'tb', inv: A, name: 'Mua găng tay y tế năm 2026', sig: '00|notify-contractor-step-1-tbmt', st: 'xong', n: 2, note: '2 tệp', pub: homNay(), at: homNay() }; }, [A, D, iA, iD]);
      await gui({ t: 'xepTai', nos: ['IB2600000001'] }); await gui({ t: 'tai' }); s = await cho(60e3); await pp.waitForTimeout(500);
      await pp.locator('#bv .goiy button', { hasText: 'Bệnh viện Da liễu Đồng Nai' }).click(); TB[0].stepCode = 'notify-contractor-step-4-kqlcnt'; TB[0].publicDateKqlcnt = ngay(0); await gui({ t: 'cf', v: { tuTai: false } });
      const n0 = DRV.length; await pp.click('#ra'); s = await cho(200e3); nk(s);
      ok(s.pk.IB2600000001.t === 'kq' && s.pk.IB2600000001.st !== 'moi' && DRV.length > n0, 'gói có bước mới ⇒ tải lại'); ok(s.pk.IB2600000007 && s.pk.IB2600000007.st === 'moi' && s.pk.IB2600000007.no, 'chọn tên xong thì rà được, tắt tự tải ⇒ chỉ liệt kê');
      ok(!ls(DL).length, 'chọn chỉ Drive ⇒ không ghi xuống máy');
      const goc = G.root.con[0].con.find(c => c.ten === A).con.find(c => /IB2600000001/.test(c.ten)).tep.map(t => t.ten); ok(new Set(goc).size === goc.length, 'tải lại không sinh tệp trùng trên Drive');
      // tự rà theo giờ
      await gui({ t: 'cf', v: { auto: true, gio: 0 } }); await pp.evaluate(() => chrome.storage.local.get('bv')); await w.evaluate(() => { BV.forEach(h => { h.last = '2026-01-01'; }); return henGio(); }); await pp.waitForTimeout(500);
      s = await cho(200e3); ok(s.ngay && s.ngay.xong === 1 && s.bv.every(h => h.last !== '2026-01-01'), 'tự rà theo giờ hẹn, ghi nhận đã xong trong ngày');
      const n1 = TIM.length; await w.evaluate(() => henGio()); await pp.waitForTimeout(1500); ok(TIM.length === n1, 'không rà lặp trong cùng ngày'); await gui({ t: 'cf', v: { auto: false } });
      await xem('bv'); await pp.locator('#bv li', { hasText: B }).getByText('Bỏ').click(); await pp.waitForTimeout(400); ok((await kho()).bv.length === 2, 'bỏ theo dõi');
      await pp.fill('#tim', 'long khánh'); await pp.click('#timmsc'); await pp.waitForFunction(() => !/Đang tìm/.test(document.querySelector('#kqmsc').textContent), null, { timeout: 60e3 }); ok(/Long Khánh/.test(await pp.textContent('#kqmsc')), 'tìm tên trực tiếp trên muasamcong');
    },
    async so() {
      await xem('goi'); await pp.fill('#so', 'các gói: IB2600000003, IB2600000099 PL2600000002'); await pp.click('#themso'); s = await cho(200e3); nk(s); const P = s.pk;
      ok(P.IB2600000003.st === 'thieu' && P.IB2600000003.need.length === 1, 'chưa bật Agent ⇒ ghi còn thiếu tệp'); ok(P.IB2600000099.st === 'loi' && /Không tìm thấy/.test(P.IB2600000099.note), 'số không có ⇒ báo không tìm thấy'); ok(P.PL2600000002.st === 'xong', 'kế hoạch tải xong');
      ag = agent(); await gui({ t: 'tai' }); s = await cho(60e3); ok(s.pk.IB2600000003.st === 'xong' && AG.length && AG.every(o => /muasamcong/.test(o)), 'bật Agent ⇒ lấy nốt tệp thiếu');
      await gui({ t: 'xepTai', nos: ['IB2600000003', 'PL2600000002'] }); await gui({ t: 'tai' }); await pp.waitForTimeout(1500); await pp.click('#dung'); s = await cho(90e3); ok(/Đã dừng/.test(s.st.msg), 'nút Dừng');
      ok(!ctx.pages().some(p => /muasamcong/.test(p.url())), 'đóng cửa sổ tải khi xong');
    },
    async kq() {
      await xem('mh'); await pp.fill('#kw', 'kim luồn\ngăng tay'); await pp.fill('#tu', '2026-01-01'); await pp.fill('#den', '2026-06-30'); await pp.click('#taikq'); s = await cho(120e3); nk(s); await chup('mh');
      ok(KQ.length === 4 && /"keyWord":"kim luồn"/.test(KQ[0]) && /2026-01-01T/.test(KQ[0]) && /2026-06-30T/.test(KQ[1]), '2 từ khoá × 2 khoảng ngày'); ok(/8 dòng kết quả trong 4 tệp/.test(s.st.msg), 'đếm đúng dòng và tệp: ' + s.st.msg);
      ok(ls(DL).filter(f => /Ket qua trung thau/.test(f)).length === 4, '4 tệp Excel');
    },
    async mail() {   // thông báo trên máy + báo cáo email
      const w = find(), mo = () => w.evaluate(() => { TB_ = []; chrome.notifications.create = async o => { TB_.push(o); }; }); await w.evaluate(() => { self.TB_ = []; }); await mo();
      await gui({ t: 'themBV', ds: [{ n: A, p: 'Đồng Nai' }, { n: B, p: 'Đồng Nai' }, { n: 'Bệnh viện Mẫu', p: 'Tây Ninh' }] }); await gui({ t: 'cf', v: { want: ['tbmt'], kw: ['găng tay'], gio: 0 } });
      await w.evaluate(([iA, iB]) => { Object.assign(BV[0], { code: iA[1], name: iA[0] }); Object.assign(BV[1], { code: iB[1], name: iB[0] }); BV[2].st = 'chonten'; }, [iA, iB]);
      const den = f => pp.waitForFunction(f, null, { timeout: 8000 }).then(() => true, () => false);
      await xem('em'); await pp.waitForTimeout(500); await pp.click('#e-bat'); ok(await den(() => !document.querySelector('#e-bat').checked && /người nhận/.test(document.querySelector('#e-bao').textContent)), 'chưa nhập người nhận ⇒ không bật');
      await pp.fill('#e-to', 'dauthau@example.com, sai'); await pp.click('#e-gui'); ok(await den(() => /chưa đúng: sai/.test(document.querySelector('#e-bao').textContent)), 'địa chỉ sai ⇒ báo đúng địa chỉ');
      await pp.fill('#e-to', 'dauthau@example.com; kinhdoanh@example.com'); await pp.fill('#e-cc', 'truongphong@example.com'); await pp.click('#e-bat'); ok(await den(() => !document.querySelector('#e-bat').checked && /tài khoản Google/.test(document.querySelector('#e-bao').textContent)), 'chưa nối Google ⇒ không bật');
      await gui({ t: 'cf', v: { drive: 'https://script.google.com/macros/s/AKmau/exec', noi: 'ca2' } }); await pp.waitForTimeout(400); await pp.click('#e-bat'); await pp.waitForTimeout(700); s = await kho(); ok(s.cf.mail.bat && s.cf.auto && s.cf.mail.cc === 'truongphong@example.com', 'bật báo cáo ⇒ bật luôn tự rà');
      await pp.selectOption('#e-tinh', 'Đồng Nai'); await pp.waitForTimeout(500); ok(/2 bệnh viện/.test(await pp.textContent('#e-bv')) && await pp.isVisible('#e-them'), 'địa bàn Đồng Nai: 2 bệnh viện, gợi ý thêm');
      await w.evaluate(() => { henGio(); }); await pp.waitForTimeout(500); s = await cho(200e3); nk(s); const m = THU[0] || {};
      ok(THU.length === 1 && m.to === 'dauthau@example.com,kinhdoanh@example.com' && m.cc === 'truongphong@example.com', 'rà xong ⇒ tự gửi 1 email đúng người nhận, CC'); ok(/Báo cáo gói thầu ngày/.test(m.subject) && /IB2600000001/.test(m.htmlBody) && /IB2600000006/.test(m.htmlBody) && /khớp găng tay/.test(m.htmlBody) && /Công ty Minh Họa/.test(m.htmlBody) && /480\.000\.000 đồng/.test(m.htmlBody) && /drive\.google\.com/.test(m.htmlBody), 'nội dung: gói mới, kết quả, giá, mặt hàng, liên kết Drive');
      ok(!/Bệnh viện Mẫu/.test(m.htmlBody), 'bệnh viện ngoài địa bàn không vào báo cáo'); if (m.htmlBody) fs.writeFileSync(path.join(OUT, 'mail.html'), m.htmlBody);
      let tb = await w.evaluate(() => TB_); ok(tb.length === 1 && /gói thầu mới/.test(tb[0].title) && /Mời thầu 2, .*kết quả 1/.test(tb[0].message), 'thông báo trên máy: ' + tb.map(x => x.title + ' / ' + x.message).join(' | ').replace(/\n/g, ' / '));
      await w.evaluate(() => henGio()); await pp.waitForTimeout(1500); ok(THU.length === 1, 'cùng ngày không gửi lặp');
      await w.evaluate(() => { chrome.notifications.onClicked.dispatch('x'); }).catch(() => {}); await xem('em'); await pp.waitForTimeout(800); await chup('email');
      // hôm sau: gia hạn đóng thầu, gói đăng đã lâu nay hết hạn; chỉ nhận loại thay đổi
      TB[0].bidCloseDate = ngay(12); TB[0].notifyVersion = '01'; const xoa = () => w.evaluate(() => { ST.mail.d = '2026-01-01'; BV.forEach(h => { h.last = h.st === 'chonten' ? '' : homNay(); }); });
      const nhu = async (o, lap) => { await gui({ t: 'cf', v: { mail: Object.assign((await kho()).cf.mail, o) } }); await xoa(); await w.evaluate(async l => { if (l) { BV.forEach(h => { h.last = '2026-01-01'; }); await chrome.storage.local.remove('ngay'); } CF.khoa = CF.khoa; henGio(); }, lap); await pp.waitForTimeout(700); s = await cho(200e3); };
      G.xoaNho(); await nhu({ loai: ['sua'] }, true); ok(THU.length === 2 && /đóng thầu đổi từ/.test(THU[1].htmlBody) && !/IB2600000006/.test(THU[1].htmlBody), 'gia hạn ⇒ báo thời điểm cũ, mới; chỉ gồm loại đã chọn');
      G.xoaNho(); await nhu({ loai: ['tb'] }); ok(THU.length === 2 && /không gửi/.test(s.st.mail.kq), 'không có tin mới ⇒ không gửi'); await nhu({ rong: true }); ok(THU.length === 3 && /Không có gói thầu mới/.test(THU[2].htmlBody), 'chọn gửi cả khi không có tin ⇒ vẫn gửi');
      G.xoaNho(); CHAN = 'You do not have permission to call MailApp.sendEmail'; await mo(); await nhu({}); for (let i = 0; i < 4; i++) { await w.evaluate(() => henGio()); await pp.waitForTimeout(600); s = await cho(60e3); }
      tb = await w.evaluate(() => TB_); ok(THU.length === 3 && s.st.mail.lan === 3 && /chưa có quyền gửi email/.test(s.st.mail.kq) && tb.length === 1 && /Chưa gửi được/.test(tb[0].title), 'chưa cấp quyền ⇒ thử 3 lần rồi báo rõ'); CHAN = '';
      const han = (o, st, thu) => w.evaluate(([o, st, thu]) => { const a = CF.mail, b = ST.mail, t = (new Date().getDay() + thu + 7) % 7; CF.mail = Object.assign({}, a, { lich: 'tuan', thu: t, bd: homNay() }, o); ST.mail = st && { d: isoAdd(homNay(), st) }; const r = denHan(); CF.mail = a; ST.mail = b; return r; }, [o, st, thu]);
      ok(await han({}, 0, 0) && !await han({}, 0, 1) && !await han({}, 0, -1) && await han({}, -7, -1) && !await han({}, -1, -1) && await han({}, -7, 0), 'hằng tuần: đúng ngày, gửi bù khi máy tắt, không gửi sớm');
      const AP = () => ctx.pages().filter(p => /app\.html/.test(p.url())), so = AP().length; for (const p of AP()) await p.evaluate(() => xem('em')); await w.evaluate(() => moApp('#goi')); await pp.waitForTimeout(1500);   // có thể đang mở nhiều thẻ AFB: đúng 1 thẻ chuyển sang Gói thầu, không mở thêm
      ok(AP().length === so && (await Promise.all(AP().map(p => p.evaluate(() => !document.querySelector('#v-goi').hidden)))).filter(Boolean).length === 1, 'nhấp thông báo ⇒ mở danh sách gói thầu');
    },
    async that() {
      const t = setInterval(() => ctx.pages().filter(p => /muasamcong/.test(p.url())).forEach(p => p.screenshot({ path: path.join(OUT, 'live_' + Date.now() + '.png') }).catch(() => {})), 15000);
      if (process.env.SOI) ctx.on('page', g => { const w = x => console.log('    ' + new Date().toISOString().slice(14, 19) + ' ' + x); g.on('console', m => m.type() === 'error' && w('C ' + m.text().slice(0, 260))); g.on('pageerror', e => w('E ' + (e.stack || e.message).slice(0, 400))); g.on('response', r => /xhr|fetch/.test(r.request().resourceType()) && w(r.status() + ' ' + r.url().split('?')[0].slice(-90) + ' ' + (r.headers()['content-type'] || '') + ' ' + (r.headers()['content-length'] || ''))); });   // SOI=1: xem trang gọi gì
      await gui({ t: 'cf', v: { max: +(process.env.MAX || 2), lui: +(process.env.LUI || 30), tuTai: !process.env.LIET, noi: 'may' } });
      for (const n of (process.env.BV || '').split(';').filter(Boolean)) await gui({ t: 'themBV', ds: [{ n, p: '' }] });
      if (process.env.NO) { await gui({ t: 'themSo', v: process.env.NO }); await gui({ t: 'tai' }); s = await cho(15 * 60e3); nk(s); }
      if (process.env.BV) { await gui({ t: 'ra' }); s = await cho(20 * 60e3); nk(s); }
      clearInterval(t); console.log(JSON.stringify(s.bv, null, 1)); console.log(Object.values(s.pk).map(p => [p.no, p.t, p.pub, p.close, p.st, p.note, p.name].join(' | ')).join('\n')); await xem('goi'); await chup('that');
      if (!process.env.LIET) ok(Object.values(s.pk).some(p => p.n > 1), 'có gói tải được tệp');
      for (const f of ls(DL)) { const h = fs.readFileSync(path.join(DL, f.split('  ')[0])); if (/\.pdf/.test(f)) ok(h.subarray(0, 4).toString('latin1') === '%PDF', 'PDF đọc được: ' + f); if (/\.txt/.test(f)) console.log('— ' + f + '\n' + h.toString('utf8').slice(0, 1500)); }
    }
  };
  for (const c of CANH) { console.log('── ' + c); await canh[c](); }
  console.log(ls(DL).join('\n')); ok(!errs.length, 'không lỗi console ' + errs.join(' | '));
  await br.close().catch(() => {}); pr.kill(); if (ag) ag.close(); if (web) web.close();
  console.log(fails.length ? 'HỎNG: ' + fails.join('; ') : 'ĐẠT'); process.exit(fails.length ? 1 : 0);
})().catch(e => { console.log('✗', e); process.exit(1); });
