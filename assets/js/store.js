/* AFB · cửa hàng giải pháp: hoạt ảnh mở đầu, lọc giải pháp, phim intro, hộp mua, các bước hệ thống */
(function () {
  'use strict';
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const toast = m => { const t = $('#toast'); if (!t) return; t.textContent = m; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2600); };

  /* kênh mạng xã hội: điền đường dẫn khi có kênh (sửa cả bản giống hệt trong tender/tender.js).
     Kênh chưa có link thì ẩn; chưa có kênh nào thì ẩn cả khối "Theo dõi AFB" (thẻ .soc có hidden sẵn trong HTML). */
  const SOCIAL = { yt: '', fb: '', tt: '' };
  $$('.soc').forEach(box => {
    let n = 0;
    box.querySelectorAll('[data-soc]').forEach(a => {
      const u = SOCIAL[a.dataset.soc];
      if (u) { a.href = u; a.target = '_blank'; a.rel = 'noopener'; n++; } else a.hidden = true;
    });
    box.hidden = !n;
  });

  /* mở đầu: lần đầu trong phiên chạy đủ hoạt ảnh, các lần sau hiện ngay */
  if (document.body.classList.contains('home')) {
    let seen = false; try { seen = !!sessionStorage.getItem('afb_open'); sessionStorage.setItem('afb_open', '1'); } catch (e) { }
    if (seen || RM) document.body.classList.add('quick', 'ready');
    else setTimeout(() => document.body.classList.add('ready'), 2900);
  }

  /* phim intro: chỉ chạy khi người xem bấm */
  const pi = $('#playIntro');
  if (pi) pi.onclick = () => { if (!window.Film) return; window.Film.open(() => { }); window.Film.play(); };
  /* link trong email: …?intro=1 ⇒ mở phim intro ngay (trình duyệt chặn tiếng thì chạy hình, nút Bật tiếng sáng lên) */
  if (/[?&]intro=1/.test(location.search) && pi) {
    document.body.classList.add('quick', 'ready');
    history.replaceState(null, '', location.pathname + location.hash);
    addEventListener('load', () => setTimeout(() => pi.click(), 200));
  }

  /* lọc giải pháp theo bộ phận */
  /* nhóm Quy trình và vận hành có thêm hàng lọc theo bộ phận (Sales · Marketing · Back office) */
  let gf = '*', df = '';
  const apply = () => $$('#grid .card').forEach(k => {
    const okG = gf === '*' || k.dataset.g === gf;
    const okD = !df || gf !== 'qt' || (k.dataset.d || '').indexOf(df) >= 0;
    k.hidden = !(okG && okD);
  });
  const sub = $('#subchips');
  $$('#chips .chip').forEach(c => c.onclick = () => {
    $$('#chips .chip').forEach(x => x.classList.toggle('on', x === c));
    gf = c.dataset.f; if (sub) sub.hidden = gf !== 'qt';
    apply();
  });
  $$('#subchips .sch').forEach(c => c.onclick = () => {
    $$('#subchips .sch').forEach(x => x.classList.toggle('on', x === c));
    df = c.dataset.d; apply();
  });

  /* các bước hệ thống (trang giải pháp): tự chuyển, bấm để chọn */
  const flow = $('#flow');
  if (flow) {
    const st = $$('#flow .step'), im = $$('#flow .shot img'), D = 6000;
    let i = 0, h = 0, hold = false;
    const show = k => {
      i = (k + st.length) % st.length;
      st.forEach((s, j) => { s.classList.remove('on'); if (j === i) { void s.offsetWidth; s.classList.add('on'); } });
      im.forEach((m, j) => m.classList.toggle('on', j === i));
      clearTimeout(h); if (!hold && !RM) h = setTimeout(() => show(i + 1), D);
    };
    st.forEach((s, j) => s.onclick = () => { hold = true; flow.classList.add('hold'); show(j); });
    flow.style.setProperty('--d', D / 1000 + 's');
    if (RM) { hold = true; flow.classList.add('hold'); }
    new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !flow._go) { flow._go = 1; show(0); } }), { threshold: .3 }).observe(flow);
  }

  /* bộ ảnh tính năng: bấm ảnh nhỏ để đổi ảnh lớn */
  document.addEventListener('click', e => {
    const t = e.target.closest('.th'); if (!t) return;
    const g = t.closest('.gal'), m = g.querySelector('.gm'), im = m.querySelector('img');
    g.querySelectorAll('.th').forEach(x => x.classList.toggle('on', x === t));
    im.style.opacity = 0;
    setTimeout(() => { im.src = t.dataset.src; im.alt = t.dataset.cap; g.querySelector('.gc').textContent = t.dataset.cap; m.classList.toggle('tall', /\/(b21|e08)\.webp$/.test(t.dataset.src)); im.style.opacity = 1; }, 150);
  });

  /* mua skill: luồng thử (chưa thu tiền thật) */
  const dlg = $('#dlg');
  if (dlg) {
    const step = n => $$('#dlg [data-step]').forEach(s => s.hidden = +s.dataset.step !== n);
    $$('[data-buy], #buy').forEach(b => b.onclick = () => { step(1); dlg.classList.add('on'); setTimeout(() => $('#em').focus(), 150); });
    $$('#dlg [data-close]').forEach(b => b.onclick = () => dlg.classList.remove('on'));
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.classList.remove('on'); });
    addEventListener('keydown', e => { if (e.key === 'Escape') dlg.classList.remove('on'); });
    $('#mkOrder').onclick = () => {
      const em = $('#em').value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { $('#em').focus(); toast('Nhập email để nhận liên kết tải.'); return; }
      const code = 'AFB ' + Math.random().toString(36).slice(2, 7).toUpperCase();
      $('#ocode').textContent = code; $('#oem').textContent = em; drawQR(code); step(2);
    };
    $('#simPay').onclick = () => step(3);
    $('#dl').onclick = () => toast('Bản thử: tệp thật có sau khi kết nối ngân hàng.');
  }
  function drawQR(seed) {
    const c = $('#qr'), g = c.getContext('2d'), n = 29, s = c.width / n;
    let h = 0; for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const rnd = () => (h = (h * 1103515245 + 12345) >>> 0) / 4294967296;
    g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#111';
    const fin = (x, y) => { g.fillRect(x * s, y * s, 7 * s, 7 * s); g.fillStyle = '#fff'; g.fillRect((x + 1) * s, (y + 1) * s, 5 * s, 5 * s); g.fillStyle = '#111'; g.fillRect((x + 2) * s, (y + 2) * s, 3 * s, 3 * s); };
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { if ((x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9)) continue; if (rnd() > .5) g.fillRect(x * s, y * s, s, s); }
    fin(0, 0); fin(n - 7, 0); fin(0, n - 7);
  }
})();
