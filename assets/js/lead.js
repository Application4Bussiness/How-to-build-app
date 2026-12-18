/* AFB · nhận hướng dẫn qua email (thu khách hàng tiềm năng)
   - LEAD.open(sau) mở hộp nhập email; gửi xong gọi sau() (vd. chép prompt người dùng vừa bấm)
   - LEAD.ok() = máy này đã nhập email (nhớ ở localStorage afb_lead)
   - Máy chủ: Apps Script _backend/lead/Code.gs, địa chỉ điền ở API bên dưới. Còn trống = chế độ thử (không gửi email). */
(function () {
  'use strict';
  const API = '';
  const KEY = 'afb_lead', QK = 'afb_lead_q';
  const $ = (s, r) => (r || document).querySelector(s);
  const get = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } };
  const put = v => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { } };
  const PAGE = document.body.dataset.page || 'theo-doi-thau';
  const toast = m => { let t = $('#toast'); if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; document.body.appendChild(t); } t.textContent = m; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 3200); };

  let box, after = null;
  function build() {
    box = document.createElement('div'); box.className = 'lead'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
    box.innerHTML =
      '<form class="lbox" novalidate>' +
      '<button type="button" class="lx" aria-label="Đóng">×</button>' +
      '<div class="lic"><svg><use href="#i-mail"/></svg></div>' +
      '<h3>Nhận hướng dẫn đầy đủ</h3>' +
      '<p class="ls">Bản PDF đầy đủ 12 bước kèm toàn bộ prompt được gửi tới email của bạn. Sau khi gửi, máy này mở luôn phần sao chép và tải prompt.</p>' +
      '<label>Email <b>*</b><input name="e" type="email" autocomplete="email" placeholder="ten@congty.vn" required></label>' +
      '<div class="l2"><label>Họ và tên<input name="n" autocomplete="name" placeholder="Nguyễn Văn A"></label>' +
      '<label>Công ty<input name="c" autocomplete="organization" placeholder="Tên công ty"></label></div>' +
      '<label class="lck"><input name="m" type="checkbox"><span>Nhận email khi AFB có ứng dụng và hướng dẫn mới. Huỷ được bất cứ lúc nào.</span></label>' +
      '<p class="lerr" hidden></p>' +
      '<button class="btn p" type="submit"><svg class="ic"><use href="#i-send"/></svg>Gửi hướng dẫn cho tôi</button>' +
      '<p class="lnote">AFB chỉ dùng thông tin này để gửi hướng dẫn và tin về ứng dụng, không chia sẻ cho bên khác.</p>' +
      '</form>';
    document.body.appendChild(box);
    const f = $('form', box);
    $('.lx', box).onclick = close;
    box.addEventListener('click', e => { if (e.target === box) close(); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && box.classList.contains('on')) close(); });
    f.onsubmit = e => { e.preventDefault(); submit(f); };
  }
  function open(cb) {
    if (!box) build();
    after = typeof cb === 'function' ? cb : null;
    const v = get(); if (v) { const f = $('form', box); f.e.value = v.e || ''; f.n.value = v.n || ''; f.c.value = v.c || ''; }
    $('.lerr', box).hidden = true;
    box.classList.add('on'); setTimeout(() => $('input[name=e]', box).focus(), 120);
  }
  function close() { box.classList.remove('on'); after = null; }

  async function submit(f) {
    const d = { e: f.e.value.trim().toLowerCase(), n: f.n.value.trim().slice(0, 80), c: f.c.value.trim().slice(0, 120), m: f.m.checked ? 1 : 0, p: PAGE, u: location.href.slice(0, 200), rid: Date.now().toString(36) + Math.random().toString(36).slice(2, 6) };
    const err = $('.lerr', box);
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(d.e)) { err.textContent = 'Email chưa đúng, bạn kiểm tra lại giúp.'; err.hidden = false; f.e.focus(); return; }
    const btn = $('button[type=submit]', f); btn.disabled = true; btn.lastChild.nodeValue = 'Đang gửi…';
    let sent = false;
    if (API) sent = await send(d);
    put({ e: d.e, n: d.n, c: d.c, at: new Date().toISOString() });
    btn.disabled = false; btn.lastChild.nodeValue = 'Gửi hướng dẫn cho tôi';
    const cb = after; box.classList.remove('on'); after = null;
    document.dispatchEvent(new CustomEvent('afb-lead'));
    if (!API) toast('Bản thử: đã mở phần prompt. Email sẽ gửi khi nối máy chủ.');
    else if (sent) toast('Đã gửi hướng dẫn tới ' + d.e + '. Bạn kiểm tra hộp thư, cả mục Quảng cáo / Spam.');
    else { queue(d); toast('Mạng đang chậm, hệ thống sẽ gửi lại email cho bạn.'); }
    if (cb) setTimeout(cb, 60);
  }
  async function send(d) {
    try {
      const r = await fetch(API, { method: 'POST', body: JSON.stringify(d), headers: { 'Content-Type': 'text/plain;charset=utf-8' } });
      const j = await r.json(); return !!(j && j.ok);
    } catch (e) { return false; }
  }
  function queue(d) { try { localStorage.setItem(QK, JSON.stringify(d)); } catch (e) { } }
  async function flush() {
    if (!API) return; let d = null; try { d = JSON.parse(localStorage.getItem(QK) || 'null'); } catch (e) { }
    if (d && await send(d)) try { localStorage.removeItem(QK); } catch (e) { }
  }
  setTimeout(flush, 3000);

  window.LEAD = { open, ok: () => !!get(), who: get };
  document.addEventListener('click', e => { const b = e.target.closest('button[data-lead], a[data-lead]'); if (b) { e.preventDefault(); open(); } });
})();
