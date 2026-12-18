(function () {
  'use strict';
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const toast = (m) => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2600); };

  /* tiêu đề tách chữ */
  const h1 = $('#h1');
  h1.innerHTML = h1.innerHTML.replace(/(<em>|<\/em>)|([^\s<]+)/g, (m, tag, w) => tag ? tag : '<span class="w"><span>' + w + '</span></span>');
  h1.querySelectorAll('.w>span').forEach((s, i) => s.style.transitionDelay = (.1 + i * .07) + 's');

  /* cảnh 3D đầu trang */
  let scene = null;
  function startHero() {
    if (scene) return;
    scene = window.Scene3D($('#sc'), $('#hubs'), {
      hubs: [{ n: 'Tổng hợp', s: 'gom về một chỗ', v: [-.62, .42, -.66] }, { n: 'Lưu trữ', s: 'có cấu trúc, không mất', v: [.68, .3, -.67] }, { n: 'Vận hành', s: 'có quy trình, có hạn', v: [-.5, -.52, -.69] }, { n: 'Luân chuyển', s: 'đúng người, đúng lúc', v: [.55, -.45, -.7] }].map(h => { const l = Math.hypot(...h.v); h.v = h.v.map(x => x / l); return h; })
    });
    setTimeout(() => { document.body.classList.add('ready'); scene.hero(); }, RM ? 0 : 1700);
  }
  let seen = false; try { seen = !!localStorage.getItem('a4b_seen'); } catch (e) { }
  if (!seen && window.Film) { window.Film.open(() => startHero()); } else startHero();
  $('#replay').onclick = () => { window.Film.open(() => { }); window.Film.play(); };

  /* thanh trên, cuộn */
  const top = $('#top'), hero = $('#hero');
  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      ticking = false; const y = scrollY, h = hero.offsetHeight;
      top.classList.toggle('solid', y > 40);
      if (scene) scene.scroll(Math.min(1, y / h));
      road();
    });
  }, { passive: true });

  /* hiện dần */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15, rootMargin: '0px 0px -6% 0px' });
  $$('.rv').forEach(e => io.observe(e));

  /* thẻ chuyên đề nghiêng theo chuột */
  if (!RM && matchMedia('(hover:hover)').matches) $$('.tk').forEach(c => {
    c.addEventListener('pointermove', e => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.transform = 'rotateY(' + ((x - .5) * 10) + 'deg) rotateX(' + ((.5 - y) * 10) + 'deg) translateZ(0)';
      c.style.setProperty('--gx', x * 100 + '%'); c.style.setProperty('--gy', y * 100 + '%');
    });
    c.addEventListener('pointerleave', () => c.style.transform = '');
  });
  $$('.tk:not(.open)').forEach(c => c.addEventListener('click', () => toast(c.classList.contains('ask') ? 'Biểu mẫu góp ý sẽ có ở bản chính thức.' : 'Chuyên đề này đang được biên soạn.')));
  $$('[data-en]').forEach(b => b.onclick = () => toast('Bản tiếng Anh đang được chuẩn bị.'));

  /* nền tảng: các lớp */
  const LY = [
    { t: 'Giao diện', k: 'Front-end · GitHub Pages', a: 'Giống quầy giao dịch: nơi mọi người nhìn thấy và thao tác.', p: 'Phần người dùng bấm vào trên máy tính và điện thoại. Lưu ở GitHub, đăng miễn phí bằng GitHub Pages, cài lên điện thoại như một ứng dụng. Giao diện không chứa dữ liệu: dữ liệu chỉ tải về sau khi đăng nhập.', g: ['HTML · CSS · JavaScript', 'Cài như ứng dụng', 'Miễn phí'] },
    { t: 'Máy chủ', k: 'Back-end · Google Apps Script', a: 'Giống phòng nghiệp vụ: nhận yêu cầu, kiểm tra, xử lý.', p: 'Nhận yêu cầu từ giao diện, kiểm tra đăng nhập và quyền, đọc ghi dữ liệu, gửi email, chạy theo giờ hẹn. Chạy trên hạ tầng của Google, không phải thuê máy chủ.', g: ['Đăng nhập mã email', 'Phân quyền theo vai trò', 'Hẹn giờ, gửi email'] },
    { t: 'Dữ liệu', k: 'Google Sheets · Google Drive', a: 'Giống kho hồ sơ: mọi thứ có chỗ, có nhãn, có nguồn.', p: 'Bảng tính là cơ sở dữ liệu ai cũng đọc được: vẫn mở, lọc, sửa như bảng tính thường. Drive giữ tệp gốc. Mọi thứ nằm trong tài khoản Google của chính công ty.', g: ['Bảng tính dễ đọc', 'Tệp gốc trên Drive', 'Thuộc về công ty'] },
    { t: 'Tự động', k: 'GitHub Actions', a: 'Giống ca trực ngoài giờ: việc lặp lại tự chạy theo lịch.', p: 'Những việc chạy theo giờ: vào trang web lấy tin, tải tệp, gộp dữ liệu, gửi báo cáo buổi sáng. Đến giờ, GitHub cấp một máy tạm, chạy xong tự tắt. Giờ chạy đổi được bất kỳ lúc nào.', g: ['Chạy theo lịch', 'Xem nhật ký từng lượt', 'Đổi giờ dễ dàng'] },
    { t: 'Claude Code', k: 'Người xây mọi lớp', a: 'Giống một kỹ sư nhận việc bằng tiếng Việt.', p: 'Bạn mô tả yêu cầu; Claude Code đọc kho mã, viết chương trình, chạy thử rồi gửi một đề xuất thay đổi. Bạn xem mô tả, bấm đồng ý thì thay đổi mới được áp dụng.', g: ['Giao việc bằng lời', 'Tự chạy thử', 'Bạn duyệt trước khi áp dụng'] }
  ];
  const ptab = $('#ptab'), pbody = $('#pbody'), stack = $('#stack');
  ptab.innerHTML = LY.map((l, i) => '<button data-l="' + i + '">' + l.t + '</button>').join('');
  let li = 0, auto = true, at = 0;
  function show(i, user) {
    li = i; if (user) auto = false;
    $$('#ptab button').forEach(b => b.classList.toggle('on', +b.dataset.l === i));
    $$('.ly').forEach(e => e.classList.toggle('on', +e.dataset.l === i));
    $('.builder').classList.toggle('on', i === 4);
    pbody.classList.add('sw');
    setTimeout(() => { const l = LY[i]; pbody.innerHTML = '<div class="an">' + l.k + '</div><h3>' + l.t + '</h3><p>' + l.p + '</p><p style="color:var(--d-sub);font-size:14.5px;margin-top:-6px"><i>' + l.a + '</i></p><div class="tags">' + l.g.map(x => '<span>' + x + '</span>').join('') + '</div>'; pbody.classList.remove('sw'); }, 180);
  }
  $$('#ptab button, .ly, .builder').forEach(b => b.addEventListener('click', () => show(+b.dataset.l, true)));
  show(0);
  const platIO = new IntersectionObserver(es => es.forEach(e => {
    clearInterval(at); if (e.isIntersecting && auto && !RM) at = setInterval(() => { if (auto) show((li + 1) % LY.length); }, 4200);
  }), { threshold: .3 });
  platIO.observe($('#nen-tang'));
  if (!RM && matchMedia('(hover:hover)').matches) $('.stackv').addEventListener('pointermove', e => {
    const r = e.currentTarget.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    stack.style.transform = 'rotateX(' + (58 - y * 10) + 'deg) rotateZ(' + (-40 + x * 14) + 'deg)';
  });

  /* lộ trình 5 chặng */
  const rd = $('#road');
  function road() {
    const r = rd.getBoundingClientRect(), vh = innerHeight;
    const p = Math.max(0, Math.min(1, (vh * .75 - r.top) / (r.height + vh * .2)));
    rd.style.setProperty('--p', p.toFixed(3));
    $$('#road li').forEach((l, i, a) => l.classList.toggle('in', p >= (i + .5) / a.length * .95));
  }
  road();

  /* mua skill: luồng thử */
  const dlg = $('#dlg');
  const step = n => $$('#dlg [data-step]').forEach(s => s.hidden = +s.dataset.step !== n);
  $('#buy').onclick = () => { step(1); dlg.classList.add('on'); setTimeout(() => $('#em').focus(), 200); };
  $$('#dlg [data-close]').forEach(b => b.onclick = () => dlg.classList.remove('on'));
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.classList.remove('on'); });
  addEventListener('keydown', e => { if (e.key === 'Escape') dlg.classList.remove('on'); });
  $('#mkOrder').onclick = () => {
    const em = $('#em').value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { $('#em').focus(); toast('Nhập email để nhận liên kết tải.'); return; }
    const code = 'A4B ' + Math.random().toString(36).slice(2, 7).toUpperCase();
    $('#ocode').textContent = code; $('#oem').textContent = em; drawQR(code); step(2);
  };
  $('#simPay').onclick = () => step(3);
  $('#dl').onclick = () => toast('Bản demo: tệp thật sẽ có sau khi kết nối ngân hàng.');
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
