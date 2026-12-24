const $ = id => document.getElementById(id), gui = m => chrome.runtime.sendMessage(m);
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, ' ').trim();
const el = (t, o, ...c) => { const e = Object.assign(document.createElement(t), o || {}); e.append(...c.filter(x => x != null && x !== '')); return e; };
const ngay = s => /^\d{4}-/.test(s || '') ? s.slice(8, 10) + '/' + s.slice(5, 7) + '/' + s.slice(0, 4) : String(s || '').slice(0, 10);
const LOAI = ['Bệnh viện', 'Trung tâm y tế', 'Phòng khám khu vực'], BUOC = { kh: 'Kế hoạch', tb: 'Đang mời thầu', mo: 'Đã đóng, chờ kết quả', kq: 'Có kết quả' };
const DS = CSYT.map(r => ({ n: r[0], l: r[1], p: r[2], o: r[3], q: norm(r.join(' ')), k: norm(r[0]) + '|' + r[2] }));
let X = { st: {}, bv: [], pk: {}, cf: {} };

/* ── bệnh viện ── */
const opt = (v, t) => el('option', { value: v, textContent: t });
$('vung').append(opt('', 'Cả nước'), ...VUNG.map((v, i) => opt(i, v[0])));
function veTinh() { const v = $('vung').value; $('tinh').replaceChildren(opt('', 'Mọi tỉnh, thành phố'), ...(v === '' ? VUNG.flatMap(x => x[1]) : VUNG[v][1]).slice().sort((a, b) => a.localeCompare(b, 'vi')).map(p => opt(p, p))); }
veTinh();
function locBV() {
  const v = $('vung').value, t = $('tinh').value, l = $('loai').value, w = norm($('tim').value).split(' ').filter(Boolean);
  return DS.filter(d => (v === '' || VUNG[v][1].includes(d.p)) && (!t || d.p === t) && (l === '' || d.l === +l) && w.every(x => d.q.includes(x)));
}
function veChon() {
  const L = locBV(), co = new Set(X.bv.map(h => h.k)), them = L.filter(d => !co.has(d.k));
  $('dem').textContent = L.length + ' cơ sở';
  const hep = $('tinh').value || norm($('tim').value).length > 2; $('themhet').hidden = !them.length || !hep || them.length > 100; $('themhet').textContent = 'Thêm cả ' + them.length + ' cơ sở';
  $('themhet').onclick = () => gui({ t: 'themBV', ds: them.map(d => ({ n: d.n, p: d.p })) });
  $('kq').replaceChildren(...L.slice(0, 200).map(d => el('li', {}, el('div', {}, d.n, el('small', {}, d.p + (d.o ? ' (' + d.o + ' cũ)' : ''))),
    co.has(d.k) ? el('button', { className: 'co', textContent: 'Đang theo dõi', disabled: true }) : el('button', { textContent: 'Thêm', onclick: () => gui({ t: 'themBV', ds: [{ n: d.n, p: d.p }] }) }))));
  if (L.length > 200) $('dem').textContent += ', đang hiện 200. Chọn tỉnh hoặc gõ tên để thu hẹp';
}
$('vung').onchange = () => { veTinh(); veChon(); }; for (const i of ['tinh', 'loai']) $(i).onchange = veChon; $('tim').oninput = veChon;
$('timmsc').onclick = async () => {
  const v = $('tim').value.trim(), U = $('kqmsc'); U.hidden = false;
  if (norm(v).length < 3) { U.replaceChildren(el('li', {}, 'Gõ tên đơn vị vào ô tìm kiếm phía trên trước.')); return $('tim').focus(); }
  $('timmsc').disabled = true; U.replaceChildren(el('li', {}, 'Đang tìm trên muasamcong, chờ khoảng 20 giây'));
  const r = await gui({ t: 'timTen', v }); $('timmsc').disabled = false;
  if (!r.ok || !r.ds.length) return U.replaceChildren(el('li', {}, r.ok ? 'Không thấy chủ đầu tư nào có tên gần giống.' : r.error));
  U.replaceChildren(...r.ds.map(c => el('li', {}, el('div', {}, c.name, el('small', {}, c.prov)), el('button', { textContent: 'Thêm', onclick: async e => { await gui({ t: 'themBV', ds: [{ n: c.name, p: c.prov, code: c.code }] }); e.target.textContent = 'Đã thêm'; e.target.disabled = true; } }))));
};
function veBV() {
  $('sobv').textContent = X.bv.length ? '(' + X.bv.length + ')' : ''; $('rong').hidden = !!X.bv.length;
  $('bv').replaceChildren(...[...X.bv].sort((a, b) => (b.st === 'chonten') - (a.st === 'chonten') || a.p.localeCompare(b.p, 'vi') || a.n.localeCompare(b.n, 'vi')).map(h => {
    const so = Object.values(X.pk).filter(p => norm(p.inv) === norm(h.name || h.n)).length;
    const d = el('div', {}, h.name || h.n, el('small', {}, [h.p, h.st === 'chonten' ? 'Chọn đúng tên trên muasamcong:' : h.st === 'loi' ? h.note : h.last ? 'rà ngày ' + ngay(h.last) + ', ' + so + ' gói' : 'chờ rà lần đầu'].filter(Boolean).join(' · ')));
    if (h.st === 'chonten') d.append(el('div', { className: 'goiy' }, ...h.cand.map(c => el('button', { textContent: c.name + (c.prov ? ' (' + c.prov + ')' : ''), onclick: () => gui({ t: 'chonTen', k: h.k, name: c.name, code: c.code }) }))));
    return el('li', {}, el('i', { className: h.st || (h.last ? 'xong' : '') }), d, el('button', { textContent: 'Bỏ', onclick: () => gui({ t: 'boBV', ks: [h.k] }) }));
  }));
}

/* ── gói thầu ── */
const ST = p => p.st === 'moi' ? 'Chưa tải' : p.st === 'cho' ? 'Chờ tải' : p.st === 'dang' ? 'Đang tải' : p.st === 'xong' ? 'Đã tải ' + p.note : p.note || 'Lỗi';
function locGoi() {
  const t = $('g-t').value, b = $('g-bv').value, s = $('g-st').value, w = norm($('g-q').value).split(' ').filter(Boolean), h = $('g-hop').checked;
  return Object.values(X.pk).filter(p => (!t || p.t === t) && (!b || p.inv === b) && (!s || p.st === s) && (!h || (p.hop || []).length) && (!w.length || (q => w.every(x => q.includes(x)))(norm([p.no, p.name, p.inv, p.win].join(' ')))))
    .sort((a, c) => String(c.pub || c.at).localeCompare(String(a.pub || a.at)));
}
function veGoi() {
  const I = [...new Set(Object.values(X.pk).map(p => p.inv).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'vi')), cu = $('g-bv').value;
  $('g-bv').replaceChildren(opt('', 'Mọi bệnh viện'), ...I.map(x => opt(x, x))); $('g-bv').value = I.includes(cu) ? cu : '';
  const L = locGoi(), chua = L.filter(p => p.st === 'moi' || p.st === 'loi');
  $('g-rong').hidden = !!Object.keys(X.pk).length; $('g-dem').textContent = L.length + ' gói' + (L.length > 300 ? ', đang hiện 300' : '');
  $('g-tai').hidden = !chua.length || !!X.st.busy; $('g-tai').textContent = 'Tải ' + chua.length + ' gói chưa có hồ sơ'; $('g-tai').onclick = () => taiNos(chua.map(p => p.no));
  $('goi').closest('table').classList.toggle('kgia', !L.some(p => p.price));
  $('goi').replaceChildren(...L.slice(0, 300).map(p => el('tr', {}, el('td', {}, ngay(p.pub)),
    el('td', {}, el('b', {}, p.name || p.no), el('small', {}, p.no + (p.win ? ' · trúng thầu: ' + p.win : '')), ...(p.hop && p.hop.length ? [el('mark', {}, p.hop.slice(0, 3).join(', '))] : [])),
    el('td', {}, p.inv || '', el('small', {}, p.prov || '')), el('td', {}, BUOC[p.t] || '', el('small', {}, p.t === 'tb' && p.close ? 'đóng ' + ngay(p.close) : '')),
    el('td', { className: 'so' }, p.price ? Number(p.price).toLocaleString('vi-VN') : ''), el('td', {}, el('i', { className: p.st }), ' ' + ST(p)),
    el('td', {}, el('button', { textContent: p.st === 'moi' ? 'Tải' : p.st === 'cho' ? 'Bỏ' : 'Tải lại', disabled: p.st === 'dang' || !!X.st.busy, onclick: () => p.st === 'cho' ? gui({ t: 'boGoi', nos: [p.no] }) : taiNos([p.no]) })))));
}
async function taiNos(nos) { await gui({ t: 'xepTai', nos }); const r = await gui({ t: 'tai' }); if (!r.ok) loi(r.error); }
for (const i of ['g-t', 'g-bv', 'g-st', 'g-hop']) $(i).onchange = veGoi; $('g-q').oninput = veGoi;
$('themso').onclick = async () => {
  const r = await gui({ t: 'themSo', v: $('so').value });
  $('so-bao').textContent = !r.thay ? 'Chưa thấy số gói nào. Số gói gồm IB hoặc PL và 10 chữ số.' : r.n ? 'Đã nhận ' + r.n + ' gói' : 'Các gói này đã có trong bảng';
  if (r.n) { $('so').value = ''; gui({ t: 'tai' }); }
};

/* ── mặt hàng ── */
const dsKw = () => [...new Set($('kw').value.split('\n').map(x => x.trim()).filter(Boolean))];
let bo = new Set();
function veKw() { $('kwds').replaceChildren(...dsKw().map(k => { const c = el('input', { type: 'checkbox', checked: !bo.has(k), onchange: () => { c.checked ? bo.delete(k) : bo.add(k); } }); return el('li', {}, el('label', {}, c, k)); })); }
const luuKw = () => { veKw(); gui({ t: 'cf', v: { kw: dsKw() } }); };
$('kw').oninput = luuKw;
$('nhom').append(...MAT_HANG.map(g => el('button', { textContent: g[0], onclick: () => { $('kw').value = [...new Set([...dsKw(), ...g[1]])].join('\n'); luuKw(); } })));
$('login').onclick = () => gui({ t: 'login' });
$('taikq').onclick = async () => {
  const kws = dsKw().filter(k => !bo.has(k)), from = $('tu').value, to = $('den').value;
  if (!kws.length) return $('kw').focus(); if (!from || !to || from > to) return $('tu').focus();
  const r = await gui({ t: 'kq', kws, from, to }); if (!r.ok) loi(r.error);
};

/* ── cài đặt ── */
const WANT = [['Kế hoạch, thông báo, kết quả', 'tbmt,kh,kq'], ['Hồ sơ mời thầu', 'hsmt'], ['Làm rõ, tiền đấu thầu, kiến nghị', 'lamro'], ['Biên bản mở thầu', 'mo'], ['Excel hàng hóa, nhà thầu', 'nt,hh'], ['Quyết định, báo cáo đánh giá', 'qd']];
$('want').append(...WANT.map(w => el('label', {}, el('input', { type: 'checkbox', value: w[1] }), w[0])));
$('want').onchange = () => { const B = [...$('want').querySelectorAll('input')], C = B.filter(b => b.checked); if (!C.length) { B[0].checked = true; C.push(B[0]); } gui({ t: 'cf', v: { want: C.length === B.length ? null : C.flatMap(b => b.value.split(',')) } }); };
for (let h = 6; h < 21; h++) $('gio').append(opt(h, h + ' giờ'));
for (const i of ['auto', 'tuTai', 'khop', 'show']) $(i).onchange = e => gui({ t: 'cf', v: { [i]: e.target.checked } });
for (const i of ['gio', 'lui', 'max']) $(i).onchange = e => gui({ t: 'cf', v: { [i]: +e.target.value } });
document.querySelectorAll('[name=noi]').forEach(r => { r.onchange = () => { if (r.value !== 'may' && !X.cf.drive) { $('d-bao').textContent = 'Hãy nối Google Drive trước, theo 4 bước bên dưới'; document.querySelector('[name=noi][value=may]').checked = true; return $('drive').focus(); } gui({ t: 'cf', v: { noi: r.value } }); }; });
$('copy').onclick = async () => { await navigator.clipboard.writeText(MA_DRIVE.replace('__KHOA__', X.cf.khoa)); $('copy').textContent = 'Đã sao chép'; setTimeout(() => { $('copy').textContent = 'Sao chép mã'; }, 2000); };
$('noidrive').onclick = async () => {
  const u = $('drive').value.trim(), B = $('d-bao');
  if (!/^https:\/\/script\.google\.com\/.*\/exec$/.test(u)) { B.textContent = 'URL phải bắt đầu bằng https://script.google.com và kết thúc bằng /exec'; return; }
  const cu = X.cf.drive; B.textContent = 'Đang kiểm tra'; await gui({ t: 'cf', v: { drive: u } });
  const r = await gui({ t: 'thuDrive' });
  if (!r.ok) { await gui({ t: 'cf', v: { drive: cu } }); B.textContent = r.error; return; }
  await gui({ t: 'cf', v: { noi: X.cf.noi === 'may' ? 'ca2' : X.cf.noi } }); B.replaceChildren('Đã nối. ', el('a', { href: r.url, target: '_blank', textContent: 'Mở thư mục Ho so thau trên Drive' }));
};
$('mo').onclick = () => chrome.downloads.showDefaultFolder();

/* ── báo cáo email ── */
let MLT = 0;   // câu báo vừa hiện thì giữ, không để trạng thái cũ ghi đè
const ML = () => Object.assign({}, MAIL0, X.cf.mail), luuMl = o => { X.cf.mail = Object.assign(ML(), o); return gui({ t: 'cf', v: { mail: X.cf.mail } }).then(xemMl); }, baoMl = s => { MLT = s ? Date.now() : 0; $('e-bao').textContent = s; };
$('e-loai').append(...LOAI_BC.map(l => el('label', {}, el('input', { type: 'checkbox', value: l[0] }), l[1])));
$('e-loai').onchange = () => { const L = [...$('e-loai').querySelectorAll('input')], C = L.filter(b => b.checked); if (!C.length) { L[0].checked = true; C.push(L[0]); } luuMl({ loai: C.map(b => b.value) }); };
$('e-tinh').append(opt('', 'Thêm vùng hoặc tỉnh, thành phố'), ...VUNG.map((v, i) => { const g = el('optgroup', { label: v[0] }); g.append(opt('v' + i, 'Cả vùng ' + v[0]), ...v[1].map(p => opt(p, p))); return g; }));
$('e-tinh').onchange = e => { const v = e.target.value; e.target.value = ''; if (v) luuMl({ tinh: [...new Set([...ML().tinh, ...(/^v\d$/.test(v) ? VUNG[v[1]][1] : [v])])] }).then(veMl); };
/* địa chỉ hợp lệ mới lưu; trả về lỗi đầu tiên */
const loiMl = () => { const to = tachMail($('e-to').value), cc = tachMail($('e-cc').value), s = [...to, ...cc].find(x => !laMail(x)); return s ? 'Địa chỉ email chưa đúng: ' + s : !to.length ? 'Nhập email người nhận' : to.length + cc.length > 20 ? 'Mỗi báo cáo gửi tối đa 20 địa chỉ' : ''; };
const luuDC = async () => { const s = loiMl(); baoMl(s); if (!s) await luuMl({ to: tachMail($('e-to').value).join(', '), cc: tachMail($('e-cc').value).join(', ') }); else if (!$('e-to').value.trim()) await luuMl({ to: '', bat: false }); return !s; };
for (const i of ['e-to', 'e-cc']) $(i).onchange = luuDC;
$('e-lich').onchange = e => luuMl({ lich: e.target.value }).then(veMl); $('e-thu').onchange = e => luuMl({ thu: +e.target.value });
for (const i of ['hop', 'rong']) $('e-' + i).onchange = e => luuMl({ [i]: e.target.checked });
$('e-bat').onchange = async e => {
  if (!e.target.checked) { await luuMl({ bat: false }); return veMl(); }
  if (!await luuDC()) { e.target.checked = false; return; }
  if (!X.cf.drive) { e.target.checked = false; return baoMl('Nối tài khoản Google trước, email được gửi từ tài khoản này'); }
  const d = new Date(); await gui({ t: 'cf', v: { auto: true } }); await luuMl({ bat: true, bd: new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10) }); veMl();
};
$('e-noi').onclick = () => { xem('cd'); $('copy').focus(); };
$('e-gui').onclick = async () => { if (!await luuDC()) return; const B = $('e-gui'); B.disabled = true; baoMl('Đang gửi'); const r = await gui({ t: 'thuMail' }); B.disabled = false; baoMl(r.ok ? 'Đã gửi tới ' + ML().to + (ML().cc ? ', đồng gửi ' + ML().cc : '') : r.error); };
async function xemMl() { if ($('v-em').hidden) return; const r = await gui({ t: 'xemMail' }); if (r.ok && $('e-xem').srcdoc !== r.html) $('e-xem').srcdoc = r.html; }
function veMl() {
  const m = ML(), s = X.st.mail, T = new Set(m.tinh), co = X.bv.filter(h => !T.size || T.has(h.p)).length, nha = new Set(X.bv.map(h => h.k)), them = T.size ? DS.filter(d => T.has(d.p) && d.l === 0 && !nha.has(d.k)) : [];
  $('e-bat').checked = m.bat; $('e-hop').checked = m.hop; $('e-rong').checked = m.rong; $('e-lich').value = m.lich; $('e-thu').value = m.thu; $('e-thu0').hidden = m.lich !== 'tuan'; $('e-noi').hidden = !!X.cf.drive;
  $('e-loai').querySelectorAll('input').forEach(b => { b.checked = m.loai.includes(b.value); });
  $('e-chip').replaceChildren(...m.tinh.map(p => el('button', { textContent: p + ' ✕', ariaLabel: 'Bỏ ' + p, onclick: () => luuMl({ tinh: ML().tinh.filter(x => x !== p) }).then(veMl) })));
  $('e-bv').textContent = (T.size ? 'Địa bàn đã chọn có ' : 'Chưa chọn địa bàn, báo cáo gồm toàn bộ ') + co + ' bệnh viện đang theo dõi.';
  $('e-them').hidden = !them.length; $('e-them').textContent = 'Theo dõi thêm ' + them.length + ' bệnh viện trong địa bàn'; $('e-them').onclick = () => gui({ t: 'themBV', ds: them.map(d => ({ n: d.n, p: d.p })) });
  if (Date.now() - MLT > 6000) $('e-bao').textContent = (m.bat && !X.cf.auto ? 'Mục Tự rà mỗi ngày đang tắt nên báo cáo chưa tự gửi.' : s && s.khi ? new Date(s.khi).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' }) + '. ' + s.kq : m.bat ? 'Báo cáo đầu tiên được gửi sau lượt rà soát kế tiếp.' : '');
}

/* ── khung chung ── */
let LOIT = 0; function loi(s) { LOIT = Date.now(); $('ts').textContent = s; }
function veTT() {
  const s = X.st; $('ti').className = s.busy ? 'dang' : ''; $('ra').hidden = !!s.busy; $('dung').hidden = !s.busy; $('ra').disabled = !X.bv.length && !Object.values(X.pk).some(p => p.st === 'cho');
  if (Date.now() - LOIT > 4000) $('ts').textContent = s.busy ? (s.msg || 'Đang chạy') + (s.job ? ': ' + s.job : '') : s.msg || (X.bv.length ? 'Sẵn sàng' : 'Bắt đầu bằng việc chọn bệnh viện cần theo dõi');
  $('timmsc').disabled = !!s.busy; $('taikq').disabled = !!s.busy; $('log').textContent = (s.log || []).join('\n');
  $('agent').textContent = s.agent ? 'VNeGP Agent đang chạy, tải được mọi tệp đính kèm.' : 'Máy này chưa chạy VNeGP Agent. Vẫn tải được thông báo, biên bản và Excel. Hồ sơ mời thầu và quyết định cần phần mềm này, chỉ có trên Windows.';
}
$('ra').onclick = async () => { const r = await gui({ t: X.bv.length ? 'ra' : 'tai' }); if (!r.ok) loi(r.error); };
$('dung').onclick = () => gui({ t: 'dung' });
const V = ['bv', 'goi', 'mh', 'em', 'cd'];
function xem(v) { if (!V.includes(v)) v = 'bv'; V.forEach(x => { $('v-' + x).hidden = x !== v; }); document.querySelectorAll('nav button').forEach(b => b.classList.toggle('on', b.dataset.v === v)); history.replaceState(null, '', '#' + v); if (v === 'em') xemMl(); }
addEventListener('hashchange', () => xem(location.hash.slice(1)));
document.querySelectorAll('nav button').forEach(b => { b.onclick = () => xem(b.dataset.v); });
async function nap(ch) {
  X = Object.assign(X, await chrome.storage.local.get(['st', 'bv', 'pk', 'cf']));
  veTT(); if (!ch || ch.bv) veChon(); if (!ch || ch.bv || ch.pk) { veBV(); veGoi(); } else if (ch.st && !!(ch.st.oldValue || {}).busy !== !!X.st.busy) veGoi();
  const c = X.cf; for (const i of ['auto', 'tuTai', 'khop', 'show']) $(i).checked = !!c[i]; for (const i of ['gio', 'lui', 'max']) $(i).value = c[i];
  document.querySelectorAll('[name=noi]').forEach(r => { r.checked = r.value === c.noi; });
  $('want').querySelectorAll('input').forEach(b => { b.checked = !c.want || c.want.includes(b.value.split(',')[0]); });
  if (!ch || ch.cf || ch.bv || JSON.stringify(((ch.st || {}).oldValue || {}).mail) !== JSON.stringify(X.st.mail)) veMl(); if (ch && (ch.pk || ch.bv)) xemMl();
  if (!ch) { $('e-to').value = ML().to; $('e-cc').value = ML().cc; $('drive').value = c.drive || ''; $('kw').value = (c.kw || []).join('\n'); veKw(); }
}
chrome.storage.onChanged.addListener((ch, a) => { if (a === 'local') { for (const k in ch) if (JSON.stringify(ch[k].newValue) === JSON.stringify(ch[k].oldValue)) delete ch[k]; nap(ch); } });
(async () => {
  const iso = d => { const t = new Date(Date.now() - d * 864e5); return new Date(t - t.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
  $('tu').value = iso(90); $('den').value = iso(0); xem(location.hash.slice(1)); await gui({ t: 'agent' }); await nap();
})();
