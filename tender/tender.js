(function () {
  'use strict';
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2400); };
  const P = {}; (window.PROMPTS || []).forEach(p => P[p.id] = p);
  const dl = (name, text) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'text/markdown;charset=utf-8' })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
  const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
  const copy = async t => { try { await navigator.clipboard.writeText(t); return true; } catch (e) { const x = document.createElement('textarea'); x.value = t; document.body.appendChild(x); x.select(); const ok = document.execCommand('copy'); x.remove(); return ok; } };

  /* kênh mạng xã hội ở chân trang: giữ giống SOCIAL trong assets/js/store.js. Chưa có kênh nào ⇒ khối vẫn ẩn. */
  const SOCIAL = { yt: '', fb: '', tt: '' };
  $$('.soc').forEach(box => {
    let n = 0;
    box.querySelectorAll('[data-soc]').forEach(a => {
      const u = SOCIAL[a.dataset.soc];
      if (u) { a.href = u; a.target = '_blank'; a.rel = 'noopener'; n++; } else a.hidden = true;
    });
    box.hidden = !n;
  });

  /* thẻ prompt */
  $$('.prs').forEach(box => {
    box.innerHTML = box.dataset.pr.split(',').map(id => P[id] ? '<div class="pr" data-id="' + id + '"><div class="ph2"><b>' + esc(P[id].t) + '<small>' + P[id].prompt.length.toLocaleString('vi-VN') + ' ký tự</small></b><div class="ac"><button class="cp">Sao chép</button><button class="dm">Tải .md</button><button class="ex">Xem đủ</button></div></div><pre>' + esc(P[id].prompt) + '</pre></div>' : '').join('');
  });
  document.addEventListener('click', async e => {
    const b = e.target.closest('.pr button'); if (!b) return;
    const card = b.closest('.pr'), p = P[card.dataset.id];
    if (b.classList.contains('cp')) { if (await copy(p.prompt)) { b.textContent = 'Đã chép'; b.classList.add('ok'); setTimeout(() => { b.textContent = 'Sao chép'; b.classList.remove('ok'); }, 1600); } }
    else if (b.classList.contains('dm')) dl(slug(p.t) + '.md', '# ' + p.t + '\n\n' + p.prompt + '\n');
    else { card.classList.toggle('open'); b.textContent = card.classList.contains('open') ? 'Thu gọn' : 'Xem đủ'; }
  });
  $('#allPrompts').onclick = () => {
    const order = ['kw0', 'kw1', 'kw2', 'list', 'dl', 'ext', 'merge', 'mail', 'app1', 'app2'];
    dl('afb-dau-thau-prompt.md', '# AFB · Chuyên đề 01 · Đấu thầu và thị trường\n\nTrọn bộ prompt, gõ lần lượt vào Claude Code.\n\n' + order.filter(k => P[k]).map((k, i) => '## ' + (i + 1) + '. ' + P[k].t + '\n\n' + P[k].prompt).join('\n\n---\n\n') + '\n');
    toast('Đã tải trọn bộ 10 prompt.');
  };

  /* nguyên tắc dữ liệu */
  const R = [
    ['Nhận diện gói bằng số gói', 'Gói IB2600504027 dù xuất hiện trong bản tin, trong kết quả hay khi tải lại vẫn chỉ là một dòng.'],
    ['Nhận diện bệnh viện, công ty bằng mã định danh', '"BV Đa khoa Đồng Nai" và "Bệnh viện đa khoa Đồng Nai" cùng một mã là cùng một chủ đầu tư.'],
    ['Không sửa tệp gốc', 'Tệp tải từ cổng đấu thầu giữ nguyên trên Drive; mọi chỉnh sửa làm ở bảng tổng. Cần tính lại thì đọc lại tệp gốc.'],
    ['Dòng nào cũng ghi nguồn và thời điểm', 'Cột Nguồn: "Bản tin", "Bot quét" hoặc "Tải tay". Cột Cập nhật ghi ngày giờ.'],
    ['Thêm mới, không xoá cái cũ', 'Gói có kết quả thì thêm dòng kết quả, dòng mời thầu vẫn giữ. Ghi chú bạn tự điền không bị xoá khi hệ thống cập nhật.'],
    ['Đọc cột theo tên tiêu đề', 'Cổng đấu thầu đổi thứ tự cột trong tệp Excel, hệ thống vẫn đọc đúng cột "Đơn giá trúng thầu".'],
    ['Ghi ngày và số theo một chuẩn', 'Ngày ghi 2026-12-18 để không nhầm ngày với tháng. "240, 240" là 480 chiếc, không phải 240.240.'],
    ['Chỉ báo điều đọc được trong hồ sơ', 'Gói tên "Mua sắm vật tư 2027" chưa chắc có hàng của bạn. Chỉ khi đọc được danh mục hàng hóa mới đưa vào email.'],
    ['Dữ liệu ở Google, mã ở GitHub', 'Kho ứng dụng công khai không chứa dữ liệu, mật khẩu, email nhân viên. Dữ liệu chỉ tải về sau khi đăng nhập.'],
    ['Quy tắc làm sạch là một bảng sửa được', 'Thêm một cách viết tên hãng vào trang "Bí danh", lượt gộp sau tự áp dụng, không cần sửa mã.']
  ];
  $('#rules').innerHTML = R.map((r, i) => '<details' + (i < 2 ? ' open' : '') + '><summary>' + (i + 1) + '. ' + r[0] + '</summary><p>' + r[1] + '</p></details>').join('');
  $('#dlRules').onclick = () => dl('CLAUDE.md', '# Quy tắc dữ liệu thầu\n\nClaude luôn làm theo các nguyên tắc sau khi đọc, ghi dữ liệu thầu.\n\n' + R.map((r, i) => (i + 1) + '. **' + r[0] + '**: ' + r[1]).join('\n') + '\n');

  /* ma trận cấu hình */
  const ROWS = [['Tìm gói mới của bệnh viện theo dõi', () => 1], ['Tin thầu toàn quốc mỗi chiều', o => o.bdt], ['Tải thông báo mời thầu, biên bản, Excel kết quả', () => 1], ['Tải Chương V hồ sơ mời thầu, quyết định', o => o.agent], ['Bảng tổng, thị phần, giá trúng', () => 1], ['Xác nhận dòng hàng, đọc hồ sơ scan', o => o.api], ['Email buổi sáng theo tỉnh', o => o.mail], ['Ứng dụng phân tích', () => 1]];
  const f1 = x => x.toLocaleString('vi-VN', { maximumFractionDigits: 1 });
  function mx() {
    const o = {}; $$('#mx input[type=checkbox]').forEach(i => o[i.dataset.o] = i.checked);
    const n = Math.max(1, +$('#npk').value || 1), m = n * 30, lo = m * .004, hi = m * .01;
    $('#mxo').innerHTML = ROWS.map(r => { const ok = r[1](o); return '<li><span>' + r[0] + '</span><span class="' + (ok ? 'y">Có' : 'n">Không') + '</span></li>'; }).join('');
    $('#mxc').innerHTML = '<div>Luôn trả: <b>gói Claude có Claude Code</b></div><div>Báo Đấu thầu: <b>' + (o.bdt ? 'theo báo giá' : 'không tốn') + '</b></div><div>Claude API: <b>' + (o.api ? f1(lo) + ' – ' + f1(hi) + ' USD / tháng</b> (≈ ' + f1(lo * 26000 / 1e6) + ' – ' + f1(hi * 26000 / 1e6) + ' triệu đ, ' + m.toLocaleString('vi-VN') + ' gói)' : 'không tốn</b>') + '</div>';
  }
  $('#mx').addEventListener('input', mx); mx();

  /* trình phát hoạt ảnh: chỉ tải khi gần tới */
  const pio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; const b = e.target; pio.unobserve(b);
    const f = document.createElement('iframe'); f.loading = 'lazy'; f.allow = 'fullscreen'; f.title = b.querySelector('.ph').textContent; f.src = 'player.html?p=' + b.dataset.p; b.appendChild(f);
    f.onload = () => b.classList.add('ld');
  }), { rootMargin: '400px 0px' });
  $$('.pf').forEach(b => pio.observe(b));
  addEventListener('message', e => {
    const d = e.data; if (!d) return;
    if (d.a4bFull) return openFull(d);
    if (!d.a4bPlayer) return; $$('.pf iframe').forEach(f => { if (f.contentWindow === e.source) f.style.height = (d.h + 2) + 'px'; });
  });
  /* xem toàn màn hình: điện thoại dọc ⇒ xoay ngang cho chữ to, rõ */
  function openFull(d) {
    closeFull();
    const o = document.createElement('div'); o.className = 'pfo'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', 'Xem hướng dẫn toàn màn hình');
    const rot = innerWidth < innerHeight && innerWidth < 760;
    o.innerHTML = '<iframe title="Hướng dẫn" src="player.html?p=' + encodeURIComponent(d.a4bFull) + '&full=1&set=' + (d.set | 0) + '"></iframe><button class="pfx" type="button" aria-label="Đóng">×</button>';
    if (rot) o.classList.add('rot');
    document.body.appendChild(o); document.documentElement.classList.add('pfo-on');
    o.querySelector('.pfx').onclick = closeFull; o.querySelector('.pfx').focus();
  }
  function closeFull() { const o = document.querySelector('.pfo'); if (o) o.remove(); document.documentElement.classList.remove('pfo-on'); }
  addEventListener('keydown', e => { if (e.key === 'Escape') closeFull(); });
  addEventListener('orientationchange', () => { const o = document.querySelector('.pfo'); if (o) setTimeout(() => o.classList.toggle('rot', innerWidth < innerHeight && innerWidth < 760), 250); });

  /* tiến độ + mục lục */
  const KEY = 'afb_tender_done';
  let done = {}; try { done = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { }
  const steps = $$('.st'), parts = { p1: 'Phần I · Tổng quan', p2: 'Phần II · Chuẩn bị', p3: 'Phần III · Xây dựng', p4: 'Phần IV · Vận hành' };
  let html = '', lastP = '';
  steps.forEach(s => { const p = s.closest('.part').id; if (p !== lastP) { html += '<li class="pt">' + parts[p] + '</li>'; lastP = p; } html += '<li><a href="#' + s.id + '" data-s="' + s.id + '"><i></i><span>' + s.querySelector('h3').textContent + '</span></a></li>'; });
  html += '<li><a href="#loi" data-s="loi" class="ref"><i></i><span>Khi gặp lỗi</span></a></li>';
  $('#toc').innerHTML = html;
  /* bảng: ghi tên cột vào từng ô để điện thoại hiện dạng thẻ dọc */
  $$('table.tb').forEach(t => { const hs = [...t.querySelectorAll('tr:first-child th')].map(th => th.textContent.trim()); if (!hs.length) return; t.classList.add('cards'); t.querySelectorAll('tr').forEach(tr => [...tr.children].forEach((td, i) => { if (td.tagName === 'TD' && hs[i]) td.dataset.l = hs[i]; })); });
  const marks = $$('.mk');
  function paint() {
    const n = marks.filter(b => done[b.dataset.s]).length;
    $('#pgT').textContent = n + ' / ' + marks.length + ' bước'; $('#pgB').style.width = (n / marks.length * 100) + '%';
    $$('.mk').forEach(b => { const on = !!done[b.dataset.s]; b.classList.toggle('on', on); b.textContent = on ? 'Đã xong' : 'Đã xong bước này'; });
    $$('#toc a').forEach(a => a.classList.toggle('dn', !!done[a.dataset.s]));
  }
  $$('.mk').forEach(b => b.onclick = () => { done[b.dataset.s] = !done[b.dataset.s]; try { localStorage.setItem(KEY, JSON.stringify(done)); } catch (e) { } paint(); if (done[b.dataset.s]) toast('Đã lưu tiến độ trên máy này.'); });
  paint();
  const tbS = $('#tocbS');
  const sio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    $$('#toc a').forEach(a => a.classList.toggle('on', a.dataset.s === e.target.id));
    const no = e.target.querySelector('.no'); if (tbS) tbS.textContent = no && /^Bước/.test(no.textContent) ? no.textContent : '';
  }), { rootMargin: '-40% 0px -55% 0px' });
  steps.forEach(s => sio.observe(s));

  /* nhảy tới một mục cho đúng chỗ: khung hoạt ảnh phía trên tải dần và cao lên (120 ⇒ ~600 px) làm mục cần tới bị đẩy xuống,
     nên sau khi cuộn, trong 4 giây hễ trang đổi chiều cao thì canh lại; người xem tự cuộn / chạm thì thôi. lead.js dùng chung (AFB_PIN). */
  let unpin = null;
  function pinTo(el) {
    if (unpin) unpin();
    const t0 = Date.now(), EV = ['wheel', 'touchstart', 'keydown'];
    /* gần (≤ 2,5 màn hình) thì cuộn mượt, xa thì nhảy thẳng cho nhanh */
    const far = Math.abs(el.getBoundingClientRect().top) > innerHeight * 2.5;
    const go = () => el.scrollIntoView({ behavior: !far && Date.now() - t0 < 1200 ? 'smooth' : 'instant', block: 'start' });
    const stop = () => { if (unpin) unpin(); };
    const ro = new ResizeObserver(() => { if (Date.now() - t0 > 4000) stop(); else go(); });
    const tm = setTimeout(stop, 4000);
    unpin = () => { ro.disconnect(); clearTimeout(tm); EV.forEach(k => removeEventListener(k, stop)); unpin = null; };
    EV.forEach(k => addEventListener(k, stop, { passive: true }));
    go(); ro.observe(document.body);
  }
  window.AFB_PIN = pinTo;
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a || e.defaultPrevented) return;
    const id = a.getAttribute('href').slice(1), el = id && document.getElementById(id); if (!el) return;
    e.preventDefault(); history.replaceState(null, '', '#' + id); pinTo(el);
  });

  /* mục lục trên điện thoại (≤ 1000 px): nút "Mục lục" hiện khi đã cuộn qua đầu trang, bấm mở bảng trượt */
  const tb = $('#tocb'), ts = $('#tocs'), H = document.documentElement;
  if (tb && ts) {
    const bg = document.createElement('div'); bg.className = 'tocbg'; document.body.appendChild(bg);
    const tocOpen = on => {
      H.classList.toggle('toc-on', on); tb.setAttribute('aria-expanded', on ? 'true' : 'false');
      if (on) { const a = $('#toc a.on'); ts.scrollTop = a ? a.offsetTop - ts.clientHeight / 2 : 0; $('.tocx').focus(); }
    };
    tb.onclick = () => tocOpen(true);
    bg.onclick = () => tocOpen(false);
    $('.tocx').onclick = () => { tocOpen(false); tb.focus(); };
    /* bấm một mục: đóng bảng trước (gắn ở window để chạy trước hộp điền email của lead.js) */
    addEventListener('click', e => { if (H.classList.contains('toc-on') && e.target.closest && e.target.closest('#toc a')) tocOpen(false); }, true);
    addEventListener('keydown', e => { if (e.key === 'Escape' && H.classList.contains('toc-on')) tocOpen(false); });
    const hero = $('.th');
    if (hero) new IntersectionObserver(es => H.classList.toggle('tocb-on', !es[0].isIntersecting)).observe(hero);
    else H.classList.add('tocb-on');
  }

  /* ảnh đầu trang thẳng dần khi cuộn */
  const scr = $('#scr');
})();
