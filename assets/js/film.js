/* Phim mở đầu: cảnh đồng bộ theo mốc thời gian từng từ của giọng đọc */
(function () {
  'use strict';
  const OFF = 1.2;
  const CUTS = [[3.255, 0.65], [4.26, 0.3], [5.495, 0.3], [6.625, 0.3], [8.1, 0.7], [11.875, 0.6], [14.5, 0.6], [15.18, 0.32], [16.05, 0.32], [16.7, 0.32], [17.34, 0.32], [17.945, 0.32], [19.255, 0.85], [22.42, 0.55], [23.665, 0.15], [26.9, 0.9], [29.58, 0.6], [31.605, 0.35], [33.52, 0.15], [35.66, 0.55], [39.535, 0.65], [41.175, 0.35], [43.095, 0.9], [44.215, 0.4], [45.055, 0.15]];
  const at = t => { let s = t; for (const c of CUTS) if (c[0] < t) s += c[1]; return s + OFF; };

  // lời đọc: [câu, mốc bắt đầu từng từ, mốc kết thúc, ẩn phụ đề vì chữ đã hiện trên cảnh] · sinh bằng _src/intro4/gen_film.py
  const L = [
    ["Mọi quyết định của doanh nghiệp… đều dựa trên thông tin.", [0, 0.28, 0.44, 0.64, 0.8, 1, 1.6, 1.84, 2.08, 2.28, 2.48], 3, 1],
    ["Bán cho ai. Bán sản phẩm nào. Giá bao nhiêu. Đối thủ đang làm gì.", [3.28, 3.52, 3.68, 4.32, 4.48, 4.68, 4.88, 5.6, 5.76, 6, 6.64, 6.8, 7.08, 7.24, 7.44], 7.68, 1],
    ["Vậy làm sao để quyết định nhanh hơn… và chính xác hơn?", [8.16, 8.72, 8.96, 9.2, 9.4, 9.573, 9.72, 9.96, 10.56, 10.72, 10.96, 11.16], 11.36, 1],
    ["Câu trả lời nằm ở cách xử lý dữ liệu.", [11.92, 12.08, 12.24, 12.64, 12.88, 13.04, 13.36, 13.52, 13.76, 13.92], 14.16, 1],
    ["Thu thập. Lưu trữ. Tổng hợp. Trích xuất. Phân tích. Trực quan hoá.", [14.56, 14.72, 15.28, 15.52, 16.08, 16.32, 16.76, 16.96, 17.48, 17.68, 18.16, 18.4, 18.64], 19.16, 1],
    ["Sáu bài toán dữ liệu… mà doanh nghiệp nào cũng phải giải.", [19.44, 19.68, 19.84, 20.08, 20.24, 20.68, 20.8, 21, 21.28, 21.52, 21.72, 21.92], 22.32, 1],
    ["Từ quy trình nội bộ, thông tin khách hàng… đến thị trường và đối thủ cạnh tranh.", [22.48, 22.72, 22.88, 23.08, 23.32, 23.72, 23.92, 24.04, 24.24, 24.76, 24.96, 25.12, 25.52, 25.68, 25.88, 26.08, 26.24], 26.56, 0],
    ["AFB · Kho ứng dụng cho doanh nghiệp.", [26.96, 27.28, 27.52, 28.08, 28.32, 28.48, 28.72, 28.92, 29.12], 29.36, 1],
    ["Mỗi ứng dụng giải một phần bài toán ấy. Xây bằng Claude Code, và đều đã được vận dụng trong thực tế.", [29.62, 29.86, 30.02, 30.26, 30.5, 30.66, 30.9, 31.06, 31.3, 32.02, 32.26, 32.5, 33.02, 33.62, 33.94, 34.18, 34.3, 34.5, 34.66, 34.9, 35.1, 35.3], 35.78, 0],
    ["Kèm hướng dẫn cài đặt từng bước… để bạn dựng cho chính doanh nghiệp mình.", [35.875, 36.075, 36.275, 36.515, 36.715, 36.955, 37.155, 37.595, 37.715, 37.955, 38.195, 38.435, 38.635, 38.835, 38.995], 39.555, 0],
    ["Thông tin được xử lý đúng. Quyết định nhanh… và chính xác.", [39.635, 39.795, 40.115, 40.355, 40.515, 40.675, 41.235, 41.395, 41.635, 42.142, 42.275, 42.515], 43.155, 1],
    ["AFB · Ứng dụng thật, cho công việc thật.", [43.235, 43.475, 43.715, 44.315, 44.435, 44.675, 45.155, 45.315, 45.515, 45.715], 46.115, 1]
  ].map(l => ({ text: l[0], w: l[1].map(at), end: at(l[2]), ns: l[3] }));
  const W = (i, k) => L[i].w[k];

  const CHIPS_IN = ['Đơn hàng mới', 'Báo cáo tuần', 'Khách hàng', 'Doanh số tháng', 'Kế hoạch đi địa bàn', 'Tồn đơn chờ xử lý', 'KPI tháng', 'Đề xuất chi', 'Khoá đào tạo', 'Lịch sự kiện', 'Phản hồi khách', 'Đơn chờ duyệt', 'Lịch công tác', 'Hồ sơ khách hàng'];
  const CHIPS_MK = ['Giá bán thị trường', 'Đối thủ mới', 'Tin ngành', 'Kế hoạch mua sắm', 'Bài đăng đối thủ', 'Thông số sản phẩm', 'Thị phần', 'Nhà phân phối', 'Khảo sát khách hàng'];

  const SIX = ['Thu thập', 'Lưu trữ', 'Tổng hợp', 'Trích xuất', 'Phân tích', 'Trực quan hoá'];
  const SIXI = ['tender/media/e01.webp', 'tender/media/b18.webp', 'tender/media/b19.webp', 'tender/media/e04.webp', 'tender/media/e12.webp', 'tender/media/e13.webp'];
  const ZONES = [[0, 'assets/img/apps/cong-viec.webp', 'Quy trình nội bộ', 'Báo cáo, đơn hàng, đào tạo, phê duyệt'], [5, 'assets/img/apps/khach-muc-tieu.webp', 'Thông tin khách hàng', 'Hồ sơ, lần gặp, phản hồi, chăm sóc'], [10, 'tender/media/e17.webp', 'Thị trường và đối thủ', 'Giá bán, sản phẩm, thị phần, gói thầu']];
  const APPS = [['bao-cao', 'Báo cáo nội bộ'], ['dia-ban', 'Khách hàng và đi địa bàn'], ['fanpage', 'Hiệu quả fanpage'], ['khach-muc-tieu', 'Thông tin khách hàng'], ['hoc-truc-tuyen', 'Đào tạo nội bộ'], ['kpi', 'KPI và báo cáo tháng']];
  const S = [ // [id, từ, đến, html]
    ['a', 0, W(1, 0) - .3, '<div class="big" style="max-width:16ch"><span data-w="0,0">Mọi</span> <span data-w="0,1">quyết</span> <span data-w="0,2">định</span> <span data-w="0,3">của</span> <span data-w="0,4">doanh</span> <span data-w="0,5">nghiệp…</span> <span data-w="0,6">đều</span> <span data-w="0,7">dựa</span> <span data-w="0,8">trên</span> <span data-w="0,9">thông</span> <span data-w="0,10">tin.</span></div>'],
    ['b', W(1, 0) - .3, W(2, 0) - .2, '<div class="kin" id="kin"></div>'],
    ['c', W(2, 0) - .2, W(3, 0) - .15, '<div class="mid" style="max-width:18ch"><span data-w="2,0">Vậy</span> <span data-w="2,1">làm</span> <span data-w="2,2">sao</span> <span data-w="2,3">để</span> <span data-w="2,4">quyết</span> <span data-w="2,5">định</span> <span data-w="2,6">nhanh</span> <span data-w="2,7">hơn…</span> <span data-w="2,8">và</span> <span data-w="2,9">chính</span> <span data-w="2,10">xác</span> <span data-w="2,11">hơn?</span></div>'],
    ['d', W(3, 0) - .15, W(4, 0) - .3, '<div class="mid" style="max-width:18ch"><span data-w="3,0">Câu</span> <span data-w="3,1">trả</span> <span data-w="3,2">lời</span> <span data-w="3,3">nằm</span> <span data-w="3,4">ở</span> <span data-w="3,5">cách</span> <span data-w="3,6">xử</span> <span data-w="3,7">lý</span> <span data-w="3,8">dữ</span> <span data-w="3,9">liệu.</span></div>'],
    ['e', W(4, 0) - .3, W(6, 0) - .2, '<div class="sixw">' + SIX.map((t, i) => '<div class="s6" data-w="4,' + (i * 2) + '"><img alt="" src="' + SIXI[i] + '"><b><i>' + (i + 1) + '</i>' + t + '</b></div>').join('') + '</div><div class="mid low" data-w="5,0">Sáu bài toán dữ liệu mà doanh nghiệp nào cũng phải giải.</div>'],
    ['f', W(6, 0) - .2, W(7, 0) - .2, '<div class="zone3">' + ZONES.map(z => '<div class="z3" data-w="6,' + z[0] + '"><img alt="" src="' + z[1] + '"><b>' + z[2] + '</b><span>' + z[3] + '</span></div>').join('') + '</div>'],
    ['g', W(7, 0) - .2, W(8, 0) - .15, '<div class="endc" style="text-align:center"><svg class="elogo"><use href="#lg"/></svg><div class="big sweep afb">AFB</div><div class="tagl big2" data-w="7,3">Kho ứng dụng cho doanh nghiệp</div><div class="tagl2">Application for Business</div></div>'],
    ['h', W(8, 0) - .15, W(9, 0) - .1, '<div class="appw"><div class="apps6">' + APPS.map((a, i) => '<div class="a6" data-w="8,' + Math.min(8, i * 2) + '"><img alt="" src="assets/img/apps/' + (a[0] === 'bao-cao' ? 'cong-viec' : a[0]) + '.webp"><span>' + a[1] + '</span></div>').join('') + '</div><div class="abadge"><span data-w="8,11">Xây bằng Claude Code</span><span data-w="8,14">Đã vận dụng trong thực tế</span></div></div>'],
    ['i', W(9, 0) - .1, W(10, 0) - .1, '<div class="duo"><div class="tx"><div class="fk">Hướng dẫn</div><div class="mid">Cài đặt từng bước, cho chính doanh nghiệp của bạn.</div></div><div class="mock"><div class="mbar"><i></i><i></i><i></i><span>Hướng dẫn cài đặt</span></div><ol class="gst"><li data-w="9,0"><b>1</b>Chọn cấu hình, chuẩn bị tài khoản</li><li data-w="9,3"><b>2</b>Sao chép prompt, giao việc cho Claude Code</li><li data-w="9,7"><b>3</b>Chạy thử với dữ liệu mẫu</li><li data-w="9,9"><b>4</b>Bật chạy tự động mỗi ngày</li></ol><div class="pcard" data-w="9,5"><span>Prompt soạn sẵn</span><em>Sao chép</em></div></div></div>'],
    ['j', W(10, 0) - .1, W(11, 0) - .2, '<div class="duo"><div class="tx"><div class="fk">Ra quyết định</div><div class="mid"><span data-w="10,0">Thông tin được xử lý đúng.</span> <em data-w="10,6">Quyết định nhanh và chính xác.</em></div></div><div class="mock"><div class="dash"><div class="kpi"><small>Doanh số tháng</small><b data-n="128">0<em>▲ 12%</em></b><svg class="spark" viewBox="0 0 200 70" preserveAspectRatio="none"><path d="M0 60 L25 52 L50 55 L75 40 L100 44 L125 30 L150 33 L175 18 L200 12"/></svg></div><div style="display:grid;gap:10px;align-content:start"><div class="noti"><i></i><div><b>07:20 · Báo cáo buổi sáng</b><span>3 việc cần quyết hôm nay</span></div></div><div class="kpi"><small>Thị phần</small><b>24%</b></div></div></div><div class="go-ok">Đã quyết · 07:42</div></div></div>'],
    ['k', W(11, 0) - .2, 999, '<div class="endc" style="text-align:center"><svg class="elogo"><use href="#lg"/></svg><div class="big sweep afb">AFB</div><div class="tagl big2" data-w="11,3">Ứng dụng thật, <em>cho công việc thật.</em></div><div class="tagl2">Application for Business</div></div>']
  ];

  let film, au, scn, hub3d, raf = 0, cur = -1, done = null, started = false, subI = -1;
  const $ = s => document.getElementById(s);

  function build() {
    film = $('film'); au = $('fa');
    $('scenes').innerHTML = S.map(s => '<section class="sc sc-' + s[0] + '">' + s[3] + '</section>').join('');
    scn = [...film.querySelectorAll('.sc')];
    film.querySelectorAll('[data-w]').forEach(e => { if (!e.classList.contains('tc') && !e.classList.contains('ap') && !e.classList.contains('a6') && !e.classList.contains('s6') && !e.classList.contains('z3')) e.classList.add('wd'); });
    // mảnh dữ liệu
    const cloud = document.createElement('div'); cloud.className = 'cloud'; cloud.id = 'cloud';
    const all = CHIPS_IN.map(t => [t, 0]).concat(CHIPS_MK.map(t => [t, 1]));
    cloud.innerHTML = all.map((c, i) => '<span class="chipf' + (c[1] ? ' mk' : '') + '" data-i="' + i + '">' + (c[1] ? '<b>•</b>' : '') + c[0] + '</span>').join('');
    film.querySelector('.sc-b').prepend(cloud);
    [...cloud.children].forEach((e, i) => {
      const mk = e.classList.contains('mk'), a = (i * 2.399) % 6.283, r = 26 + (i * 37 % 18);
      e._x = Math.cos(a) * r * (mk ? 1.05 : .95); e._y = Math.sin(a) * r * .62; e._z = -200 + (i * 53 % 380);
      e._t = mk ? W(1, 7 + (i - CHIPS_IN.length) % 8) : W(1, i % 7) - .15 + (i / CHIPS_IN.length) * .4;
      e.style.transform = 'translate(-50%,-50%) translate3d(' + e._x * .2 + 'vw,' + e._y * .2 + 'vh,-600px)';
    });
    $('playFilm').onclick = play; $('skipGate').onclick = () => finish(true);
    $('skipFilm').onclick = () => finish(true);
    $('muteBtn').onclick = () => { au.muted = !au.muted; $('muteBtn').textContent = au.muted ? 'Bật tiếng' : 'Tắt tiếng'; };
    $('ccBtn').onclick = () => { film.classList.toggle('nocc'); $('ccBtn').textContent = 'Phụ đề: ' + (film.classList.contains('nocc') ? 'tắt' : 'bật'); };
    addEventListener('keydown', e => { if (!film.hidden && e.key === 'Escape') finish(true); });
  }

  function play() {
    if (started) return; started = true;
    $('gate').classList.add('gone'); $('fctl').hidden = false; film.classList.add('cine');
    au.currentTime = 0; au.load();
    const p = au.play(); if (p && p.catch) p.catch(() => { /* không phát được tiếng: vẫn chạy hình */ au.muted = true; $('muteBtn').textContent = 'Bật tiếng'; $('muteBtn').classList.add('hint'); au.play().catch(() => {}); });
    hub3d = window.Scene3D($('fc'), $('fhubs'), {
      clock: () => Math.max(0, au.currentTime - 0.4), noRing: false,
      hubs: [], links: [], ht: [],   // không hiện nút 3D: cảnh sáu bài toán dùng ảnh giao diện thật
    });
    au.onended = () => setTimeout(() => finish(false), 400);
    tick();
  }

  function setW(root, t) {
    root.querySelectorAll('[data-w]').forEach(e => { const k = e.dataset.w.split(','), on = t >= W(+k[0], +k[1]) - .05; if (e._on !== on) { e._on = on; e.classList.toggle('on', on); if (!e.classList.contains('wd') && !e.classList.contains('tc') && !e.classList.contains('ap')) e.classList.add('wd'); } });
  }

  function tick() {
    const t = au.currentTime, dur = au.duration || 62;
    $('fprog').style.width = (t / dur * 100).toFixed(2) + '%';
    let ci = -1; S.forEach((s, i) => { if (t >= s[1] && t < s[2]) ci = i; });
    if (ci !== cur) { scn.forEach((e, i) => e.classList.toggle('on', i === ci)); cur = ci; onScene(S[ci] && S[ci][0]); }
    if (ci >= 0) setW(scn[ci], t);
    // canvas: sáng ở cảnh mở đầu và cảnh bốn bài toán
    const id = S[ci] ? S[ci][0] : '';
    $('fc').classList.toggle('on', id === 'a' || id === 'e' || id === 'b');
    $('fc').style.opacity = id === 'e' ? 1 : id === 'a' ? .55 : id === 'b' ? .25 : 0;
    $('fhubs').style.opacity = id === 'e' ? 1 : 0;
    // mảnh dữ liệu
    const cloud = $('cloud');
    if (id === 'b' || id === 'c') {
      const sc = id === 'c';
      [...cloud.children].forEach(e => {
        const on = t >= e._t;
        const k = sc ? 2.6 : 1, z = sc ? 300 : e._z;
        e.style.opacity = sc ? .12 : on ? 1 : 0;
        e.style.transform = 'translate(-50%,-50%) translate3d(' + (e._x * k) + 'vw,' + (e._y * k) + 'vh,' + (on ? z : -600) + 'px)';
      });
      if (sc && cloud.parentNode !== scn[2]) scn[2].prepend(cloud);
      const kin = $('kin'); if (kin) {
        const g = [[1, 0, 'Bán cho ai?'], [1, 3, 'Bán sản phẩm nào?'], [1, 7, 'Giá bao nhiêu?'], [1, 10, 'Đối thủ đang làm gì?']];
        let last = null; g.forEach(x => { if (t >= W(x[0], x[1]) - .05) last = x[2]; });
        if (kin._v !== last) { kin._v = last; kin.innerHTML = last ? '<span class="kw">' + last + '</span>' : ''; }
      }
    }
    // số đếm
    if (id === 'j') film.querySelectorAll('.sc-j [data-n]').forEach(b => { const p = Math.min(1, (t - S[9][1] - .4) / 1.6); b.firstChild.nodeValue = Math.round(+b.dataset.n * (1 - Math.pow(1 - Math.max(0, p), 3))) + ' tr'; });
    // phụ đề
    let li = -1; L.forEach((l, i) => { if (t >= l.w[0] - .1 && t < l.end + .35) li = i; });
    const sub = $('sub');
    if (li !== subI) { subI = li; sub.innerHTML = li >= 0 && !L[li].ns ? '<div class="en">' + L[li].text.split(' ').map(w => '<span>' + w + '</span>').join(' ') + '</div>' : ''; }
    if (li >= 0 && !L[li].ns) sub.querySelectorAll('.en span').forEach((s, k) => s.classList.toggle('on', t >= L[li].w[k] - .05));
    raf = requestAnimationFrame(tick);
  }

  function onScene(id) {
    if (id === 'h') scn[7].querySelectorAll('.a6').forEach(a => a.classList.remove('on'));
  }

  function finish(skip) {
    if (film.classList.contains('out')) return;
    try { localStorage.setItem('a4b_seen', '1'); } catch (e) { }
    film.classList.add('out');
    const fade = () => { if (au.volume > .06) { au.volume -= .06; setTimeout(fade, 40); } else au.pause(); };
    if (!au.paused) fade();
    setTimeout(() => { cancelAnimationFrame(raf); if (hub3d) hub3d.kill(); film.hidden = true; film.classList.remove('out', 'cine'); }, 1100);
    if (done) done(skip);
  }

  window.Film = {
    open(cb) {
      done = cb; if (!film) build();
      started = false; cur = -1; subI = -1; au.volume = 1;
      film.hidden = false; $('gate').classList.remove('gone'); $('fctl').hidden = true; $('fprog').style.width = 0;
      scn.forEach(e => e.classList.remove('on')); $('sub').innerHTML = '';
      const sb = film.querySelector('.sc-b'), cl = $('cloud'); if (cl && cl.parentNode !== sb) sb.prepend(cl);
    },
    play() { play(); }
  };
})();
