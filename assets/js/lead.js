/* AFB · mở hướng dẫn chi tiết bằng email, đăng ký nhận tin ứng dụng mới
   Luồng (18/12/2026, người dùng chốt): phần Tổng quan xem tự do ⇒ tới hướng dẫn chi tiết (phần II–IV) bấm là hiện ô điền email
   ⇒ điền xong mở ngay trên máy này + cuộn xuống bước 1 ⇒ máy chủ gửi email kèm tệp HTML toàn bộ hướng dẫn (19/12/2026, mở bằng Chrome / Edge)
     và đường link (…?mo=<mã>) để mở lại trên máy khác.
   Hết lượt Gmail trong ngày ⇒ email vào hàng chờ, sang ngày tự gửi. Khách không phải chờ email.
   - LEAD.open(sau, kieu): mở hộp; kieu 'sub' = đăng ký nhận tin. LEAD.ok(): máy này đã mở. html.lead-ok khi đã mở.
   - [data-lead] mở hộp hướng dẫn, [data-lead="sub"] hộp nhận tin. GATE = nút chỉ chạy khi đã mở.
     Link tới mục bên trong phần II–IV (mục lục, menu) khi chưa mở ⇒ hiện hộp điền email, xong cuộn tới đúng mục.
   - Máy chủ: Apps Script _backend/lead/Code.gs, địa chỉ web app điền vào API. Chưa có ⇒ vẫn khoá và mở được,
     email khách giữ trên máy (afb_lead_q) và tự gửi khi có máy chủ; khối "Nhận tin" ẩn. */
(function () {
  'use strict';
  const API = 'https://script.google.com/macros/s/AKfycbwVVq_Swap-fN-2wT_Ej72agKZN1TdYV2Zv12MEQXTuueuGOayozezS7WpnTWUiMTn_/exec';
  const KL = 'afb_lead', KO = 'afb_open', KQ = 'afb_lead_q';
  const GATE = '.pr button.cp, .pr button.dm, .pr button.ex, #allPrompts, #dlRules';
  const LOCKED = '#p2, #p3, #p4';
  const $ = (s, r) => (r || document).querySelector(s);
  const jget = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  const jput = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
  const PAGE = document.body.dataset.page || '';
  const opened = () => { const o = jget(KO); return !!(o && (o[PAGE] || o['*'])); };
  const mark = () => { document.documentElement.classList.toggle('lead-ok', opened()); paintGate(); };

  const TX = {
    guide: { h: 'Xem hướng dẫn cài đặt chi tiết', s: 'Điền email để mở 9 bước cài đặt ngay trên trang này. AFB gửi kèm tệp HTML toàn bộ hướng dẫn vào email để bạn xem lại trên máy khác.', b: 'Mở hướng dẫn', m: false },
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
      '<button class="btn p" type="submit"><svg class="ic"><use href="#i-arrow-right"/></svg><span class="lbt"></span></button>' +
      '<p class="lnote">AFB chỉ dùng thông tin này để gửi hướng dẫn và tin về ứng dụng, không chia sẻ cho bên khác.</p>' +
      '</form><div class="ldone" hidden></div></div>';
    document.body.appendChild(box);
    const f = $('form', box);
    $('.lx', box).onclick = () => { after = null; close(); };
    box.addEventListener('click', e => { if (e.target === box) { after = null; close(); } });
    addEventListener('keydown', e => { if (e.key === 'Escape' && box.classList.contains('on')) { after = null; close(); } });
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
    const cb = after; after = null; if (cb) setTimeout(cb, 80);
  }
  /* cuộn tới mục: trang hướng dẫn có AFB_PIN (tender.js) canh lại khi khung hoạt ảnh phía trên tải xong và cao lên */
  const goTo = el => window.AFB_PIN ? window.AFB_PIN(el) : el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  const goStep = () => { const t = $('#p2'); if (t) goTo(t); };

  async function submit(f) {
    const d = { e: f.e.value.trim().toLowerCase(), n: f.n.value.trim().slice(0, 80), c: f.c.value.trim().slice(0, 120), m: f.m.checked ? 1 : 0, k: kind, p: PAGE, u: location.href.split(/[?#]/)[0].slice(0, 200), w: f.w.value, rid: Date.now().toString(36) + Math.random().toString(36).slice(2, 6) };
    const err = $('.lerr', box);
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(d.e)) { err.textContent = 'Email chưa đúng, bạn kiểm tra lại giúp.'; err.hidden = false; f.e.focus(); return; }
    if (kind === 'sub' && !d.m) { err.textContent = 'Bạn đánh dấu ô nhận email để đăng ký nhận tin.'; err.hidden = false; return; }
    jput(KL, { e: d.e, n: d.n, c: d.c, m: d.m, p: PAGE, at: new Date().toISOString() });
    document.dispatchEvent(new CustomEvent('afb-lead'));
    if (kind === 'guide') {
      /* mở ngay, cuộn xuống; email gửi ở nền */
      unlock(d.rid); if (!after) after = goStep; close();
      const r = API ? await call(d) : null; if (!r) jput(KQ, d);
      /* gửi được ⇒ báo đã gửi tệp; hết lượt email / lỗi ⇒ báo ngắn, hệ thống gửi sau (người dùng chốt câu 19/12/2026) */
      /* r.f = máy chủ vừa gửi kèm tệp; máy chủ bản cũ (không có f) chỉ gửi đường link */
      const old = r && r.mail && !('f' in r);
      const xn = r && r.c ? ' Muốn nhận tin ứng dụng mới, anh/chị bấm Xác nhận nhận tin trong email.' : '';
      toast(r && r.mail === 'sent' && r.f ? 'Đã mở hướng dẫn chi tiết. Tệp HTML hướng dẫn đã gửi tới ' + d.e + ', anh/chị vui lòng mở bằng trình duyệt Chrome hoặc Edge để xem.' + xn
        : r && r.mail === 'sent' ? 'Đã mở hướng dẫn chi tiết. Email kèm đường link đã gửi tới ' + d.e + '.' + xn
        : r && r.err ? 'Đã mở hướng dẫn chi tiết. ' + r.err
        : old ? 'Đã mở hướng dẫn chi tiết. Email kèm đường link sẽ tới ' + d.e + ' trong vòng 24 giờ.'
        : 'Email đang lỗi nên chưa gửi được ngay. Hệ thống sẽ gửi tệp HTML hướng dẫn cho anh/chị, vui lòng mở bằng trình duyệt Chrome hoặc Edge để xem hướng dẫn này.', 9000);
      return;
    }
    const btn = $('button[type=submit]', f), lb = $('.lbt', f); btn.disabled = true; lb.textContent = 'Đang gửi…';
    const r = API ? await call(d) : null;
    btn.disabled = false; lb.textContent = TX[kind].b;
    if (r && r.err) { err.textContent = r.err; err.hidden = false; return; }
    if (!r) jput(KQ, d);
    const el = $('.ldone', box);
    /* máy chủ từ 20/12/2026: r.c = cần bấm link xác nhận trong email; r.s = 'da-co' khi email đã nhận tin từ trước */
    const ok = r && r.s === 'da-co', cf = r && r.c;
    el.innerHTML = '<div class="lic ok"><svg><use href="#i-' + (cf ? 'mail' : 'check') + '"/></svg></div><h3>' + (ok ? 'Email này đã nhận tin' : cf ? 'Kiểm tra hộp thư để xác nhận' : 'Đã đăng ký nhận tin') + '</h3><p class="ls"></p><button type="button" class="btn p lgo">Đóng</button>';
    $('.ls', el).textContent = ok ? d.e + ' đã đăng ký nhận tin AFB từ trước, không cần đăng ký lại.'
      : cf && r.mail === 'sent' ? 'AFB vừa gửi email tới ' + d.e + '. Anh/chị bấm nút Xác nhận nhận tin trong email để bắt đầu nhận tin.'
      : cf ? 'Email xác nhận sẽ tới ' + d.e + ' trong vòng 24 giờ. Anh/chị bấm nút Xác nhận nhận tin trong email để bắt đầu nhận tin.'
      : r && r.mail === 'sent' ? 'AFB vừa gửi email xác nhận tới ' + d.e + '.' : 'Email xác nhận sẽ tới ' + d.e + ' trong vòng 24 giờ.';
    f.hidden = true; el.hidden = false; $('.lgo', el).onclick = close; $('.lgo', el).focus();
  }
  async function call(d) {
    try {
      const r = await fetch(API, { method: 'POST', body: JSON.stringify(d), headers: { 'Content-Type': 'text/plain;charset=utf-8' } });
      const j = await r.json(); return j && (j.ok || j.err) ? j : null;
    } catch (e) { return null; }
  }
  async function flush() {
    if (!API) return; const d = jget(KQ); if (!d) return;
    if (await call(d)) try { localStorage.removeItem(KQ); } catch (e) { }
  }
  function unlock(tok) { const o = jget(KO) || {}; o[PAGE || '*'] = tok; jput(KO, o); mark(); }

  /* bấm link trong email trên máy khác: …?mo=<mã> ⇒ máy chủ kiểm mã ⇒ mở */
  async function fromLink() {
    const q = new URLSearchParams(location.search), k = q.get('mo'); if (!k) return;
    history.replaceState(null, '', location.pathname + location.hash);
    if (opened()) { setTimeout(goStep, 400); return; }
    let ok = false;
    if (API) try { const r = await fetch(API + '?a=mo&k=' + encodeURIComponent(k) + '&p=' + encodeURIComponent(PAGE)); const j = await r.json(); ok = !!(j && j.ok); } catch (e) { }
    if (ok) { unlock(k); toast('Đã mở hướng dẫn chi tiết trên máy này.'); setTimeout(goStep, 400); }
    else toast('Đường link chưa mở được. Bạn điền email ở phần hướng dẫn chi tiết để mở.');
  }
  function toast(m, ms) { let t = $('#toast'); if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); } t.textContent = m; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), ms || 5200); }

  /* thẻ mở khoá đặt trước phần II */
  function paintGate() {
    const p2 = $('#p2'); if (!p2) return;
    let g = $('#lgate'); if (opened()) { if (g) g.remove(); return; }
    if (!g) { g = document.createElement('div'); g.id = 'lgate'; g.className = 'lgate'; p2.before(g); }
    g.innerHTML = '<div class="lgi"><svg><use href="#i-lock-keyhole"/></svg></div>' +
      '<h3>Hướng dẫn cài đặt chi tiết</h3><p>9 bước cài đặt kèm ảnh thật, hoạt ảnh và prompt soạn sẵn. Điền email để mở ngay và nhận tệp hướng dẫn đầy đủ qua email.</p>' +
      '<div class="lga"><button class="btn p" data-lead><svg class="ic"><use href="#i-arrow-right"/></svg>Xem hướng dẫn chi tiết</button></div>';
  }

  window.LEAD = { open, ok: opened, who: () => jget(KL) };
  document.addEventListener('click', e => {
    const t = e.target.closest ? e.target : e.target.parentElement; if (!t) return;
    const g = t.closest(GATE);
    if (g && !opened()) { e.preventDefault(); e.stopImmediatePropagation(); open(() => g.click(), 'guide'); return; }
    const a = t.closest('a[href^="#"]');
    if (a && !opened() && a.getAttribute('href').length > 1) {
      const tg = document.getElementById(a.getAttribute('href').slice(1));
      if (tg && tg.closest(LOCKED)) { e.preventDefault(); e.stopImmediatePropagation(); open(() => goTo(tg), 'guide'); return; }
    }
    const b = t.closest('[data-lead]');
    if (b) { e.preventDefault(); open(null, b.dataset.lead); }
  }, true);
  if (!API) document.querySelectorAll('.subs, [data-lead="sub"]').forEach(el => { el.hidden = true; });
  mark(); fromLink(); setTimeout(flush, 3000);
})();
