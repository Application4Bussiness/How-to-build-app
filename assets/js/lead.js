/* AFB · mở khoá hướng dẫn bằng email, đăng ký nhận tin ứng dụng mới
   Luồng: khách nhập email ⇒ máy chủ gửi email có đường link mở khoá (…?mo=<mã>) ⇒ khách bấm link ⇒ máy chủ xác nhận mã ⇒ trang mở.
   Hết lượt Gmail trong ngày ⇒ email vào hàng chờ, sang ngày tự gửi (máy chủ trả mail: 'queued').
   - LEAD.open(sau, kieu): mở hộp nhập email; kieu 'sub' = chỉ đăng ký nhận tin.
   - LEAD.ok(): máy này đã mở khoá (bấm link trong email). Lớp html.lead-ok bật khi đã mở.
   - [data-lead] mở hộp nhận hướng dẫn, [data-lead="sub"] mở hộp nhận tin. GATE = nút chỉ chạy khi đã mở khoá.
   - Trang có #p2 (hướng dẫn) ⇒ phần II–IV bị khoá, hiện thẻ mở khoá trước #p2.
   - Máy chủ: Apps Script _backend/lead/Code.gs, địa chỉ web app điền vào API. Trống = chế độ thử. */
(function () {
  'use strict';
  const API = '';
  const KL = 'afb_lead', KO = 'afb_open';
  const GATE = '.pr button.cp, .pr button.dm, .pr button.ex, #allPrompts, #dlRules';
  const $ = (s, r) => (r || document).querySelector(s);
  const jget = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  const jput = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
  const PAGE = document.body.dataset.page || '';
  /* chưa có địa chỉ máy chủ ⇒ không khoá gì (trang vẫn dùng bình thường) */
  const opened = () => { if (!API) return true; const o = jget(KO); return !!(o && (o[PAGE] || o['*'])); };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const mark = () => { document.documentElement.classList.toggle('lead-ok', opened()); paintGate(); };

  const TX = {
    guide: { h: 'Mở hướng dẫn đầy đủ', s: 'Nhập email, AFB gửi cho bạn một đường link. Bấm link trong email là toàn bộ hướng dẫn và prompt mở ra trên trang này.', b: 'Gửi link mở hướng dẫn', m: false },
    sub: { h: 'Nhận tin ứng dụng mới', s: 'Mỗi khi AFB mở thêm ứng dụng hoặc có bản cập nhật, bạn nhận một email ngắn kèm đường link xem intro.', b: 'Đăng ký nhận tin', m: true }
  };
  let box, after = null, kind = 'guide';
  function build() {
    box = document.createElement('div'); box.className = 'lm'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-labelledby', 'lmh');
    box.innerHTML =
      '<div class="lbox"><button type="button" class="lx" aria-label="Đóng">×</button>' +
      '<form class="lf" novalidate>' +
      '<div class="lic"><svg><use href="#i-mail"/></svg></div>' +
      '<h3 id="lmh"></h3><p class="ls"></p>' +
      '<label>Email <b>*</b><input name="e" type="email" inputmode="email" autocomplete="email" placeholder="ten@congty.vn" required></label>' +
      '<div class="l2"><label>Họ và tên<input name="n" autocomplete="name" placeholder="Nguyễn Văn A"></label>' +
      '<label>Công ty<input name="c" autocomplete="organization" placeholder="Tên công ty"></label></div>' +
      '<input name="w" class="lhp" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<label class="lck"><input name="m" type="checkbox"><span>Nhận email khi AFB có ứng dụng và bản cập nhật mới. Huỷ được bất cứ lúc nào.</span></label>' +
      '<p class="lerr" hidden></p>' +
      '<button class="btn p" type="submit"><svg class="ic"><use href="#i-send"/></svg><span class="lbt"></span></button>' +
      '<p class="lnote">AFB chỉ dùng thông tin này để gửi hướng dẫn và tin về ứng dụng, không chia sẻ cho bên khác.</p>' +
      '</form><div class="ldone" hidden></div></div>';
    document.body.appendChild(box);
    const f = $('form', box);
    $('.lx', box).onclick = close;
    box.addEventListener('click', e => { if (e.target === box) close(); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && box.classList.contains('on')) close(); });
    f.onsubmit = e => { e.preventDefault(); submit(f); };
  }
  function open(cb, k) {
    if (!box) build();
    kind = k === 'sub' ? 'sub' : 'guide'; const t = TX[kind];
    after = typeof cb === 'function' ? cb : null;
    $('#lmh', box).textContent = t.h; $('.ls', box).textContent = t.s; $('.lbt', box).textContent = t.b;
    const f = $('form', box), v = jget(KL);
    f.hidden = false; $('.ldone', box).hidden = true;
    if (v) { f.e.value = v.e || ''; f.n.value = v.n || ''; f.c.value = v.c || ''; }
    f.m.checked = t.m || !!(v && v.m);
    $('.lerr', box).hidden = true;
    box.classList.add('on'); document.documentElement.classList.add('lm-on');
    setTimeout(() => f.e.focus(), 120);
  }
  function close() {
    if (!box) return; box.classList.remove('on'); document.documentElement.classList.remove('lm-on');
    const cb = after; after = null; if (cb && opened()) setTimeout(cb, 60);
  }
  function sentText(e, st) {
    return st === 'sent' ? 'AFB vừa gửi email tới <b>' + esc(e) + '</b>. Bạn mở email và bấm <b>Mở hướng dẫn</b> để xem toàn bộ trên trang này. Nếu chưa thấy, xem thêm mục Quảng cáo hoặc Spam.'
      : 'Hôm nay hộp thư gửi đã hết lượt. Email có đường link mở hướng dẫn sẽ tới <b>' + esc(e) + '</b> trong vòng 24 giờ.';
  }
  /* màn hình sau khi gửi */
  function done(d, st) {
    const el = $('.ldone', box);
    const h = kind === 'sub' ? 'Đã đăng ký nhận tin' : (st === 'sent' ? 'Kiểm tra hộp thư của bạn' : 'Đã ghi nhận email của bạn');
    const s = kind === 'sub' ? (st === 'sent' ? 'AFB vừa gửi email xác nhận tới <b>' + esc(d.e) + '</b>.' : 'Email xác nhận sẽ tới <b>' + esc(d.e) + '</b> trong vòng 24 giờ.') : sentText(d.e, st);
    el.innerHTML = '<div class="lic ok"><svg><use href="#i-' + (kind === 'sub' ? 'check' : 'mail') + '"/></svg></div><h3></h3><p class="ls">' + s + '</p>' +
      (!API && kind === 'guide' ? '<button type="button" class="btn p ldemo">Bản thử: mở như khi bấm link trong email</button>' : '') +
      '<button type="button" class="btn lgo">Đóng</button>';
    $('h3', el).textContent = h;
    $('form', box).hidden = true; el.hidden = false;
    $('.lgo', el).onclick = close; $('.lgo', el).focus();
    const dm = $('.ldemo', el); if (dm) dm.onclick = () => { unlock('demo'); close(); };
  }

  async function submit(f) {
    const d = { e: f.e.value.trim().toLowerCase(), n: f.n.value.trim().slice(0, 80), c: f.c.value.trim().slice(0, 120), m: f.m.checked ? 1 : 0, k: kind, p: PAGE, u: location.href.split(/[?#]/)[0].slice(0, 200), w: f.w.value, rid: Date.now().toString(36) + Math.random().toString(36).slice(2, 6) };
    const err = $('.lerr', box);
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(d.e)) { err.textContent = 'Email chưa đúng, bạn kiểm tra lại giúp.'; err.hidden = false; f.e.focus(); return; }
    if (kind === 'sub' && !d.m) { err.textContent = 'Bạn đánh dấu ô nhận email để đăng ký nhận tin.'; err.hidden = false; return; }
    const btn = $('button[type=submit]', f), lb = $('.lbt', f); btn.disabled = true; lb.textContent = 'Đang gửi…';
    let st = 'queued';
    if (API) {
      const r = await call(d);
      btn.disabled = false; lb.textContent = TX[kind].b;
      if (!r) { err.textContent = 'Chưa gửi được, mạng đang chậm. Bạn bấm gửi lại giúp.'; err.hidden = false; return; }
      if (r.err) { err.textContent = r.err; err.hidden = false; return; }
      st = r.mail === 'sent' ? 'sent' : 'queued';
    } else { btn.disabled = false; lb.textContent = TX[kind].b; }
    jput(KL, { e: d.e, n: d.n, c: d.c, m: d.m, p: PAGE, st, at: new Date().toISOString() });
    document.dispatchEvent(new CustomEvent('afb-lead'));
    done(d, st); paintGate();
  }
  async function call(d) {
    try {
      const r = await fetch(API, { method: 'POST', body: JSON.stringify(d), headers: { 'Content-Type': 'text/plain;charset=utf-8' } });
      const j = await r.json(); return j && (j.ok || j.err) ? j : null;
    } catch (e) { return null; }
  }
  function unlock(tok) { const o = jget(KO) || {}; o[PAGE || '*'] = tok; jput(KO, o); mark(); }

  /* bấm link trong email: …?mo=<mã> ⇒ máy chủ kiểm mã ⇒ mở */
  async function fromLink() {
    const q = new URLSearchParams(location.search), k = q.get('mo'); if (!k) return;
    history.replaceState(null, '', location.pathname + location.hash);
    if (!API) { unlock('demo'); return; }
    let ok = false;
    try { const r = await fetch(API + '?a=mo&k=' + encodeURIComponent(k) + '&p=' + encodeURIComponent(PAGE)); const j = await r.json(); ok = !!(j && j.ok); } catch (e) { }
    if (ok) { unlock(k); toast('Đã mở toàn bộ hướng dẫn. Lần sau vào trang trên máy này không cần mở lại.'); const g = $('#p2'); if (g) setTimeout(() => g.scrollIntoView({ behavior: 'smooth' }), 400); }
    else toast('Đường link này đã hết hạn hoặc không đúng. Bạn nhập email để nhận link mới.');
  }
  function toast(m) { let t = $('#toast'); if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); } t.textContent = m; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 5200); }

  /* thẻ khoá đặt trước phần II của hướng dẫn */
  function paintGate() {
    const p2 = $('#p2'); if (!p2) return;
    let g = $('#lgate'); if (opened()) { if (g) g.remove(); return; }
    if (!g) { g = document.createElement('div'); g.id = 'lgate'; g.className = 'lgate'; p2.before(g); }
    const v = jget(KL), wait = v && v.p === PAGE && v.e;
    g.innerHTML = '<div class="lgi"><svg><use href="#i-lock-keyhole"/></svg></div>' +
      (wait ? '<h3>Mở email để xem tiếp</h3><p>' + sentText(v.e, v.st) + '</p><div class="lga"><button class="btn p" data-lead>Gửi lại email</button><button class="btn" data-lead>Dùng email khác</button></div>'
        : '<h3>Phần còn lại dành cho người đăng ký</h3><p>Phần II đến IV gồm các bước cài đặt, ảnh thật và toàn bộ prompt. Nhập email để nhận đường link mở hướng dẫn đầy đủ.</p><div class="lga"><button class="btn p" data-lead><svg class="ic"><use href="#i-mail"/></svg>Nhận link mở hướng dẫn</button></div>');
  }

  window.LEAD = { open, ok: opened, who: () => jget(KL) };
  document.addEventListener('click', e => {
    const t = e.target.closest ? e.target : e.target.parentElement;
    const g = t && t.closest(GATE);
    if (g && !opened()) { e.preventDefault(); e.stopImmediatePropagation(); open(() => g.click(), 'guide'); return; }
    const b = t && t.closest('[data-lead]');
    if (b) { e.preventDefault(); open(null, b.dataset.lead); }
  }, true);
  /* chưa nối máy chủ ⇒ ẩn khối đăng ký để không nhận email mà không gửi được */
  if (!API) document.querySelectorAll('.subs, [data-lead]').forEach(el => { el.hidden = true; });
  mark(); fromLink();
})();
