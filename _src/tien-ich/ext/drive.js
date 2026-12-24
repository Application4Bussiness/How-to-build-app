/* Mã dán vào Apps Script của người dùng. __KHOA__ được thay bằng khoá riêng của từng máy khi bấm Sao chép mã. */
const MA_DRIVE = `// AFB Tải hồ sơ thầu — lưu tệp vào Google Drive của bạn và gửi báo cáo bằng email của bạn.
const KHOA = '__KHOA__';
const THU_MUC = 'Ho so thau';

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  if (d.khoa !== KHOA) return tra({ ok: false, error: 'Mã trong Apps Script không khớp với tiện ích trên máy này. Hãy sao chép lại mã rồi triển khai phiên bản mới' });
  try {
    if (d.lenh === 'mail') return tra(guiMail(d));
    const goc = thuMuc(DriveApp.getRootFolder(), THU_MUC);
    if (d.lenh === 'thu') return tra({ ok: true, ban: 2, url: goc.getUrl() });
    const p = String(d.path).split('/'), ten = p.pop();
    let noi = goc;
    p.forEach(function (x) { noi = thuMuc(noi, x); });
    const cu = noi.getFilesByName(ten);
    const f = noi.createFile(Utilities.newBlob(Utilities.base64Decode(d.b64), String(d.mime).split(';')[0], ten));
    while (cu.hasNext()) { const c = cu.next(); if (c.getId() !== f.getId()) c.setTrashed(true); }
    return tra({ ok: true, url: f.getUrl(), dir: noi.getUrl() });
  } catch (loi) { return tra({ ok: false, error: String(loi.message || loi) }); }
}
function guiMail(d) {
  const nho = CacheService.getScriptCache();
  if (d.id && nho.get(d.id)) return { ok: true };   // báo cáo này đã gửi, không gửi lặp
  MailApp.sendEmail({ to: d.to, cc: d.cc || '', subject: d.tieuDe, htmlBody: d.html, name: 'AFB Tải hồ sơ thầu' });
  if (d.id) nho.put(d.id, '1', 21600);
  return { ok: true };
}
function thuMuc(cha, ten) {
  const khoa = LockService.getScriptLock(); khoa.waitLock(30000);
  try { const co = cha.getFoldersByName(ten); return co.hasNext() ? co.next() : cha.createFolder(ten); } finally { khoa.releaseLock(); }
}
function tra(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function doGet() { return ContentService.createTextOutput('AFB Tải hồ sơ thầu đang chạy.'); }
`;
