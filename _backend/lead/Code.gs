/* AFB · lưu khách, gửi email mở hướng dẫn, gửi bản tin cập nhật
   Gắn vào một Google Sheet (Tiện ích mở rộng ▸ Apps Script). Cách cài: _backend/lead/HUONG-DAN.md

   Luồng:
   1. Trang web gửi email khách (POST) ⇒ ghi tab "Khách" ⇒ gửi email có đường link mở hướng dẫn (…?mo=<mã>)
      kèm tệp HTML toàn bộ hướng dẫn (lấy từ trang AFB, tệp dựng bằng _src/offline/build.cjs; lấy lỗi thì gửi không kèm tệp).
   2. Khách bấm link ⇒ trang web hỏi máy chủ (GET a=mo) ⇒ đúng mã thì trang mở toàn bộ hướng dẫn.
   3. Hết lượt Gmail trong ngày ⇒ email ghi "Chờ gửi" ⇒ lịch chạy mỗi giờ tự gửi khi có lượt mới.
   3b. Chặn lạm dụng (20/12/2026): mỗi email tối đa 4 lần / giờ; tổng email gửi cho khách mới tối đa LIMIT.HOUR / giờ và
      LIMIT.DAY / ngày, vượt ⇒ ghi "Chờ duyệt" (không tự gửi, người vận hành duyệt ở menu AFB); quá LIMIT.ROWS dòng mới / ngày ⇒ từ chối.
      Đăng ký nhận tin phải bấm link xác nhận trong email ("Chờ xác nhận" ⇒ "Có"). Họ tên, công ty ghi vào Sheet dưới dạng chữ
      (giá trị bắt đầu bằng = + - @ được thêm dấu ' để Sheet không chạy công thức).
   4. Bản tin cập nhật: viết 1 dòng ở tab "Bản tin" ⇒ menu AFB ▸ Gửi bản tin ⇒ gửi người đồng ý nhận tin,
      mỗi ngày chỉ dùng phần lượt còn dư (luôn chừa lượt cho khách mới), còn lại tự gửi những ngày sau.
   Không dùng chữ "miễn phí" trong email. Không ghi tên thật của người vận hành. */

const AFB = {
  NAME: 'AFB · Application for Business',
  SITE: 'https://application4bussiness.github.io/How-to-build-app/',
  INTRO: 'https://application4bussiness.github.io/How-to-build-app/?intro=1',
  LOGO: 'https://application4bussiness.github.io/How-to-build-app/assets/img/apple-touch-icon.png',
  PAGES: {
    'theo-doi-thau': { ten: 'Theo dõi thầu', url: 'https://application4bussiness.github.io/How-to-build-app/tender/',
      file: 'tender/afb-huong-dan-theo-doi-thau.html', fileName: 'AFB-Huong-dan-cai-dat-Theo-doi-thau.html' }
  },
  KEEP_NEW: 30,   // lượt luôn chừa cho khách mới khi gửi bản tin
  KEEP_OWNER: 2,  // lượt chừa cho email báo người vận hành
  /* giới hạn tổng cho email gửi từ trang web (chống người lạ dùng hết lượt Gmail); Gmail thường 100 lượt / ngày, Workspace 1.500 */
  LIMIT: { HOUR: 20, DAY: 60, ROWS: 300 },
  TABS: {
    K: ['Thời gian đăng ký', 'Email', 'Họ tên', 'Công ty', 'Ứng dụng', 'Nhận tin', 'Trạng thái email', 'Mã mở', 'Đã mở lúc', 'Gửi lần cuối', 'Số lần đăng ký', 'Mã huỷ', 'Trang nguồn', 'Huỷ nhận tin lúc'],
    B: ['Mã', 'Tiêu đề', 'Nội dung', 'Link intro', 'Link ứng dụng', 'Ảnh (link)', 'Trạng thái', 'Đã gửi', 'Ghi chú'],
    N: ['Thời gian', 'Email', 'Loại', 'Kết quả']
  },
  NAMES: { K: 'Khách', B: 'Bản tin', N: 'Nhật ký gửi' }
};
const C = { T: 0, E: 1, N: 2, CO: 3, APP: 4, SUB: 5, ST: 6, TOK: 7, OPEN: 8, LAST: 9, CNT: 10, UNS: 11, SRC: 12, UNSAT: 13 };

/* ---------------- menu + cài đặt ---------------- */
function onOpen() {
  SpreadsheetApp.getUi().createMenu('AFB')
    .addItem('1. Cài đặt lần đầu', 'afbSetup')
    .addSeparator()
    .addItem('Gửi thử bản tin (dòng đang chọn) cho tôi', 'afbTestUpdate')
    .addItem('Gửi bản tin (dòng đang chọn) cho mọi người', 'afbQueueUpdate')
    .addItem('Gửi thử email hướng dẫn (kèm tệp HTML) cho tôi', 'afbTestGuide')
    .addSeparator()
    .addItem('Gửi bù email đang chờ ngay', 'afbTick')
    .addItem('Duyệt và gửi email "Chờ duyệt" (vượt giới hạn)', 'afbApprove')
    .addItem('Xem lượt email còn lại hôm nay', 'afbQuota')
    .addToUi();
}

function afbSetup() {
  const ss = SpreadsheetApp.getActive(), ui = SpreadsheetApp.getUi();
  Object.keys(AFB.NAMES).forEach(k => {
    let sh = ss.getSheetByName(AFB.NAMES[k]);
    if (!sh) sh = ss.insertSheet(AFB.NAMES[k]);
    const h = AFB.TABS[k];
    sh.getRange(1, 1, 1, h.length).setValues([h]).setFontWeight('bold').setBackground('#EAF0FD');
    sh.setFrozenRows(1);
  });
  const b = ss.getSheetByName(AFB.NAMES.B);
  b.getRange('G2:G').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['Nháp', 'Sẵn sàng gửi', 'Đang gửi', 'Đã gửi'], true).build());
  const k = ss.getSheetByName(AFB.NAMES.K); k.getRange('F2:F').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['Có', 'Chờ xác nhận', 'Không'], true).build());
  const d = ss.getSheetByName('Sheet1') || ss.getSheetByName('Trang tính1'); if (d && d.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(d);
  // lịch chạy mỗi giờ: gửi bù + gửi bản tin + báo người vận hành
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'afbTick').forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('afbTick').timeBased().everyHours(1).create();
  const r = ui.prompt('Dán địa chỉ web app', 'Sau khi Triển khai ▸ Ứng dụng web, dán địa chỉ kết thúc bằng /exec vào đây (dùng cho link xác nhận và huỷ nhận tin).', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() === ui.Button.OK && /\/exec$/.test(r.getResponseText().trim())) PropertiesService.getScriptProperties().setProperty('WEBAPP', r.getResponseText().trim());
  ui.alert('Đã cài đặt xong. Lượt email còn lại hôm nay: ' + MailApp.getRemainingDailyQuota());
}
function afbQuota() { SpreadsheetApp.getUi().alert('Lượt email còn lại hôm nay: ' + MailApp.getRemainingDailyQuota() + '\nEmail khách đang chờ gửi: ' + pending_().length + '\nEmail chờ duyệt (vượt giới hạn): ' + review_().length); }
/* email bị giữ lại vì vượt giới hạn: người vận hành xem tab Khách, thấy thật thì duyệt ⇒ chuyển sang "Chờ gửi" và gửi ngay */
function afbApprove() {
  const ui = SpreadsheetApp.getUi(), list = review_();
  if (!list.length) { ui.alert('Không có email nào chờ duyệt.'); return; }
  if (ui.alert('Có ' + list.length + ' email đang chờ duyệt (vượt giới hạn gửi). Kiểm tra cột Email ở tab Khách trước.\nGửi tất cả?', ui.ButtonSet.YES_NO) !== ui.Button.YES) return;
  const sh = sheet_('K');
  list.forEach(x => sh.getRange(x.i, C.ST + 1).setValue(String(x.r[C.ST]).replace(/^Chờ duyệt/, 'Chờ gửi')));
  afbTick();
  ui.alert('Đã chuyển ' + list.length + ' email sang gửi. Còn chờ gửi (hết lượt hôm nay): ' + pending_().length + '.');
}

/* ---------------- web app ---------------- */
function doPost(e) {
  let d = {}; try { d = JSON.parse(e.postData.contents); } catch (x) { return out_({ err: 'Dữ liệu chưa đúng.' }); }
  if (d.w) return out_({ ok: true, mail: 'sent' });                       // ô bẫy: máy tự điền ⇒ bỏ qua
  const em = String(d.e || '').trim().toLowerCase();
  if (!EMAIL_RE.test(em) || em.length > 120) return out_({ err: 'Email chưa đúng, bạn kiểm tra lại giúp.' });
  const cache = CacheService.getScriptCache(), ck = 'r' + Utilities.base64EncodeWebSafe(em).slice(0, 200);
  const n = +(cache.get(ck) || 0); if (n >= 4) return out_({ err: 'Bạn đã gửi nhiều lần. Vui lòng kiểm tra hộp thư hoặc thử lại sau 1 giờ.' });
  cache.put(ck, String(n + 1), 3600);
  const page = AFB.PAGES[d.p] ? d.p : '';
  const kind = d.k === 'sub' || !page ? 'sub' : 'guide';
  if (kind === 'sub' && !+d.m) return out_({ err: 'Bạn đánh dấu ô nhận email để đăng ký nhận tin.' });
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  let row, ok, before;
  try {
    const f = findBy_(C.E, em); before = f ? String(f.r[C.SUB]) : '';
    if (!f && !budget_('rows')) return out_({ err: 'Hệ thống đang nhận quá nhiều đăng ký. Anh/chị vui lòng thử lại sau.' });
    row = upsert_(em, d, page, f);
    ok = kind === 'sub' && before === 'Có' ? true : budget_('mail');
  } finally { lock.releaseLock(); }
  /* đăng ký nhận tin cho email đã xác nhận từ trước: không gửi lại */
  if (kind === 'sub' && before === 'Có') return out_({ ok: true, mail: 'sent', s: 'da-co', f: 0 });
  const type = kind === 'sub' ? 'xac-nhan' : 'huong-dan:' + page;
  const st = ok ? trySend_(row, type) : hold_(row, type);
  /* f = email vừa gửi có kèm tệp HTML; c = cần bấm link xác nhận trong email để bắt đầu nhận tin */
  return out_({ ok: true, mail: st, f: FILE_SENT_ ? 1 : 0, c: row.r[C.SUB] === 'Chờ xác nhận' ? 1 : 0 });
}
const EMAIL_RE = /^[a-z0-9][a-z0-9._%+-]*@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/i;

/* giới hạn tổng theo giờ / ngày (gọi trong lock). k = 'mail' (email gửi cho khách) hoặc 'rows' (dòng khách mới) */
function budget_(k) {
  const pr = PropertiesService.getScriptProperties(), now = new Date();
  const day = Utilities.formatDate(now, 'Asia/Ho_Chi_Minh', 'yyyy-MM-dd'), hour = Utilities.formatDate(now, 'Asia/Ho_Chi_Minh', 'HH');
  let o = {}; try { o = JSON.parse(pr.getProperty('LIM') || '{}'); } catch (x) { o = {}; }
  if (o.d !== day) o = { d: day, h: hour, mh: 0, md: 0, rows: 0 };
  if (o.h !== hour) { o.h = hour; o.mh = 0; }
  let ok;
  if (k === 'rows') { ok = o.rows < AFB.LIMIT.ROWS; if (ok) o.rows++; }
  else { ok = o.mh < AFB.LIMIT.HOUR && o.md < AFB.LIMIT.DAY; if (ok) { o.mh++; o.md++; } }
  if (!ok && !o['w' + k]) o['w' + k] = String(now);                       // lần đầu chạm giới hạn trong ngày
  pr.setProperty('LIM', JSON.stringify(o));
  return ok;
}
/* vượt giới hạn: giữ lại, không tự gửi; người vận hành duyệt bằng menu AFB ▸ Duyệt và gửi */
function hold_(row, type) {
  sheet_('K').getRange(row.i, C.ST + 1).setValue('Chờ duyệt · ' + type);
  log_(row.r[C.E], type, 'Giữ lại: vượt giới hạn gửi');
  return 'queued';
}
/* chữ ghi vào Sheet: bỏ ký tự điều khiển; bắt đầu bằng = + - @ ⇒ thêm ' để Sheet hiểu là chữ, không chạy công thức */
function safe_(v, n) {
  let t = String(v == null ? '' : v).replace(/[\u0000-\u001F\u007F]/g, ' ').trim();
  if (n) t = t.slice(0, n);
  return /^[=+\-@]/.test(t) ? "'" + t : t;
}

function doGet(e) {
  const p = e.parameter || {};
  if (p.a === 'mo') {
    const r = findBy_(C.TOK, p.k); if (!r) return out_({ ok: false });
    const sh = sheet_('K'); if (!sh.getRange(r.i, C.OPEN + 1).getValue()) sh.getRange(r.i, C.OPEN + 1).setValue(new Date());
    return out_({ ok: true });
  }
  if (p.a === 'xn') {                                                      // bấm link xác nhận nhận tin trong email
    const r = findBy_(C.UNS, p.k), sh = sheet_('K');
    if (r && r.r[C.SUB] !== 'Có') { sh.getRange(r.i, C.SUB + 1).setValue('Có'); sh.getRange(r.i, C.UNSAT + 1).setValue(''); log_(r.r[C.E], 'xac-nhan', 'Đã xác nhận nhận tin'); }
    return page_(r ? 'Đã xác nhận nhận tin' : 'Đường link không đúng', r ? 'Từ nay mỗi khi AFB mở thêm ứng dụng hoặc có bản cập nhật, anh/chị sẽ nhận một email ngắn. Mỗi email đều có link huỷ nhận tin.' : 'Anh/chị có thể đăng ký lại trên trang AFB.', r ? AFB.INTRO : AFB.SITE, r ? 'Xem intro AFB' : 'Về trang AFB');
  }
  if (p.a === 'huy') {
    const r = findBy_(C.UNS, p.k), sh = sheet_('K');
    if (r) { sh.getRange(r.i, C.SUB + 1).setValue('Không'); sh.getRange(r.i, C.UNSAT + 1).setValue(new Date()); }
    return page_(r ? 'Đã huỷ nhận tin' : 'Đường link không đúng', r ? 'AFB sẽ không gửi bản tin cập nhật tới email này nữa. Cảm ơn anh/chị đã quan tâm.' : 'Anh/chị có thể trả lời email bất kỳ của AFB để huỷ nhận tin.', AFB.SITE, 'Về trang AFB');
  }
  return out_({ ok: true, app: 'AFB lead', quota: MailApp.getRemainingDailyQuota() });
}

/* ---------------- dữ liệu khách ---------------- */
function page_(h, t, href, txt) {
  return HtmlService.createHtmlOutput('<meta name="viewport" content="width=device-width,initial-scale=1"><div style="font-family:Arial,sans-serif;max-width:480px;margin:60px auto;padding:0 20px;color:#1B2430"><h2 style="color:#14213D">' + esc_(h) + '</h2><p style="line-height:1.6">' + esc_(t) + '</p><p><a href="' + href + '" style="color:#1F5BD8">' + esc_(txt) + '</a></p></div>').setTitle('AFB');
}
function sheet_(k) { return SpreadsheetApp.getActive().getSheetByName(AFB.NAMES[k]); }
function rows_() { const sh = sheet_('K'), n = sh.getLastRow(); return n < 2 ? [] : sh.getRange(2, 1, n - 1, AFB.TABS.K.length).getValues(); }
function findBy_(col, val) {
  if (!val) return null; const v = rows_();
  for (let i = 0; i < v.length; i++) if (String(v[i][col]) === String(val)) return { i: i + 2, r: v[i] };
  return null;
}
function token_() { return Utilities.getUuid().replace(/-/g, '').slice(0, 24); }
/* f = dòng đã có của email này (findBy_), không có thì thêm dòng mới.
   Đồng ý nhận tin ⇒ "Chờ xác nhận" cho tới khi chủ email bấm link trong email (đã "Có" thì giữ nguyên). */
function upsert_(em, d, page, f) {
  const sh = sheet_('K'), now = new Date();
  if (f) {
    const r = f.r; const apps = String(r[C.APP] || '').split(', ').filter(String);
    if (page && apps.indexOf(page) < 0) apps.push(page);
    if (d.n) r[C.N] = safe_(d.n, 80); if (d.c) r[C.CO] = safe_(d.c, 120);
    r[C.APP] = apps.join(', '); if (+d.m && r[C.SUB] !== 'Có') r[C.SUB] = 'Chờ xác nhận';
    r[C.CNT] = (+r[C.CNT] || 1) + 1; if (!r[C.TOK]) r[C.TOK] = token_(); if (!r[C.UNS]) r[C.UNS] = token_();
    /* ghi lại cả dòng: chữ đọc từ Sheet đã mất dấu ' ⇒ làm sạch lại mọi ô chữ */
    const w = r.map(v => typeof v === 'string' ? safe_(v) : v);
    sh.getRange(f.i, 1, 1, w.length).setValues([w]);
    return { i: f.i, r: r };
  }
  const r = [now, em, safe_(d.n, 80), safe_(d.c, 120), page, +d.m ? 'Chờ xác nhận' : 'Không', 'Chờ gửi', token_(), '', '', 1, token_(), safe_(d.u, 200), ''];
  sh.appendRow(r);
  return { i: sh.getLastRow(), r: r };
}

/* ---------------- gửi email ---------------- */
function canSend_(keep) { return MailApp.getRemainingDailyQuota() > (keep || 0); }
function trySend_(row, type) {
  const sh = sheet_('K');
  sh.getRange(row.i, C.ST + 1).setValue('Chờ gửi · ' + type);
  if (!canSend_(AFB.KEEP_OWNER)) return 'queued';
  try { sendOne_(row.r, type); sh.getRange(row.i, C.ST + 1).setValue('Đã gửi'); sh.getRange(row.i, C.LAST + 1).setValue(new Date()); return 'sent'; }
  catch (x) { log_(row.r[C.E], type, 'Lỗi: ' + x.message); return 'queued'; }
}
let FILE_SENT_ = false;
function sendOne_(r, type) {
  let m;
  if (type.indexOf('huong-dan:') === 0) m = mailGuide_(r, type.slice(10));
  else m = mailSub_(r);
  const o = { to: r[C.E], subject: m.subject, htmlBody: m.html, body: m.text, name: AFB.NAME };
  if (m.files && m.files.length) o.attachments = m.files;
  MailApp.sendEmail(o);
  FILE_SENT_ = !!o.attachments;
  log_(r[C.E], type, m.files && m.files.length ? 'Đã gửi, kèm tệp HTML' : 'Đã gửi');
}

/* tệp HTML toàn bộ hướng dẫn: lấy từ trang AFB (luôn là bản mới nhất), mỗi lượt chạy lấy 1 lần */
const FILES_ = {};
function guideFile_(page) {
  const pg = AFB.PAGES[page]; if (!pg || !pg.file) return null;
  if (page in FILES_) return FILES_[page];
  let b = null;
  try {
    const res = UrlFetchApp.fetch(AFB.SITE + pg.file + '?t=' + Date.now(), { muteHttpExceptions: true, followRedirects: true });
    const n = res.getResponseCode() === 200 ? res.getBlob().getBytes().length : 0;
    if (n > 100000 && n < 20 * 1048576) b = res.getBlob().setName(pg.fileName).setContentType('text/html');
  } catch (x) { b = null; }
  FILES_[page] = b; return b;
}
/* chạy được từ menu AFB hoặc ngay trong trình sửa Apps Script (chọn hàm afbTestGuide ▸ Chạy) */
function afbTestGuide() {
  const me = Session.getEffectiveUser().getEmail();
  let ui; try { ui = SpreadsheetApp.getUi(); } catch (x) { ui = { alert: t => console.log(t) }; }
  const r = new Array(AFB.TABS.K.length).fill(''); r[C.E] = me; r[C.TOK] = 'thu'; r[C.SUB] = 'Không';
  const m = mailGuide_(r, 'theo-doi-thau');
  const o = { to: me, subject: '[Thử] ' + m.subject, htmlBody: m.html, body: m.text, name: AFB.NAME };
  if (m.files.length) o.attachments = m.files;
  MailApp.sendEmail(o);
  ui.alert(m.files.length ? 'Đã gửi thử tới ' + me + ', kèm tệp ' + m.files[0].getName() + ' (' + (m.files[0].getBytes().length / 1048576).toFixed(1) + ' MB).'
    : 'Đã gửi thử tới ' + me + ' nhưng KHÔNG lấy được tệp hướng dẫn từ trang AFB. Kiểm tra tệp ' + AFB.PAGES['theo-doi-thau'].file + ' đã có trên trang chưa.');
}
function review_() { return rows_().map((r, k) => ({ i: k + 2, r: r })).filter(x => /^Chờ duyệt/.test(String(x.r[C.ST]))); }
function pending_() { return rows_().map((r, k) => ({ i: k + 2, r: r })).filter(x => /^Chờ gửi/.test(String(x.r[C.ST]))); }

/* chạy mỗi giờ: ① gửi bù email khách đang chờ ② gửi bản tin bằng lượt dư ③ báo người vận hành 1 lần / ngày */
function afbTick() {
  const sh = sheet_('K');
  for (const x of pending_()) {
    if (!canSend_(AFB.KEEP_OWNER)) break;
    const type = String(x.r[C.ST]).replace(/^Chờ gửi · ?/, '') || (x.r[C.APP] ? 'huong-dan:' + String(x.r[C.APP]).split(', ')[0] : 'xac-nhan');
    try { sendOne_(x.r, type); sh.getRange(x.i, C.ST + 1).setValue('Đã gửi'); sh.getRange(x.i, C.LAST + 1).setValue(new Date()); }
    catch (e) { log_(x.r[C.E], type, 'Lỗi: ' + e.message); }
  }
  sendUpdates_();
  ownerDaily_();
}

/* ---------------- bản tin ---------------- */
function selRow_() {
  const sh = SpreadsheetApp.getActiveSheet(), i = sh.getActiveRange().getRow();
  if (sh.getName() !== AFB.NAMES.B || i < 2) { SpreadsheetApp.getUi().alert('Chọn 1 dòng trong tab "Bản tin" rồi bấm lại.'); return null; }
  const r = sh.getRange(i, 1, 1, AFB.TABS.B.length).getValues()[0];
  if (!r[1] || !r[2]) { SpreadsheetApp.getUi().alert('Dòng này cần có Tiêu đề và Nội dung.'); return null; }
  if (!r[0]) { r[0] = 'BT' + Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'yyMMddHHmm'); sh.getRange(i, 1).setValue(r[0]); }
  return { sh, i, r };
}
function afbTestUpdate() {
  const s = selRow_(); if (!s) return;
  const me = Session.getEffectiveUser().getEmail();
  const m = mailUpdate_(s.r, ['', me, ''].concat(new Array(11).fill('')), '#');
  MailApp.sendEmail({ to: me, subject: '[Thử] ' + m.subject, htmlBody: m.html, body: m.text, name: AFB.NAME });
  SpreadsheetApp.getUi().alert('Đã gửi bản thử tới ' + me + '.');
}
function afbQueueUpdate() {
  const s = selRow_(); if (!s) return;
  const ui = SpreadsheetApp.getUi(), n = rows_().filter(r => r[C.SUB] === 'Có' && !r[C.UNSAT]).length;
  if (ui.alert('Gửi bản tin "' + s.r[1] + '" tới ' + n + ' người đồng ý nhận tin?', ui.ButtonSet.YES_NO) !== ui.Button.YES) return;
  s.sh.getRange(s.i, 7).setValue('Đang gửi');
  sendUpdates_();
  const left = s.sh.getRange(s.i, 7).getValue();
  ui.alert(left === 'Đã gửi' ? 'Đã gửi xong bản tin.' : 'Đã gửi ' + s.sh.getRange(s.i, 8).getValue() + ' / ' + n + ' người. Phần còn lại hệ thống tự gửi trong những ngày tới, mỗi ngày dùng phần lượt còn dư.');
}
function sendUpdates_() {
  const b = sheet_('B'), nb = b.getLastRow(); if (nb < 2) return;
  const list = b.getRange(2, 1, nb - 1, AFB.TABS.B.length).getValues();
  const sent = sentSet_(), ks = rows_();
  list.forEach((u, k) => {
    if (u[6] !== 'Đang gửi' && u[6] !== 'Sẵn sàng gửi') return;
    if (u[6] === 'Sẵn sàng gửi') { b.getRange(k + 2, 7).setValue('Đang gửi'); u[6] = 'Đang gửi'; }
    const type = 'ban-tin:' + u[0]; let cnt = +u[7] || 0, left = 0;
    for (const r of ks) {
      if (r[C.SUB] !== 'Có' || r[C.UNSAT] || sent[r[C.E] + '|' + type]) continue;
      if (!canSend_(AFB.KEEP_NEW + AFB.KEEP_OWNER)) { left++; continue; }
      try {
        const m = mailUpdate_(u, r, unsubUrl_(r[C.UNS]));
        MailApp.sendEmail({ to: r[C.E], subject: m.subject, htmlBody: m.html, body: m.text, name: AFB.NAME });
        log_(r[C.E], type, 'Đã gửi'); sent[r[C.E] + '|' + type] = 1; cnt++;
      } catch (e) { log_(r[C.E], type, 'Lỗi: ' + e.message); left++; }
    }
    b.getRange(k + 2, 8).setValue(cnt);
    if (!left) b.getRange(k + 2, 7).setValue('Đã gửi');
  });
}
function sentSet_() {
  const sh = sheet_('N'), n = sh.getLastRow(), o = {}; if (n < 2) return o;
  sh.getRange(2, 2, n - 1, 3).getValues().forEach(v => { if (v[2] === 'Đã gửi') o[v[0] + '|' + v[1]] = 1; });
  return o;
}
function log_(em, type, res) { sheet_('N').appendRow([new Date(), em, type, res]); }

/* báo người vận hành 1 lần / ngày khi có email chờ hoặc lượt sắp hết */
function ownerDaily_() {
  const pr = PropertiesService.getScriptProperties(), day = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'yyyy-MM-dd');
  const h = +Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'H');
  if (h < 8 || pr.getProperty('OWNER_DAY') === day) return;
  const wait = pending_().length, hold = review_().length, q = MailApp.getRemainingDailyQuota();
  if (!wait && !hold && q > 20) return;
  if (q < 1) return;
  pr.setProperty('OWNER_DAY', day);
  const me = Session.getEffectiveUser().getEmail();
  MailApp.sendEmail({ to: me, subject: 'AFB · ' + wait + ' email khách đang chờ gửi' + (hold ? ', ' + hold + ' email chờ duyệt' : ''), name: AFB.NAME,
    htmlBody: shell_('<p style="margin:0 0 12px">Tình hình gửi email hôm nay:</p><p style="margin:0 0 6px">▪ Email khách đang chờ gửi: <b>' + wait + '</b></p>' +
      (hold ? '<p style="margin:0 0 6px">▪ Email chờ duyệt (vượt giới hạn ' + AFB.LIMIT.HOUR + ' / giờ, ' + AFB.LIMIT.DAY + ' / ngày): <b>' + hold + '</b></p>' : '') +
      '<p style="margin:0 0 14px">▪ Lượt email còn lại: <b>' + q + '</b></p><p style="margin:0">Hệ thống tự gửi bù mỗi giờ khi có lượt mới.' +
      (hold ? ' Email chờ duyệt không tự gửi: anh/chị xem tab Khách, thấy đúng là khách thật thì bấm menu AFB ▸ Duyệt và gửi. Nhiều email lạ cùng lúc thường là có người phá, không cần duyệt.' : ' Không cần làm gì thêm.') + '</p>', '') });
}

/* ---------------- mẫu email ---------------- */
function esc_(s) { return String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]); }
function dear_(r) { return 'Kính gửi anh/chị' + (r[C.N] ? ' ' + esc_(r[C.N]) : '') + ','; }
/* địa chỉ web app: lấy từ cài đặt; chưa dán thì lấy từ bản đang chạy (khi gọi từ trang web) */
function webapp_() { let w = PropertiesService.getScriptProperties().getProperty('WEBAPP'); if (!w) try { w = ScriptApp.getService().getUrl(); } catch (x) { w = ''; } return w || ''; }
function unsubUrl_(k) { const w = webapp_(); return w ? w + '?a=huy&k=' + k : ''; }
function confirmUrl_(k) { const w = webapp_(); return w ? w + '?a=xn&k=' + k : ''; }
/* khối xác nhận nhận tin (trong email hướng dẫn khi khách đánh dấu ô nhận tin) */
function confirmBlock_(r) {
  const u = r[C.SUB] === 'Chờ xác nhận' ? confirmUrl_(r[C.UNS]) : ''; if (!u) return '';
  return '<p style="margin:0 0 12px">Anh/chị đã chọn nhận tin khi AFB có ứng dụng mới. Bấm nút dưới đây để xác nhận; không bấm thì AFB sẽ không gửi bản tin.</p>' + btn_(u, 'Xác nhận nhận tin', false) + '<div style="height:8px"></div>';
}
function btn_(href, txt, solid) {
  return '<table role="presentation" cellpadding="0" cellspacing="0" style="display:inline-table;margin:0 8px 10px 0"><tr><td style="background:' + (solid ? '#1F5BD8' : '#ffffff') + ';border:1px solid #1F5BD8;border-radius:10px">' +
    '<a href="' + href + '" style="display:inline-block;padding:12px 20px;color:' + (solid ? '#ffffff' : '#1F5BD8') + ';text-decoration:none;font-weight:bold;font-size:15px">' + txt + '</a></td></tr></table>';
}
function shell_(body, unsub) {
  return '<!doctype html><html lang="vi"><body style="margin:0;padding:0;background:#F3F5F8">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F3F5F8"><tr><td align="center" style="padding:24px 12px">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid #E3E7EC;border-radius:14px;font-family:Arial,Helvetica,sans-serif;color:#1B2430">' +
    '<tr><td style="padding:22px 28px;border-bottom:1px solid #E3E7EC"><table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="padding-right:10px"><img src="' + AFB.LOGO + '" width="36" height="36" alt="AFB" style="display:block;border-radius:9px"></td>' +
    '<td style="font-size:18px;font-weight:bold;color:#14213D">AFB<span style="font-weight:normal;color:#6B7684;font-size:13px">&nbsp;&nbsp;Application for Business</span></td></tr></table></td></tr>' +
    '<tr><td style="padding:26px 28px 10px;font-size:15px;line-height:1.65">' + body + '</td></tr>' +
    '<tr><td style="padding:16px 28px 22px;border-top:1px solid #E3E7EC;font-size:12.5px;line-height:1.6;color:#6B7684"><a href="' + AFB.SITE + '" style="color:#1F5BD8;text-decoration:none">Trang AFB</a>' +
    (unsub ? '<br>Anh/chị nhận email này vì đã đăng ký trên trang AFB. <a href="' + unsub + '" style="color:#6B7684">Huỷ nhận tin</a>' : '') +
    '</td></tr></table></td></tr></table></body></html>';
}
const SIGN = '<p style="margin:0 0 14px">Nếu cần hỗ trợ, anh/chị chỉ cần trả lời email này.</p><p style="margin:0 0 14px">Chúc anh/chị một ngày tốt lành.</p><p style="margin:0 0 18px">Trân trọng,<br><b>AFB · Application for Business</b></p>';
const ABOUT = '<p style="margin:0 0 14px">AFB chia sẻ các ứng dụng cho doanh nghiệp, xây bằng Claude Code. Người sáng lập vừa xây các ứng dụng này, vừa dùng chúng mỗi ngày trong chính công việc của mình. Vì vậy, mọi ứng dụng trên AFB đều đã được dùng thật trước khi chia sẻ, bảo đảm tính thực tế và khả năng ứng dụng cao.</p>';

function mailGuide_(r, page) {
  const pg = AFB.PAGES[page] || { ten: 'ứng dụng', url: AFB.SITE }, link = pg.url + '?mo=' + r[C.TOK], f = guideFile_(page);
  const att = 'Toàn bộ hướng dẫn nằm trong tệp HTML đính kèm email này. Anh/chị tải tệp về máy tính, vui lòng mở bằng trình duyệt Chrome hoặc Edge để xem hướng dẫn, kể cả khi không có mạng.';
  const html = shell_('<p style="margin:0 0 14px">' + dear_(r) + '</p><p style="margin:0 0 14px">Cảm ơn anh/chị đã quan tâm tới AFB.</p>' + ABOUT +
    (f ? '<p style="margin:0 0 14px">' + att + '</p>' : '') +
    '<p style="margin:0 0 18px">' + (f ? 'Anh/chị cũng có thể bấm nút dưới đây để mở hướng dẫn cài đặt <b>' + esc_(pg.ten) + '</b> trên trang AFB. ' : 'Anh/chị bấm nút dưới đây để mở toàn bộ hướng dẫn cài đặt <b>' + esc_(pg.ten) + '</b>, gồm các bước có hoạt ảnh, ảnh thật và prompt soạn sẵn. ') +
    'Đường link dùng được trên mọi máy, anh/chị nên giữ email này để mở lại khi cần.</p>' +
    btn_(link, 'Mở hướng dẫn cài đặt', true) + '<div style="height:12px"></div>' + confirmBlock_(r) + SIGN, r[C.SUB] === 'Có' ? unsubUrl_(r[C.UNS]) : '');
  return { subject: 'AFB · Hướng dẫn cài đặt ' + pg.ten, html, files: f ? [f] : [],
    text: (f ? att + '\n\n' : '') + 'Mở hướng dẫn cài đặt ' + pg.ten + ': ' + link };
}
function mailSub_(r) {
  const cu = r[C.SUB] === 'Chờ xác nhận' ? confirmUrl_(r[C.UNS]) : '';
  if (cu) {
    const h = shell_('<p style="margin:0 0 14px">' + dear_(r) + '</p><p style="margin:0 0 14px">Email này vừa được dùng để đăng ký nhận tin trên trang AFB. Anh/chị bấm nút dưới đây để xác nhận.</p>' +
      btn_(cu, 'Xác nhận nhận tin', true) + '<div style="height:12px"></div><p style="margin:0 0 14px;color:#6B7684;font-size:13.5px">Nếu không phải anh/chị đăng ký, chỉ cần bỏ qua email này. AFB sẽ không gửi thêm gì.</p>' + SIGN, '');
    return { subject: 'AFB · Xác nhận đăng ký nhận tin', html: h, text: 'Xác nhận đăng ký nhận tin AFB: ' + cu + '\n\nNếu không phải anh/chị đăng ký, chỉ cần bỏ qua email này.' };
  }
  const html = shell_('<p style="margin:0 0 14px">' + dear_(r) + '</p><p style="margin:0 0 14px">Cảm ơn anh/chị đã đăng ký nhận tin từ AFB.</p>' + ABOUT +
    '<p style="margin:0 0 18px">Mỗi khi AFB mở thêm ứng dụng hoặc có bản cập nhật, anh/chị sẽ nhận một email ngắn kèm đường link xem intro.</p>' +
    btn_(AFB.INTRO, 'Xem intro AFB', true) + '<div style="height:12px"></div>' + SIGN, unsubUrl_(r[C.UNS]));
  return { subject: 'AFB · Cảm ơn anh/chị đã đăng ký nhận tin', html, text: 'Xem intro AFB: ' + AFB.INTRO };
}
function mailUpdate_(u, r, unsub) {
  const body = String(u[2]).split(/\n+/).map(t => '<p style="margin:0 0 14px">' + esc_(t) + '</p>').join('');
  const img = u[5] ? '<img src="' + esc_(u[5]) + '" alt="" width="544" style="display:block;width:100%;max-width:544px;height:auto;border-radius:10px;border:1px solid #E3E7EC;margin:0 0 18px">' : '';
  const html = shell_('<p style="margin:0 0 14px">' + dear_(r) + '</p><h2 style="margin:0 0 14px;font-size:20px;line-height:1.35;color:#14213D">' + esc_(u[1]) + '</h2>' + img + body +
    (u[3] ? btn_(esc_(u[3]), 'Xem intro', true) : '') + (u[4] ? btn_(esc_(u[4]), 'Mở ứng dụng', false) : '') + '<div style="height:12px"></div>' + SIGN, unsub);
  return { subject: 'AFB · ' + u[1], html, text: u[1] + '\n\n' + u[2] + (u[3] ? '\n\nXem intro: ' + u[3] : '') };
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
