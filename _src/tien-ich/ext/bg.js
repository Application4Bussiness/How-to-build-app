/* AFB Tải hồ sơ thầu — phần chạy nền.
   Người dùng chọn bệnh viện (hoặc dán số gói, nhập mặt hàng) ⇒ tiện ích mở muasamcong trong 1 cửa sổ thu nhỏ, làm đúng các bước một người vẫn bấm:
   tìm gói của bệnh viện ⇒ mở từng gói ⇒ kế hoạch, thông báo, hồ sơ mời thầu, làm rõ, biên bản mở thầu, kết quả ⇒ lưu vào Tải xuống / Ho so thau
   và (nếu người dùng nối) Google Drive của chính họ, gửi báo cáo bằng email của chính họ. Không có máy chủ của AFB, không gửi dữ liệu cho bên thứ ba. */
importScripts('baocao.js');
const VER = chrome.runtime.getManifest().version;
const HOME = 'https://muasamcong.mof.gov.vn/';
const ROOT = 'Ho so thau';
const NGHI = 2500;                  // nghỉ giữa 2 gói để không dồn lệnh lên cổng đấu thầu
const FILE_MAX = 45 * 1024 * 1024, DRIVE_MAX = 34 * 1024 * 1024;
const MIME = { pdf: 'application/pdf', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', xls: 'application/vnd.ms-excel',
  doc: 'application/msword', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', zip: 'application/zip', rar: 'application/vnd.rar', txt: 'text/plain;charset=utf-8' };

/* ───────── dữ liệu (cất trong chrome.storage.local, app.html đọc) ───────── */
const CF0 = { auto: true, gio: 8, lui: 30, tuTai: true, khop: false, max: 40, want: null, noi: 'may', drive: '', khoa: '', show: false, kw: [], mail: MAIL0 };
let ST = { v: VER, busy: false, viec: '', msg: '', agent: false, job: '', log: [] };
let BV = [], PK = {}, CF = Object.assign({}, CF0), STOP = false;
/* BV: {k, n (tên chọn), p (tỉnh), name + code (tên, mã đúng trên muasamcong), last, moi, st: '' | chonten | loi, cand:[{name,code,prov}]}
   PK: {no, t: kh|tb|mo|kq, name, inv, prov, price, pub, close, win, sig, hop:[mặt hàng khớp], st: moi|cho|dang|xong|thieu|loi, note, n, dir, need, at} */
const sleep = ms => new Promise(r => setTimeout(r, ms));
function say(m) { ST.log.unshift(new Date().toLocaleTimeString('vi-VN', { hour12: false }) + ' ' + m); ST.log = ST.log.slice(0, 80); save(); }
function set(o) { Object.assign(ST, o); save(); }
let HEN = null;
const ghi = () => chrome.storage.local.set({ st: ST, bv: BV, pk: PK, cf: CF }).catch(() => {});
function save() {
  if (!HEN) HEN = setTimeout(() => { HEN = null; ghi(); }, 200);
  const cho = Object.values(PK).filter(x => x.st === 'cho').length;
  chrome.action.setBadgeText({ text: ST.busy ? '…' : cho ? String(cho) : '' }).catch(() => {});
  chrome.action.setBadgeBackgroundColor({ color: '#9A6122' }).catch(() => {});
}
const cfg = async () => CF;
const homNay = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
const isoAdd = (iso, d) => { const t = new Date(iso + 'T12:00:00Z'); t.setUTCDate(t.getUTCDate() + d); return t.toISOString().slice(0, 10); };
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, ' ').trim();

/* ───────── lưu tệp: máy + Google Drive của người dùng ───────── */
async function offs() {
  if (await chrome.offscreen.hasDocument()) return;
  await chrome.offscreen.createDocument({ url: 'luu.html', reasons: ['BLOBS'], justification: 'Lưu tệp hồ sơ thầu xuống thư mục Tải xuống' });
}
async function luuMay(path, b64, mime) {
  await offs();
  const r = await chrome.runtime.sendMessage({ to: 'luu', b64, mime });
  if (!r || !r.u) throw new Error('không dựng được tệp');
  try {
    const id = await chrome.downloads.download({ url: r.u, filename: ROOT + '/' + path, conflictAction: 'overwrite', saveAs: false });
    for (let i = 0; i < 480; i++) {
      const [d] = await chrome.downloads.search({ id });
      if (!d || d.state === 'complete') return;
      if (d.state === 'interrupted') throw new Error('Chrome không lưu được tệp (' + d.error + ')');
      await sleep(250);
    }
    throw new Error('Chrome lưu tệp quá lâu');
  } finally { chrome.runtime.sendMessage({ to: 'luu', bo: r.u }).catch(() => {}); }
}
async function goiDrive(body) {
  let last = '';
  for (let i = 0; i < 3; i++) {
    const ac = new AbortController(), to = setTimeout(() => ac.abort(), 240000);
    try {
      const r = await fetch(CF.drive, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ khoa: CF.khoa }, body)), credentials: 'omit', signal: ac.signal });
      const t = await r.text();
      try { return JSON.parse(t); } catch (e) { last = 'Google không trả lời đúng. Kiểm tra mục Người có quyền truy cập đã chọn Bất kỳ ai và mã đã được cấp quyền'; }
    } catch (e) { last = e.name === 'AbortError' ? 'Google trả lời quá lâu' : 'không gọi được Google'; }
    finally { clearTimeout(to); }
    if (body.lenh !== 'luu') break;
    await sleep(3000 * (i + 1));
  }
  return { ok: false, error: last };
}
async function luu(path, b64, mime) {
  const size = b64.length * 0.75, dr = CF.noi !== 'may' && CF.drive;
  if (size > FILE_MAX) throw new Error('tệp ' + Math.round(size / 1048576) + ' MB quá lớn, hãy tải trực tiếp trên trang gói');
  if (!dr || CF.noi === 'ca2' || size > DRIVE_MAX) await luuMay(path, b64, mime);
  if (dr && size <= DRIVE_MAX) { const r = await goiDrive({ lenh: 'luu', path, mime, b64 }); if (!r.ok) { if (CF.noi === 'drive') await luuMay(path, b64, mime); throw new Error('chưa lên được Drive: ' + r.error); } return r.dir; }
}
const txt64 = s => bufB64(new TextEncoder().encode('\ufeff' + s).buffer);

async function agentAlive() {
  for (const h of ['http://127.0.0.1:1234/', 'http://localhost:1234/']) {
    try { const ac = new AbortController(); setTimeout(() => ac.abort(), 2500); await fetch(h, { signal: ac.signal, credentials: 'omit' }); return true; } catch (e) {}
  }
  return false;
}

/* Lấy tệp qua VNeGP Agent đang chạy trên chính máy này. Chrome chặn trang web gọi vào localhost nên phần chạy nền gọi thay;
   Agent chỉ nhận yêu cầu từ muasamcong ⇒ đặt Origin / Referer cho riêng yêu cầu của tiện ích (tabId -1). */
const MSC = 'https://muasamcong.mof.gov.vn';
let RULE = false;
async function agentRule() {
  if (RULE) return true;
  try {
    await chrome.declarativeNetRequest.updateSessionRules({ removeRuleIds: [9001], addRules: [{ id: 9001, priority: 1,
      action: { type: 'modifyHeaders', requestHeaders: [{ header: 'origin', operation: 'set', value: MSC }, { header: 'referer', operation: 'set', value: MSC + '/' }] },
      condition: { regexFilter: '^https?://(localhost|127\\.0\\.0\\.1):1234/', tabIds: [chrome.tabs.TAB_ID_NONE] } }] });
    RULE = true;
  } catch (e) { say('! Không đặt được quy tắc Origin cho Agent: ' + e.message); }
  return RULE;
}
function bufB64(buf) {
  const u = new Uint8Array(buf); let s = '';
  for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000));
  return btoa(s);
}
async function agentParse(r) {
  const ct = r.headers.get('content-type') || '', cd = r.headers.get('content-disposition') || '';
  const buf = await r.arrayBuffer();
  if (/json/i.test(ct) || new Uint8Array(buf.slice(0, 1))[0] === 123) {
    try {
      const j = JSON.parse(new TextDecoder().decode(buf)), res = j && typeof j.result === 'object' ? j.result : {};
      for (const k of ['data', 'content', 'file', 'base64', 'fileContent']) { const v = (j || {})[k] || res[k]; if (typeof v === 'string' && v.length > 100) return { b64: v.replace(/^data:[^,]*,/, ''), type: '' }; }
      return { err: 'Agent trả lời: ' + JSON.stringify(j).slice(0, 160) };
    } catch (e) {}
  }
  if (buf.byteLength < 100) return { err: 'Agent trả về dữ liệu rỗng' };
  let name = ''; try { name = decodeURIComponent((cd.match(/filename\*?=(?:UTF-8'')?"?([^";]+)/i) || [])[1] || ''); } catch (e) {}
  return { b64: bufB64(buf), type: ct.split(';')[0], name };
}
async function agentGet(fid) {
  await agentRule();
  let last = '';
  for (const h of ['http://127.0.0.1:1234', 'http://localhost:1234']) {
    const ac = new AbortController(), to = setTimeout(() => ac.abort(), 180000);
    try {
      const r = await fetch(h + '/api/download/file/browser/public?fileId=' + encodeURIComponent(fid), { credentials: 'omit', signal: ac.signal });
      if (!r.ok) { last = 'Agent trả lỗi HTTP ' + r.status; continue; }
      const a = await agentParse(r);
      if (a.b64) return a;
      last = a.err;
    } catch (e) { last = 'Agent không trả lời (' + e.message + ')'; }
    finally { clearTimeout(to); }
  }
  if (TAB) {   // dự phòng: để chính trang muasamcong gọi (Chrome cũ / máy đã cho phép truy cập mạng cục bộ)
    const a = await P('agent', fid).catch(e => ({ err: e.message }));
    if (a && a.b64) return a;
    if (a && a.err && !/Failed to fetch|không trả lời/i.test(last)) last += ' · trang: ' + a.err;
  }
  return { err: last || 'không có dữ liệu' };
}

let WIN = null, TAB = null, KEEP = null;
function tabDone(tabId, ms) {
  return new Promise(res => {
    let fin = false;
    const end = ok => { if (fin) return; fin = true; chrome.tabs.onUpdated.removeListener(fn); clearTimeout(to); res(ok); };
    const fn = (id, ch, tab) => { if (id === tabId && ch.status === 'complete') end(true); };
    const to = setTimeout(() => end(false), ms || 90000);
    chrome.tabs.onUpdated.addListener(fn);
    chrome.tabs.get(tabId).then(t => { if (t.status === 'complete' && t.url && t.url.startsWith('https://muasamcong')) end(true); }).catch(() => end(false));
  });
}
async function P(fn, ...args) {   // gọi window.__afb.<fn>(...args) trong trang
  const [r] = await chrome.scripting.executeScript({ target: { tabId: TAB }, world: 'MAIN', func: (f, a) => {
    const W = window.__afb; if (!W) return { __nohook: 1 };
    return Promise.resolve(W[f].apply(W, a)).then(x => x === undefined ? null : x, e => ({ __err: String(e && e.message || e) }));
  }, args: [fn, args] });
  const v = r && r.result;
  if (v && v.__nohook) throw new Error('Trang muasamcong chưa sẵn sàng');
  if (v && v.__err) throw new Error(v.__err);
  return v;
}
async function nav(url) {
  await chrome.tabs.update(TAB, { url });
  await sleep(400);
  const ok = await tabDone(TAB, 90000);
  if (!ok) say('Trang tải chậm: ' + url.slice(0, 80));
  for (let i = 0; i < 20; i++) { try { await P('info'); return; } catch (e) { await sleep(500); } }
  throw new Error('Không mở được trang muasamcong');
}
async function openWin() {
  if (TAB) { try { await chrome.tabs.get(TAB); return; } catch (e) { TAB = WIN = null; } }
  const c = await cfg();
  const w = await chrome.windows.create(Object.assign({ url: HOME, focused: false }, c.show ? { width: 1280, height: 860, state: 'normal' } : { state: 'minimized' }));
  WIN = w.id; TAB = w.tabs[0].id;
  chrome.storage.session.set({ win: WIN }).catch(() => {});
  await tabDone(TAB, 90000);
  await chrome.scripting.executeScript({ target: { tabId: TAB }, world: 'MAIN', func: () => { sessionStorage.setItem('afbbot', '1'); } });
  await nav(HOME);
  KEEP = setInterval(() => chrome.runtime.getPlatformInfo(), 20000);   // giữ phần chạy nền không bị tắt giữa chừng
}
async function closeWin() {
  if (KEEP) { clearInterval(KEEP); KEEP = null; }
  if (WIN) { try { await chrome.windows.remove(WIN); } catch (e) {} }
  WIN = TAB = null;
}
chrome.windows.onRemoved.addListener(id => { if (id === WIN) { WIN = TAB = null; } });

/* tải xuống thật lọt ra ngoài (trang chuyển hướng tải) trong lúc đang làm ⇒ huỷ, lấy lại bằng trang */
const LEAK = [];
chrome.downloads.onCreated.addListener(d => {
  if (!TAB || !ST.busy) return;
  const u = d.finalUrl || d.url || '', ref = d.referrer || '';
  if (!/muasamcong\.mof\.gov\.vn/.test(u + ' ' + ref)) return;
  chrome.downloads.cancel(d.id).then(() => chrome.downloads.erase({ id: d.id })).catch(() => {});
  LEAK.push({ url: u, name: (d.filename || '').split(/[\\/]/).pop(), t: Date.now() });
});
async function leak(t0) {
  const L = LEAK.filter(x => x.t >= t0).pop(); if (!L) return null;
  const r = await P('fetchB64', L.url).catch(() => null);
  return r && r.b64 ? { b64: r.b64, name: L.name, type: r.type } : null;
}

const safe = (s, n = 150) => String(s || '').replace(/[\\/:*?"<>|\r\n\t]+/g, ' ').trim().slice(0, n) || 'file';
const extOf = n => ((String(n).match(/\.([a-z0-9]{2,5})$/i) || [])[1] || '').toLowerCase();
const vnTime = s => { const m = String(s || '').match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/); return m ? m[3] + '/' + m[2] + '/' + m[1] + (m[4] ? ' ' + m[4] + ':' + m[5] : '') : ''; };
function docName(no, label, ext, used) { let base = safe(no + ' - ' + (/[\p{L}\d]/u.test(label || '') ? label : 'Tài liệu'), 80), nm = base + (ext ? '.' + ext : ''), k = 2; while (used.has(nm)) nm = base + ' (' + (k++) + ')' + (ext ? '.' + ext : ''); used.add(nm); return nm; }
function docType(sec, label, fname) {
  const t = (label + ' ' + fname).toLowerCase();
  if (sec === 'kq') {
    if (/quyết định|quyet dinh|qđ|qd/.test(t)) return 'Quyết định phê duyệt KQLCNT';
    if (/báo cáo|bao cao|đánh giá|danh gia/.test(t)) return 'Báo cáo đánh giá tổng hợp E-HSDT';
    if (/nhà thầu|nha.?thau/.test(t)) return 'Danh sách nhà thầu';
    if (/hàng hóa|hàng hoá|hang.?hoa/.test(t)) return 'Danh sách hàng hóa';
  }
  if (sec === 'tbmt' && /quyết định|quyet dinh/.test(t)) return 'Quyết định phê duyệt HSMT';
  if (sec === 'kh' && /quyết định|quyet dinh/.test(t)) return 'Quyết định phê duyệt KHLCNT';
  if (sec === 'mo') return /nhà thầu|nha.?thau/.test(t) ? 'Nhà thầu tham dự' : 'Biên bản mở thầu';
  return label || (sec === 'kq' ? 'Tài liệu kết quả' : sec === 'kh' ? 'Tài liệu KHLCNT' : 'Tài liệu TBMT');
}
function wants(c, ...keys) { const W = (c.job.info || {}).want; return !W || !W.length || keys.some(k => W.indexOf(k) >= 0); }
function keyOf(sec, type, prefix) {
  if (/^Danh sách nhà thầu/.test(type)) return ['nt'];
  if (/^Danh sách hàng hóa/.test(type)) return ['hh'];
  if (/^(Quyết định|Báo cáo)/.test(type)) return sec === 'kh' ? ['qd', 'kh'] : ['qd'];
  if (prefix === 'HSMT') return ['hsmt'];
  if (sec === 'mo') return ['mo'];
  return [sec === 'kq' ? 'kq' : sec];
}
function pkgRow(r) {
  const o = {}, dur = [];
  r.forEach(v => {
    if (!o['Giá gói thầu'] && /^\d{1,3}(\.\d{3}){2,}$/.test(v)) o['Giá gói thầu'] = v;
    else if (!o['Hình thức LCNT'] && /^(Đấu thầu|Chào hàng|Chỉ định|Mua sắm trực tiếp|Tự thực hiện|Đàm phán|Lựa chọn nhà thầu trong trường hợp đặc biệt)/i.test(v)) o['Hình thức LCNT'] = v;
    else if (!o['Phương thức LCNT'] && /^(Một|Hai) giai đoạn|túi hồ sơ/i.test(v)) o['Phương thức LCNT'] = v;
    else if (!o['Loại hợp đồng'] && /^(Trọn gói|Đơn giá|Theo thời gian|Theo chi phí|Theo kết quả|Hỗn hợp)/i.test(v)) o['Loại hợp đồng'] = v;
    else if (/^\d+([.,]\d+)?\s*(tháng|ngày|năm|tuần)$/i.test(v)) dur.push(v);
    else if (!o['Chi tiết nguồn vốn'] && /(nguồn|vốn|ngân sách|quỹ|thu sự nghiệp)/i.test(v) && v.length > 12) o['Chi tiết nguồn vốn'] = v;
  });
  if (dur.length) o['Thời gian thực hiện gói thầu'] = dur[dur.length - 1];
  return o;
}
const KNOWN = ['Mã TBMT', 'Ngày đăng tải', 'Mã KHLCNT', 'Tên KHLCNT', 'Phân loại KHLCNT', 'Tên dự toán mua sắm', 'Tên gói thầu', 'Bên mời thầu', 'Chủ đầu tư', 'Chi tiết nguồn vốn',
  'Lĩnh vực', 'Hình thức lựa chọn nhà thầu', 'Loại hợp đồng', 'Trong nước/ Quốc tế', 'Phương thức lựa chọn nhà thầu', 'Thời gian thực hiện hợp đồng', 'Thời gian thực hiện gói thầu',
  'Gói thầu có nhiều phần/lô', 'Số lượng phần (lô)', 'Hình thức dự thầu', 'Địa điểm thực hiện gói thầu', 'Thời điểm đóng thầu', 'Thời điểm mở thầu', 'Hiệu lực hồ sơ dự thầu',
  'Số tiền bảo đảm dự thầu', 'Số quyết định phê duyệt', 'Ngày phê duyệt', 'Cơ quan ban hành quyết định', 'Số lượng gói thầu', 'Dự toán mua sắm', 'Giá gói thầu', 'Giá dự toán',
  'Thời gian đăng tải', 'Trạng thái đăng tải', 'Tổng số nhà thầu tham dự', 'Thời điểm hoàn thành mở thầu', 'Tên chủ đầu tư', 'Hình thức LCNT', 'Giá trúng thầu', 'Nhà thầu trúng thầu', 'Tên nhà thầu trúng thầu', 'Ngày phê duyệt kết quả'];

async function addFile(c, f, sec, type, extDef) {
  const ext = extOf(f.name) || extDef || (/pdf/.test(f.type || '') ? 'pdf' : /sheet|excel/.test(f.type || '') ? 'xlsx' : '');
  const name = docName(c.no, type, ext, c.used);
  c.files.push({ name, b64: f.b64, sec, type, mime: MIME[ext] || f.type || 'application/octet-stream' });
  say('  ⬇ ' + name + ' (' + Math.round(f.b64.length * 0.75 / 1024) + ' KB)');
}
async function attachments(c, sec, prefix) {
  const list = await P('attachList') || [];
  for (const it of list) {
    const orig = safe(it.orig);
    if (!orig || c.seenF.has(orig)) continue; c.seenF.add(orig);
    const label = it.label || orig.replace(/\.[a-z0-9]+$/i, '');
    const type = (prefix ? prefix + ' - ' : '') + docType(sec, label, orig);
    if (!wants(c, ...keyOf(sec, type, prefix))) continue;
    const t0 = Date.now(), r = await P('attachClick', it.i) || {};
    if (r.file && r.file.b64) { await addFile(c, Object.assign({ name: orig }, r.file), sec, type); continue; }
    const lk = await leak(t0); if (lk) { await addFile(c, Object.assign({ name: orig }, lk), sec, type); continue; }
    if (c.agent && r.fid) {
      const a = await agentGet(r.fid);
      if (a && a.b64) { await addFile(c, { name: orig, b64: a.b64, type: a.type }, sec, type); continue; }
      say('  ! Agent: ' + ((a && a.err) || 'không có dữ liệu') + ' — ' + orig);
    }
    c.agentFiles.push({ name: orig, fileId: r.fid || '', tab: sec, type });
    c.docs.push({ sec, docType: type, name: orig, agent: true });
    say('  · ' + type + ' (' + orig + ') — cần Agent');
  }
}
async function excels(c, sec, fixType) {
  if (sec === 'mo' ? !wants(c, 'mo') : !wants(c, 'nt', 'hh')) return;
  const n = await P('excelCount') || 0;
  for (let k = 0; k < n; k++) {
    let r = await P('excelClick', k, 45000) || {};
    if (!r.b64) { const lk = await leak(r.t0 || Date.now() - 46000); if (lk) r = Object.assign(r, lk); }
    if (!r.b64) { await P('closePopups'); await sleep(3000); r = await P('excelClick', k, 75000) || {}; }
    if (!r.b64) { say('  · Xuất Excel #' + (k + 1) + ': không ra file'); c.miss = (c.miss || 0) + 1; continue; }
    const type = fixType || docType(sec, r.label || '', r.name || '');
    if (!wants(c, ...keyOf(sec, type, ''))) continue;
    await addFile(c, r, sec, type, 'xlsx');
  }
}
async function pagePdf(c, sec, type, src) {
  if (!wants(c, sec)) return true;
  const t0 = Date.now();
  let r = await P('pdfButton', src, c.chaogia ? 9000 : 60000) || {};
  if (r.none) return false;
  if (!r.b64) { const lk = await leak(t0); if (lk) r = lk; }
  if (!r.b64 || r.b64.length < 2000 || !r.b64.startsWith('JVBER')) { say('  · "' + (r.label || type) + '": chưa lấy được file PDF'); return false; }
  await addFile(c, { name: 'x.pdf', b64: r.b64 }, sec, type);
  return true;
}
async function ensureValues(url, re, tabs) {
  for (let i = 0; i < 2; i++) {
    for (const t of tabs) await P('clickTab', t);
    if (await P('waitValues', re, 40000)) return true;
    if (i) break;
    say('  · trang chậm — tải lại');
    await nav(url); await sleep(3000); await P('closePopups');
  }
  return false;
}

/* gõ số ⇒ chờ kết quả tìm kiếm (trang có thể chuyển trang) ⇒ { hit, url } | { none } */
const Pq = (fn, ...a) => P(fn, ...a).catch(() => null);    // lệnh bị cắt vì trang đang chuyển ⇒ null, hỏi lại
async function search(no, plan) {
  const r = await search1(no, plan);
  if (!r.none || plan) return r;
  // không thấy ⇒ tìm lại bỏ mọi bộ lọc (gói kết quả nhập ngoài hệ thống)
  say('  · ' + no + ' không thấy ⇒ tìm lại bỏ mọi bộ lọc');
  await nav(HOME); await Pq('setAll', true);
  try {
    const r2 = await search1(no, plan, true);
    if (r2.none) say('  · bỏ mọi bộ lọc vẫn không thấy (' + JSON.stringify(await Pq('srchDbg')).slice(0, 900) + ')');
    return r2;
  } finally { await Pq('setAll', false); }
}
async function search1(no, plan, all) {
  if (!all) await nav(HOME);
  const pr = await P('prepSearch', plan);
  if (!pr || pr.err) throw new Error((pr && pr.err) || 'Trang chủ muasamcong chưa sẵn sàng');
  for (let i = 0; i < 3; i++) {
    await sleep(1500 + i * 2500);
    for (let k = 0; k < 2; k++) {
      const t = await Pq('typeSearch', no, k === 1, !!all);
      if (!t || !t.ok) { if (k === 0 && t && t.err) throw new Error(t.err); continue; }
      const T = Date.now();
      while (Date.now() - T < (k ? 15000 : 20000)) {
        await sleep(700);
        const r = await Pq('srchFind', no);
        if (r && (r.none || r.url)) return r;
        if (r && r.wait && Date.now() - T > 14000) break;
      }
    }
    say('  · tìm ' + no + ' chưa ra (' + JSON.stringify(await Pq('srchDbg')).slice(0, 300) + ')');
    await nav(HOME); if (all) await Pq('setAll', true); await Pq('prepSearch', plan);
  }
  throw new Error('Trang tìm kiếm muasamcong không phản hồi (thử 3 lần)');
}

async function doJob(it, agent, want) {
  const job = { no: it.no, info: { want } };
  const bare = job.no.toUpperCase().replace(/-\d+$/, ''), plan = /^PL/.test(bare);
  set({ job: job.no }); say('▶ ' + job.no);
  const s = await search(bare, plan);
  if (s.none || !s.url) throw new Error('Không tìm thấy số ' + job.no + ' trên muasamcong');
  const hit = s.hit || {}, one = v => Array.isArray(v) ? v[0] : (v || ''), loc = (hit.locations || [])[0] || {};
  const pk = { url: s.url, plan, investor: one(hit.investorName) || one(hit.procuringEntityName) || '', bidName: plan ? (hit.name || one(hit.bidName)) : one(hit.bidName),
    planNo: one(hit.planNo), planName: one(hit.planName) || (plan ? hit.name || '' : ''), prov: loc.provName || loc.provinceName || '', posted: vnTime(one(hit.publicDate)), close: vnTime(hit.bidCloseDate), price: hit.investTotal || '' };
  await nav(pk.url);
  const c = { job, no: bare, files: [], docs: [], agentFiles: [], used: new Set(), seenF: new Set(), agent };
  const info = { url: pk.url, investor: pk.investor, bidName: pk.bidName, planNo: pk.planNo, planName: pk.planName, prov: pk.prov, posted: pk.posted, fields: {}, kqFields: {} };
  if (plan) {
    if (!(await ensureValues(pk.url, 'PL\\d{8}', []))) say('  · KHLCNT chưa hiện số liệu');
    await P('closePopups');
    info.fields = await P('readFields', KNOWN) || {};
    const F = info.fields, PK = F._pkgs || [], P0 = pkgRow(PK[0] || []); delete F._pkgs;
    info.pkgs = PK.length;
    const put = (k, v) => { if (v && !F[k]) F[k] = v; };
    put('Giá gói thầu', F['Dự toán mua sắm'] || pk.price); put('Ngày đăng tải', pk.posted || F['Thời gian đăng tải']);
    put('Chi tiết nguồn vốn', P0['Chi tiết nguồn vốn']); put('Hình thức lựa chọn nhà thầu', P0['Hình thức LCNT']); put('Phương thức lựa chọn nhà thầu', P0['Phương thức LCNT']);
    put('Loại hợp đồng', P0['Loại hợp đồng']); put('Thời gian thực hiện gói thầu', P0['Thời gian thực hiện gói thầu']);
    info.planNo = F['Mã KHLCNT'] || info.planNo || bare;
    info.planName = F['Tên KHLCNT'] || F['Tên dự toán mua sắm'] || F['Tên dự án'] || info.planName;
    await pagePdf(c, 'kh', 'Kế hoạch lựa chọn nhà thầu', '^Tải\\s*(KHLCNT|KH\\s*LCNT|kế hoạch)');
    await attachments(c, 'kh', '');
    await excels(c, 'kh');
  } else {
    if (!(await ensureValues(pk.url, 'IB\\d{8}', ['Thông báo mời thầu', 'Thông tin chung']))) say('  · Thông tin chung chưa hiện số TBMT');
    await sleep(800); await P('closePopups');
    info.fields = await P('readFields', KNOWN) || {}; delete info.fields._pkgs;
    const put = (k, v) => { if (v && !info.fields[k]) info.fields[k] = v; };
    put('Ngày đăng tải', pk.posted); put('Thời điểm đóng thầu', pk.close);
    if (!info.planNo) info.planNo = info.fields['Mã KHLCNT'] || '';
    // gói chào giá trực tuyến rút gọn: nút Tải TBMT của muasamcong không ra tệp ⇒ lưu nội dung thông báo dạng chữ
    c.chaogia = /bidForm=CGTT/i.test(pk.url);
    if (!(await pagePdf(c, 'tbmt', 'Thông báo mời thầu', '^Tải\\s*(TBMT|thông báo)')) && wants(c, 'tbmt')) {
      const chu = gonChu(await P('chuTrang').catch(() => ''));
      if (chu.length > 200) { c.files.push({ name: docName(c.no, 'Thông báo mời thầu', 'txt', c.used), b64: txt64('Thông báo mời thầu\r\n\r\n' + chu + '\r\n'), sec: 'tbmt', type: 'Thông báo mời thầu', mime: MIME.txt }); say('  ⬇ Thông báo mời thầu (dạng chữ)'); }
    }
    await attachments(c, 'tbmt', '');
    if (wants(c, 'hsmt') && await P('clickTab', 'Hồ sơ mời thầu')) {
      if (!(await P('waitTdFile', 20000))) say('  · tab HSMT chưa hiện file');
      await attachments(c, 'tbmt', 'HSMT');
    }
    if (wants(c, 'lamro')) for (const t of ['Làm rõ HSMT', 'Hội nghị tiền đấu thầu', 'Kiến nghị']) await lamRo(c, t);
    if (wants(c, 'mo') && await P('clickTab', 'Biên bản mở thầu')) {
      await P('waitText', 'Tổng số nhà thầu|Thông tin nhà thầu|Xuất Excel', 25000); await sleep(1200); await P('closePopups');
      info.moFields = await P('readFields', KNOWN) || {}; delete info.moFields._pkgs;
      const nT = parseInt(String(info.moFields['Tổng số nhà thầu tham dự'] || '').replace(/\D/g, ''), 10);
      if (!(await pagePdf(c, 'mo', 'Biên bản mở thầu', '^Tải\\s*(biên bản|BBMT)'))) {
        await attachments(c, 'mo', '');
        if (!c.agentFiles.some(a => a.tab === 'mo') && !c.files.some(f => f.sec === 'mo' && /\.pdf$/i.test(f.name))) {
          const b = await P('bbmt') || {};
          if (b.file && b.file.b64) await addFile(c, Object.assign({ name: 'x.pdf' }, b.file), 'mo', 'Biên bản mở thầu');
          else if (b.fid) {
            const a = agent ? await agentGet(b.fid) : null;
            if (a && a.b64) await addFile(c, { name: 'x.pdf', b64: a.b64 }, 'mo', 'Biên bản mở thầu');
            else { c.agentFiles.push({ name: 'Biên bản mở thầu.pdf', fileId: b.fid, tab: 'mo', type: 'Biên bản mở thầu' }); c.docs.push({ sec: 'mo', docType: 'Biên bản mở thầu', name: 'Biên bản mở thầu.pdf', agent: true }); }
          }
        }
      }
      await excels(c, 'mo', (nT ? nT + ' ' : '') + 'Nhà thầu tham dự');
    }
    if (await P('clickTab', 'Kết quả lựa chọn nhà thầu')) {
      await P('waitText', 'Xuất Excel|Quyết định phê duyệt|Nhà thầu trúng', 25000); await sleep(1200); await P('closePopups');
      info.kqFields = await P('readFields', KNOWN) || {}; delete info.kqFields._pkgs;
      await pagePdf(c, 'kq', 'Kết quả lựa chọn nhà thầu', '^Tải\\s*(KQLCNT|KQ\\s*LCNT|kết quả)');
      await attachments(c, 'kq', '');
      await excels(c, 'kq');
    }
  }
  // trang "kết quả nhập ngoài hệ thống" chỉ có 1 trang = kết quả ⇒ tài liệu phần TBMT là của kết quả
  if (/type=es-bide-contractor-input-result-other/.test(pk.url)) {
    const kqT = t => /^Quyết định phê duyệt/.test(t) ? 'Quyết định phê duyệt KQLCNT' : t;
    [c.files, c.agentFiles, c.docs].forEach(L => (L || []).forEach(x => { if (x.sec === 'tbmt' || x.tab === 'tbmt') { if (x.sec) x.sec = 'kq'; if (x.tab) x.tab = 'kq'; if (x.type) x.type = kqT(x.type); if (x.docType) x.docType = kqT(x.docType); } }));
    if (!Object.keys(info.kqFields || {}).length) info.kqFields = info.fields;
  }
  await finishJob(it, c, info);
}
/* thẻ Làm rõ HSMT / Hội nghị tiền đấu thầu / Kiến nghị: chữ trên thẻ + tệp đính kèm */
const gonChu = s => String(s || '').split(/\r?\n/).filter(x => x.trim() && !/^\d{1,2}:\d{2}:\d{2}( [AP]M)?$/.test(x.trim())).join('\r\n');   // bỏ dòng đồng hồ của trang
async function lamRo(c, the) {
  await P('nenChu');
  if (!(await P('clickTab', the))) return;
  await sleep(1800);
  const chu = gonChu(await P('chuMoi') || '');
  if (chu.length > 60 && !(chu.length < 220 && /(không|chưa) có (nội dung|dữ liệu|thông tin|yêu cầu)/i.test(chu))) {
    c.files.push({ name: docName(c.no, the, 'txt', c.used), b64: txt64(the + '\r\n\r\n' + chu), sec: 'lamro', type: the, mime: MIME.txt }); say('  ⬇ ' + the);
  }
  await attachments(c, 'lamro', the);
}

/* lưu tệp của gói + tờ thông tin gói */
async function finishJob(it, c, info) {
  const ten = info.bidName || it.name || '', inv = info.investor || it.inv || 'Khac';
  const dir = safe(inv, 50).replace(/[. ]+$/, '') + '/' + safe(it.no + (ten ? ' - ' + ten : ''), 60).replace(/[. ]+$/, '');
  let n = 0; const loi = [];
  for (const f of c.files) {
    try { it.dr = await luu(dir + '/' + f.name, f.b64, f.mime) || it.dr || ''; n++; } catch (e) { loi.push(e.message); say('  ! ' + f.name + ': ' + e.message); }
    f.b64 = '';
  }
  const need = c.agentFiles.map(a => ({ name: docName(c.no, a.type, extOf(a.name), c.used), fileId: a.fileId }));
  const F = Object.assign({}, info.kqFields, info.moFields, info.fields), L = ['Số gói\t' + it.no, 'Chủ đầu tư\t' + inv, 'Tên gói\t' + ten, 'Trang gói\t' + info.url, ''];
  Object.keys(F).forEach(k => { if (typeof F[k] === 'string') L.push(k + '\t' + F[k].replace(/\s+/g, ' ')); });
  if (need.length) L.push('', 'Tệp cần VNeGP Agent mới tải được', ...need.map(x => '- ' + x.name));
  await luu(dir + '/' + it.no + ' - Thông tin gói.txt', txt64(L.join('\r\n')), MIME.txt).catch(e => loi.push(e.message));
  const thieu = loi.length + (c.miss || 0);
  Object.assign(it, { n, dir, need, url: info.url, name: ten.slice(0, 300), inv, prov: it.prov || info.prov || '', pub: it.pub || info.posted || '', st: need.length || thieu ? 'thieu' : n ? 'xong' : 'loi',
    note: n + ' tệp' + (need.length ? ', còn ' + need.length + ' tệp cần VNeGP Agent' : '') + (thieu ? ', ' + thieu + ' tệp lỗi' + (loi[0] ? ' (' + loi[0] + ')' : '') : '') + (!n && !need.length ? ', không thấy tài liệu nào' : '') });
  say('✓ ' + it.no + ': ' + it.note);
}

/* tệp còn thiếu của gói đã tải trước, nay máy đã bật VNeGP Agent */
async function layNot(it) {
  const con = [];
  for (const f of it.need || []) {
    if (STOP) { con.push(f); continue; }
    const a = f.fileId ? await agentGet(f.fileId) : { err: 'chưa có mã tệp' };
    try { if (!a.b64) throw new Error(a.err); await luu(it.dir + '/' + f.name, a.b64, MIME[extOf(f.name)] || a.type); it.n++; say('  ⬇ ' + f.name); }
    catch (e) { con.push(f); say('  ! ' + f.name + ': ' + e.message); }
  }
  it.need = con; it.st = con.length ? 'thieu' : 'xong';
  it.note = it.n + ' tệp' + (con.length ? ', còn ' + con.length + ' tệp cần VNeGP Agent' : ''); save();
}

/* ───────── chạy: mỗi lúc 1 việc ───────── */
let RUN = null;
function start(viec, fn) {
  if (RUN) return false;
  STOP = false;
  const alive = setInterval(() => chrome.runtime.getPlatformInfo(), 20000);
  set({ busy: true, viec });
  RUN = fn().catch(e => { say('✗ ' + e.message); ST.msg = e.message; }).finally(async () => {
    await closeWin(); clearInterval(alive); RUN = null; set({ busy: false, viec: '', job: '' }); await ghi();
  });
  return true;
}
async function taiGoi() {
  const agent = await agentAlive(), P0 = () => Object.values(PK);
  set({ agent, viec: 'tai', msg: 'Đang tải hồ sơ' });
  if (agent) for (const it of P0().filter(x => x.need && x.need.length && x.st !== 'cho')) { if (STOP) break; set({ job: it.no }); await layNot(it); }
  let it, k = 0, ok = 0;
  while (!STOP && k < CF.max && (it = P0().filter(x => x.st === 'cho').sort((a, b) => (b.tay || 0) - (a.tay || 0) || String(b.pub).localeCompare(String(a.pub)))[0])) {
    if (k++) await sleep(NGHI);
    it.st = 'dang'; it.note = ''; save();
    try { await openWin(); await doJob(it, agent, CF.want); ok++; }
    catch (e) {
      it.st = 'loi'; it.note = e.message; say('✗ ' + it.no + ': ' + e.message);
      if (/chưa sẵn sàng|Không mở được|error page|No tab|tab/i.test(e.message)) await closeWin();
    }
    save();
  }
  const con = P0().filter(x => x.st === 'cho').length;
  set({ msg: (STOP ? 'Đã dừng. ' : 'Tải xong. ') + ok + ' gói' + (con ? ', còn ' + con + ' gói chờ tải' : '') });
}

/* ───────── rà theo bệnh viện ───────── */
const SIZE = 50, TRANG = 6;
/* q = {kh, word, fields, page} ⇒ {total, rows} */
async function timTin(q) {
  const body = JSON.stringify([{ pageSize: SIZE, pageNumber: String(q.page || 0), query: [{ index: 'es-contractor-selection', keyWord: q.word, matchType: 'all-1', matchFields: q.fields,
    filters: [{ fieldName: 'type', searchType: 'in', fieldValues: [q.kh ? 'es-plan-project-p' : 'es-notify-contractor'] }] }] }]);
  let loi = 'muasamcong không phản hồi';
  for (let i = 0; i < 3 && !STOP; i++) {
    try {
      await openWin(); await nav(HOME);
      const pr = await P('prepSearch', false); if (!pr || pr.err) throw new Error((pr && pr.err) || 'Trang chủ muasamcong chưa sẵn sàng');
      await sleep(1200 + i * 2000); await P('setTim', body);
      for (const nut of [false, true]) {
        await Pq('typeSearch', q.word.slice(0, 60), nut, false);
        for (const T = Date.now(); Date.now() - T < (nut ? 20000 : 12000);) {
          await sleep(500);
          const r = await Pq('timFind');
          if (r && r.err) throw new Error(r.err);
          if (r) { await Pq('setTim', ''); return r; }
        }
      }
    } catch (e) { loi = e.message; if (/chưa sẵn sàng|Không mở được|error page|No tab|tab/i.test(loi)) await closeWin(); }
    await Pq('setTim', ''); await sleep(2500 * (i + 1));
  }
  throw new Error(STOP ? 'Đã dừng' : loi);
}
const truong = kh => kh ? ['investorName', 'procuringEntityName'] : ['investorName'];
/* gợi ý tên chủ đầu tư giống nhất với chữ đã nhập, chỉ lấy đơn vị y tế */
const laYTe = n => /\b(benh vien|y te|vien|phong kham|suc khoe|kiem soat benh tat|dieu duong|phuc hoi chuc nang|truyen mau|y khoa|y duoc)\b/.test(norm(n)) && !/\bcong vien\b/.test(norm(n));
function goiY(rows, chu, them) {
  const W = norm(chu).split(' '), M = new Map(them || []);
  rows.forEach(x => { if (x.inv && laYTe(x.inv)) { const k = x.code || norm(x.inv); if (!M.has(k)) M.set(k, { name: x.inv, code: x.code, prov: x.prov }); } });
  const d = c => { const w = norm(c.name).split(' '); return W.filter(x => w.includes(x)).length / Math.max(W.length, w.length); };
  return [...M.entries()].sort((a, b) => d(b[1]) - d(a[1]));
}
const LOI = /\b(benh vien|trung tam y te|phong kham|da khoa|khu vuc|huyen|quan|tinh|thanh pho|thi xa|tp|so \d+)\b/g;
async function timTen(chu) {
  let r = await timTin({ word: chu, fields: truong(0) });
  let C = goiY(r.rows, chu);
  if (C.length < 3) {   // tên đã đổi (sáp nhập, bỏ cấp huyện) ⇒ tìm bằng phần tên riêng
    const giu = norm(chu).replace(LOI, ' ').trim().split(/\s+/), rieng = chu.split(/\s+/).filter(w => giu.includes(norm(w))).join(' ');
    if (rieng && norm(rieng) !== norm(chu)) { r = await timTin({ word: rieng, fields: truong(0) }); C = goiY(r.rows, chu, C); }
  }
  return C.slice(0, 8).map(x => x[1]);
}
async function raBV(h) {
  const today = homNay(), name = h.name || h.n, target = norm(name), items = [];
  const since = h.last ? isoAdd(h.last, -3) : isoAdd(today, -CF.lui);
  let code = h.code || '', cand = [];
  if (!code) {
    const r = await timTin({ word: name, fields: truong(0) }), x = r.rows.find(x => norm(x.inv) === target && x.code);
    if (x) code = x.code;
    else { const r2 = await timTin({ kh: 1, word: name, fields: truong(1) }), y = r2.rows.find(x => norm(x.inv) === target && x.code); if (y) code = y.code; else cand = goiY(r.rows.concat(r2.rows), name); }
    if (!code) {
      Object.assign(h, { st: 'chonten', cand: cand.length >= 3 ? cand.slice(0, 8).map(x => x[1]) : await timTen(name) });
      if (!h.cand.length) Object.assign(h, { st: 'loi', note: 'muasamcong chưa có chủ đầu tư nào gần tên này' });
      return 0;
    }
    h.code = code; h.name = name;
  }
  for (const kh of [0, 1]) for (let page = 0; page < TRANG; page++) {
    if (STOP) throw new Error('Đã dừng');
    const r = await timTin({ kh, word: code, fields: ['investorCode'], page });
    const cua = r.rows.filter(x => x.code === code), ngay = x => x.kq > x.pub ? x.kq : x.pub;
    items.push(...cua.filter(x => PK[x.no] || !ngay(x) || ngay(x) >= since));   // gói đã có trong bảng thì luôn cập nhật, dù đăng đã lâu
    // kết quả xếp mới trước; gói cũ vừa có kết quả nằm sâu hơn ⇒ đi thêm tới khi ngày đăng quá 6 tháng trước mốc
    const cu = r.rows.map(x => x.pub).filter(Boolean).sort()[0];
    if (!r.rows.length || (page + 1) * SIZE >= r.total || (cu && cu < isoAdd(since, kh ? 0 : -180))) break;
  }
  let moi = 0;
  for (const x of items) if (nhan(x, h)) moi++;
  Object.assign(h, { last: today, st: '', note: '', cand: [], moi });
  return moi;
}
const gioVN = s => (s.length > 10 ? s.slice(11, 16) + ' ngày ' : '') + s.slice(8, 10) + '/' + s.slice(5, 7) + '/' + s.slice(0, 4);
/* 1 dòng tìm được ⇒ thêm / cập nhật gói; true = gói mới hoặc có bước mới */
function nhan(x, h) {
  if (!x.no) return false;
  const old = PK[x.no], sig = x.ver + '|' + x.step, t = x.kh ? 'kh' : /kqlcnt/i.test(x.step) ? 'kq' : x.close && new Date(x.close + (x.close.length > 10 ? '' : 'T23:59')) < new Date() ? 'mo' : 'tb';
  const cc = norm(x.name), hop = (CF.kw || []).filter(k => cc.includes(norm(k)));
  const v = { t, name: x.name, inv: x.inv, prov: x.prov, price: x.price, pub: x.kq || x.pub, close: x.close, win: x.win, sig, hop, tp: (h && h.p) || '' };
  const vao = CF.tuTai && (!CF.khop || hop.length) ? 'cho' : 'moi';
  if (!old) { PK[x.no] = Object.assign({ no: x.no, st: vao, note: '', n: 0, at: homNay(), sk: { l: t, luc: Date.now() } }, v); return true; }
  // cùng số nhưng đã sang bước mới (mở thầu, có kết quả, sửa thông báo) ⇒ tải lại để có đủ tài liệu
  const doi = old.sig && (old.sig !== sig || old.t !== t);
  if (doi) old.sk = { l: t === 'tb' && old.t === 'tb' ? 'sua' : t, luc: Date.now(), ghi: t === 'tb' && old.close && x.close && old.close !== x.close ? 'Thời điểm đóng thầu đổi từ ' + gioVN(old.close) + ' sang ' + gioVN(x.close) : '' };
  Object.assign(old, v); if (doi) { old.at = homNay(); if (old.st !== 'moi') { old.st = 'cho'; old.note = 'có bước mới'; } }
  return !!doi;
}
function don() {   // giữ tối đa 3000 gói gần nhất trong danh sách (tệp đã lưu không bị xoá)
  const A = Object.values(PK); if (A.length <= 3000) return;
  A.sort((a, b) => String(b.at).localeCompare(String(a.at))).slice(3000).forEach(x => { if (x.st !== 'cho') delete PK[x.no]; });
}
async function raSoat(tuDong, chi) {
  const today = homNay(), L = BV.filter(h => chi ? h.k === chi : !(tuDong && h.last === today) && h.st !== 'chonten');
  if (!L.length && !tuDong) set({ msg: BV.length ? 'Các bệnh viện còn lại đang chờ bạn chọn đúng tên' : 'Chưa chọn bệnh viện nào' });
  let moi = 0, i = 0, loi = 0; const co = [], t0 = Date.now();
  for (const h of L) {
    if (STOP) break;
    set({ job: h.name || h.n, msg: 'Đang rà bệnh viện ' + (++i) + '/' + L.length });
    try { const n = await raBV(h); moi += n; if (n) co.push(h.name || h.n); say(h.st === 'chonten' ? '? ' + h.n + ': cần chọn đúng tên' : '✓ ' + (h.name || h.n) + ': ' + n + ' gói mới'); }
    catch (e) { if (STOP) break; loi++; h.st = 'loi'; h.note = e.message; say('✗ ' + h.n + ': ' + e.message); }
    save();
  }
  don();
  if (L.length) set({ msg: (STOP ? 'Đã dừng. ' : 'Rà xong ' + i + ' bệnh viện. ') + moi + ' gói mới hoặc có bước mới' + (loi ? ', ' + loi + ' bệnh viện lỗi' : '') });
  if (moi && tuDong) baoTin(moi + ' gói thầu mới hoặc có bước mới', LOAI_BC.map(l => [l[2], Object.values(PK).filter(p => p.sk && p.sk.l === l[0] && p.sk.luc >= t0).length]).filter(x => x[1]).map(x => x[0] + ' ' + x[1]).join(', ').replace(/^./, c => c.toUpperCase()) + '\n' + co.slice(0, 4).join(', ') + (co.length > 4 ? ' và ' + (co.length - 4) + ' nơi khác' : ''));
  const m = ST.msg;
  if (!STOP && Object.values(PK).some(x => x.st === 'cho')) { await taiGoi(); ST.msg = m + '. ' + ST.msg; }
  return !loi && !STOP;
}
const baoTin = (title, message) => chrome.notifications.create({ type: 'basic', iconUrl: 'icon128.png', title, message }).catch(() => {});
/* ───────── báo cáo email: gửi bằng tài khoản Google người dùng đã nối (Apps Script), sau lượt rà hằng ngày ───────── */
const baoCao = (nay, tu) => lapBaoCao({ pk: PK, bv: BV, mail: CF.mail, nay, tu });
async function guiMail(bc, id) {
  const to = tachMail(CF.mail.to), cc = tachMail(CF.mail.cc), sai = [...to, ...cc].find(x => !laMail(x));
  if (!to.length) return { ok: false, error: 'Chưa nhập email người nhận' };
  if (sai) return { ok: false, error: 'Địa chỉ email chưa đúng: ' + sai };
  if (!CF.drive) return { ok: false, error: 'Chưa nối tài khoản Google trong mục Cài đặt' };
  const t = await goiDrive({ lenh: 'thu' }); if (!t.ok) return t;
  if (!(t.ban >= 2)) return { ok: false, error: 'Mã trong Apps Script là bản cũ. Hãy sao chép lại mã, dán đè và triển khai phiên bản mới' };
  const r = await goiDrive({ lenh: 'mail', id, to: to.join(','), cc: cc.join(','), tieuDe: bc.tieuDe, html: bc.html });
  return r.ok || !/permission|quyền|authoriz/i.test(r.error) ? r : { ok: false, error: 'Apps Script chưa có quyền gửi email. Hãy triển khai phiên bản mới và cấp quyền' };
}
/* đến kỳ gửi chưa: hằng ngày, hoặc ngày đã chọn trong tuần (máy tắt đúng hôm đó thì gửi bù) */
function denHan() {
  const m = CF.mail, d = homNay(), s = ST.mail || {}; if (!m.bat || !m.to || !CF.drive) return false;
  const moc = m.lich === 'tuan' ? isoAdd(d, -((new Date().getDay() - m.thu + 7) % 7)) : d;
  return (s.d || '') < moc && (!!s.d || moc >= (m.bd || d)) && !(s.nd === d && s.lan >= 3);
}
async function guiTuDong() {
  if (!denHan()) return;
  const nay = Date.now(), d = homNay(), s = ST.mail || {}, lan = s.nd === d ? s.lan + 1 : 1, bc = baoCao(nay, s.luc || nay - 7 * 864e5);
  if (!bc.n && !CF.mail.rong) { set({ mail: { d, luc: nay, kq: 'Không có thông tin mới nên không gửi', khi: nay } }); return; }
  const r = await guiMail(bc, CF.khoa.slice(0, 6) + d);
  if (r.ok) { say('✓ Đã gửi báo cáo email, ' + bc.n + ' gói'); set({ mail: { d, luc: nay, kq: 'Đã gửi báo cáo, ' + bc.n + ' gói', khi: nay } }); return; }
  say('✗ Báo cáo email: ' + r.error); set({ mail: Object.assign({}, s, { nd: d, lan, kq: 'Chưa gửi được. ' + r.error, khi: nay, loi: 1 }) });
  if (lan === 3) baoTin('Chưa gửi được báo cáo email', r.error);
}
/* tự rà mỗi ngày: từ giờ đã hẹn, hễ Chrome đang mở là chạy; hỏng thì thử lại, tối đa 3 lần / ngày */
async function henGio() {
  await READY;
  const d = homNay(); if (!CF.auto || RUN || !BV.length || new Date().getHours() < CF.gio) return;
  const x = (await chrome.storage.local.get('ngay')).ngay || {}; if (x.d === d && (x.xong || x.lan >= 3)) { if (denHan()) start('mail', guiTuDong); return; }
  const lan = x.d === d ? x.lan + 1 : 1; await chrome.storage.local.set({ ngay: { d, lan } });
  start('ra', async () => { const xong = await raSoat(true); if (xong) await chrome.storage.local.set({ ngay: { d, lan, xong: 1 } }); if (xong || lan >= 3) await guiTuDong(); });
}

/* ───────── kết quả trúng thầu theo từ khoá mặt hàng ─────────
   Trang "Hỗ trợ lập giá dự thầu" ▸ Hàng hóa ▸ Thiết bị, vật tư y tế. Người dùng TỰ đăng nhập tài khoản nhà thầu; tiện ích không đọc, không lưu mật khẩu. */
const EPRICE = 'https://muasamcong.mof.gov.vn/epricefe/';
const KQ_SPAN = 92, KQ_MAX = 20000;
const dayDiff = (a, b) => Math.round((new Date(b + 'T12:00:00Z') - new Date(a + 'T12:00:00Z')) / 864e5);
const CAN_LOGIN = 'Cần đăng nhập tài khoản nhà thầu trên muasamcong, rồi bấm Tải kết quả lần nữa';
async function taiKq(kws, from, to) {
  set({ msg: 'Đang mở trang Hỗ trợ lập giá dự thầu' });
  await openWin(); await nav(EPRICE);
  await kqMo();
  let rows = 0, files = 0; const loi = [];
  for (const kw of kws) {
    if (STOP) break;
    const T = { n: 0, f: 0 };
    set({ job: kw, msg: 'Đang tải kết quả trúng thầu' });
    try {
      for (let a = from; a <= to && !STOP; a = isoAdd(a, KQ_SPAN)) await kqSpan(kw, a, [isoAdd(a, KQ_SPAN - 1), to].sort()[0], T);
      say('✓ ' + kw + ': ' + T.n + ' dòng, ' + T.f + ' tệp Excel');
    } catch (e) {
      if (e.message === CAN_LOGIN) throw e;
      loi.push(kw); say('✗ ' + kw + ': ' + e.message);
      await closeWin(); await openWin(); await nav(EPRICE); await kqMo();
    }
    rows += T.n; files += T.f;
  }
  set({ msg: (STOP ? 'Đã dừng. ' : 'Xong. ') + rows + ' dòng kết quả trong ' + files + ' tệp Excel' + (loi.length ? ', lỗi ở ' + loi.join(', ') : '') });
}
async function laLogin(st) { const t = await chrome.tabs.get(TAB).catch(() => null); return /\/security\/auth\//.test((t && t.url) || '') || !!(st && st.login); }
async function kqMo() {
  const o = await P('kqOpen').catch(e => ({ err: e.message }));
  if (o.err) throw new Error(await laLogin(o.st) ? CAN_LOGIN : o.err);
}
async function kqSpan(kw, a, b, T) {
  const r = await P('kqRun', { kw, from: a, to: b, max: KQ_MAX }).catch(e => ({ err: e.message }));
  if (r.err) throw new Error(r.err === 'LOGIN' || await laLogin(r.st) ? CAN_LOGIN : r.err);
  const total = r.total || 0;
  // trang chỉ xuất được một số dòng nhất định ⇒ chia đôi khoảng ngày
  if ((total > KQ_MAX || (r.n < total * 0.98 && r.n >= 1000)) && a < b && !STOP) {
    const mid = isoAdd(a, Math.floor(dayDiff(a, b) / 2));
    await kqSpan(kw, a, mid, T); await kqSpan(kw, isoAdd(mid, 1), b, T); return;
  }
  if (!r.b64) { if (total) throw new Error(total + ' kết quả trong ngày ' + a + ', trang không cho xuất hết'); return; }
  const k = safe(kw, 60);
  await luu('Ket qua trung thau/' + k + '/' + k + ' ' + a + ' den ' + b + '.xlsx', r.b64, MIME.xlsx);
  T.n += r.n; T.f++;
  if (r.n < total) say('  ! ' + kw + ' ' + a + ' đến ' + b + ': tệp có ' + r.n + '/' + total + ' dòng');
  await sleep(1500);
}

/* ───────── lệnh từ app ───────── */
const soGoi = s => [...new Set((String(s || '').toUpperCase().match(/\b(IB|PL)\d{10}\b/g) || []))];
/* phần chạy nền vừa khởi động ⇒ nạp lại; gói đang tải dở thì xếp lại hàng chờ */
const READY = chrome.storage.local.get(['st', 'bv', 'pk', 'cf']).then(x => {
  BV = x.bv || []; PK = x.pk || {}; CF = Object.assign({}, CF0, x.cf || {});
  Object.values(PK).forEach(i => { if (i.st === 'dang') i.st = 'cho'; });
  if (x.st) ST = Object.assign(x.st, { v: VER, busy: false, viec: '', job: '', msg: x.st.busy ? 'Lượt trước bị ngắt. Bấm Tải hồ sơ để tải tiếp' : x.st.msg });
  if (!CF.khoa) CF.khoa = [...crypto.getRandomValues(new Uint8Array(18))].map(b => (b % 36).toString(36)).join('');
  return ghi();
});
chrome.storage.session.get('win').then(x => { if (x.win && !WIN) chrome.windows.remove(x.win).catch(() => {}); }).catch(() => {});
const BAN = { ok: false, error: 'Tiện ích đang chạy việc khác, chờ xong hoặc bấm Dừng' };
const chay = (v, fn) => start(v, fn) ? { ok: true } : BAN;
const LENH = {
  themBV(m) { let n = 0; for (const h of m.ds || []) { const k = norm(h.n) + '|' + (h.p || ''); if (h.n && !BV.some(x => x.k === k || (h.code && x.code === h.code))) { BV.push({ k, n: h.n, p: h.p || '', name: h.code ? h.n : '', code: h.code || '', last: '', st: '', cand: [] }); n++; } } return { ok: true, n }; },
  boBV(m) { BV = BV.filter(x => !(m.ks || []).includes(x.k)); return { ok: true }; },
  chonTen(m) { const h = BV.find(x => x.k === m.k); if (h) Object.assign(h, { name: m.name, code: m.code, st: '', cand: [], note: '' }); return { ok: true }; },
  async timTen(m) { let ds = null, loi = ''; if (!start('tim', async () => { try { set({ msg: 'Đang tìm tên trên muasamcong', job: m.v }); ds = await timTen(m.v); set({ msg: '' }); } catch (e) { loi = e.message; ST.msg = loi; } })) return BAN; await RUN; return ds ? { ok: true, ds } : { ok: false, error: loi }; },
  themSo(m) { const S = soGoi(m.v); let n = 0; S.forEach(no => { if (!PK[no]) { PK[no] = { no, t: /^PL/.test(no) ? 'kh' : 'tb', name: '', inv: '', st: 'cho', note: '', n: 0, at: homNay(), tay: 1 }; n++; } else if (PK[no].st === 'moi') { PK[no].st = 'cho'; n++; } }); return { ok: true, thay: S.length, n }; },
  xepTai(m) { (m.nos || []).forEach(no => { const x = PK[no]; if (x && x.st !== 'dang') Object.assign(x, { st: 'cho', note: '', need: [], tay: 1 }); }); return { ok: true }; },
  boGoi(m) { (m.nos || []).forEach(no => { if (PK[no] && PK[no].st !== 'dang') delete PK[no]; }); return { ok: true }; },
  ra(m) { return chay('ra', () => raSoat(false, m.k)); },
  tai() { return chay('tai', taiGoi); },
  kq(m) { return chay('kq', () => taiKq(m.kws, m.from, m.to)); },
  dung() { STOP = true; if (RUN) set({ msg: 'Đang dừng, chờ xong bước dở' }); return { ok: true }; },
  cf(m) { Object.assign(CF, m.v || {}); return { ok: true }; },
  async thuDrive() { return goiDrive({ lenh: 'thu' }); },
  xemMail() { const n = Date.now(); return { ok: true, ...baoCao(n, n - 7 * 864e5) }; },
  async thuMail() { const n = Date.now(); return guiMail(baoCao(n, n - 7 * 864e5)); },
  async agent() { const agent = await agentAlive(); set({ agent }); return { ok: true, agent }; },
  login() { chrome.tabs.create({ url: EPRICE, active: true }); return { ok: true }; }
};
chrome.runtime.onMessage.addListener((m, sender, reply) => {
  if (m.to === 'luu' || !LENH[m.t]) return;
  READY.then(() => LENH[m.t](m)).then(async r => { await ghi(); save(); reply(r); }, e => reply({ ok: false, error: e.message }));
  return true;
});
async function moApp(muc) {
  const u = chrome.runtime.getURL('app.html'), h = typeof muc === 'string' ? muc : '', [t] = await chrome.tabs.query({ url: u + '*' });
  if (t) { await chrome.tabs.update(t.id, h ? { active: true, url: u + h } : { active: true }); await chrome.windows.update(t.windowId, { focused: true }); } else chrome.tabs.create({ url: u + h });
}
chrome.action.onClicked.addListener(moApp);
chrome.notifications.onClicked.addListener(id => { chrome.notifications.clear(id); moApp('#goi'); });
chrome.runtime.onInstalled.addListener(d => { if (d.reason === 'install') moApp(); });
chrome.alarms.get('ngay').then(a => { if (!a) chrome.alarms.create('ngay', { delayInMinutes: 1, periodInMinutes: 15 }); });
chrome.alarms.onAlarm.addListener(a => { if (a.name === 'ngay') henGio(); });
