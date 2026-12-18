/* Phim mở đầu: cảnh đồng bộ theo mốc thời gian từng từ của giọng đọc */
(function () {
  'use strict';
  const OFF = 1.2;
  const CUTS = [[5.775, 0.35], [8.86, 0.5], [12.455, 0.4], [15.905, 0.35], [19.18, 1.3], [21.98, 0.6], [25.745, 0.4], [29.572, 0.45], [32.067, 0.4], [35.402, 0.8], [37.937, 1.1]];
  const at = t => { let s = t; for (const c of CUTS) if (c[0] < t) s += c[1]; return s + OFF; };

  // lời đọc: [câu, mốc bắt đầu từng từ, mốc kết thúc, ẩn phụ đề vì chữ đã hiện trên cảnh]
  const L = [
    ["Mỗi doanh nghiệp đều vận hành bằng thông tin.", [0.0, 0.2, 0.4, 0.72, 0.96, 1.12, 1.44, 1.68, 1.92], 2.16, 1],
    ["Đơn hàng. Khách hàng. Tồn kho. Báo cáo.", [2.64, 2.88, 3.44, 3.68, 4.24, 4.48, 5.12, 5.36], 5.84, 1],
    ["Gói thầu. Giá đối thủ. Tín hiệu thị trường.", [6.0, 6.24, 6.88, 7.04, 7.28, 7.76, 7.92, 8.16, 8.4], 8.8, 1],
    ["Thông tin đến từ khắp nơi… nhưng hiếm khi đến đúng lúc.", [8.96, 9.12, 9.44, 9.68, 9.92, 10.16, 10.92, 11.28, 11.6, 11.84, 12.04, 12.24], 12.48, 1],
    ["Tổng hợp. Lưu trữ. Vận hành. Luân chuyển.", [12.8, 13.04, 13.52, 13.76, 14.4, 14.64, 15.2, 15.44], 16.0, 1],
    ["Bốn bài toán xử lý thông tin cốt lõi của mọi doanh nghiệp.", [16.24, 16.48, 16.64, 16.96, 17.16, 17.32, 17.52, 17.76, 18.0, 18.32, 18.56, 18.76, 18.96], 19.2, 1],
    ["AFB · Kho ứng dụng cho doanh nghiệp.", [19.52, 19.92, 20.16, 20.72, 20.96, 21.12, 21.36, 21.56, 21.76], 22.0, 1],
    ["Ứng dụng, bộ kỹ năng và tiện ích… để giải bốn bài toán ấy.", [22.24, 22.48, 22.96, 23.12, 23.32, 23.6, 23.76, 24.0, 24.36, 24.56, 24.88, 25.12, 25.28, 25.52], 25.68, 0],
    ["Từ bán hàng, tiếp thị… đến kho, đào tạo và quản lý.", [26.0, 26.16, 26.4, 26.92, 27.12, 27.56, 27.76, 28.362, 28.602, 28.882, 29.042, 29.282], 29.522, 0],
    ["Mỗi công cụ, một hướng dẫn từng bước.", [29.842, 30.082, 30.322, 30.762, 30.962, 31.202, 31.442, 31.682], 32.162, 1],
    ["Để thông tin chảy thông suốt… và quyết định đến nhanh hơn.", [32.202, 32.362, 32.562, 32.802, 33.122, 33.362, 33.802, 34.002, 34.202, 34.482, 34.722, 34.962], 35.522, 1],
    ["Đúng thông tin. Đúng người. Đúng lúc.", [35.575, 35.762, 35.922, 36.535, 36.722, 37.335, 37.522], 38.002, 1],
    ["AFB · Kho ứng dụng cho doanh nghiệp.", [38.122, 38.482, 38.722, 39.242, 39.522, 39.682, 39.882, 40.082, 40.282], 40.682, 1]
  ].map(l => ({ text: l[0], w: l[1].map(at), end: at(l[2]), ns: l[3] }));
  const W = (i, k) => L[i].w[k];

  const CHIPS_IN = ['Đơn hàng #2193', 'Khách hàng mới', 'Tồn kho', 'Báo cáo tuần', 'Hoá đơn VAT', 'Đề xuất chi', 'KPI tháng', 'Lịch công tác', 'Phiếu xuất kho', 'Kế hoạch tháng', 'Công nợ', 'Đơn chờ duyệt', 'Lịch đào tạo', 'Báo cáo tháng', 'Chứng từ', 'Hợp đồng'];
  const CHIPS_MK = ['Gói thầu mới', 'Giá đối thủ', 'Kết quả trúng thầu', 'Tin ngành', 'Kế hoạch mua sắm', 'Hãng mới', 'Bài đăng đối thủ', 'Biên bản mở thầu', 'Giá trúng', 'Nhà thầu tham dự', 'Tín hiệu khách hàng', 'Hồ sơ mời thầu'];

  const S = [ // [id, từ, đến, html]
    ['a', 0, W(1, 0), '<div class="big" style="max-width:15ch"><span data-w="0,0">Mỗi</span> <span data-w="0,1">doanh</span> <span data-w="0,2">nghiệp</span> <span data-w="0,3">đều</span> <span data-w="0,4">vận</span> <span data-w="0,5">hành</span> <span data-w="0,6">bằng</span> <em><span data-w="0,7">thông</span> <span data-w="0,8">tin.</span></em></div>'],
    ['b', W(1, 0) - .3, W(3, 0), '<div class="kin" id="kin"></div>'],
    ['c', W(3, 0), W(4, 0) - .2, '<div class="mid"><span data-w="3,0">Thông</span> <span data-w="3,1">tin</span> <span data-w="3,2">đến</span> <span data-w="3,3">từ</span> <span data-w="3,4">khắp</span> <span data-w="3,5">nơi…</span><br><span class="soft"><span data-w="3,6">nhưng</span> <span data-w="3,7">hiếm</span> <span data-w="3,8">khi</span> <span data-w="3,9">đến</span> <em><span data-w="3,10">đúng</span> <span data-w="3,11">lúc.</span></em></span></div>'],
    ['d', W(4, 0) - .2, W(6, 0) - .1, '<div class="fourw"><b data-w="4,0">Tổng hợp</b><b data-w="4,2">Lưu trữ</b><b data-w="4,4">Vận hành</b><b data-w="4,6">Luân chuyển</b></div><div class="mid low" data-w="5,0">Bốn bài toán xử lý thông tin<br>cốt lõi của mọi doanh nghiệp.</div>'],
    ['e', W(6, 0) - .1, W(7, 0) - .2, '<div class="endc" style="text-align:center"><svg class="elogo"><use href="#lg"/></svg><div class="big sweep afb">AFB</div><div class="tagl big2" data-w="6,3">Kho ứng dụng cho doanh nghiệp</div><div class="tagl2">Application for Business</div></div>'],
    ['f', W(7, 0) - .2, W(8, 0) - .1, '<div><div class="trio"><div class="tc" data-w="7,0"><svg><use href="#ic-app"/></svg><b>Ứng dụng</b><span>Thu thập, lưu trữ, vận hành dữ liệu nội bộ</span></div><div class="tc" data-w="7,2"><svg><use href="#ic-skill"/></svg><b>Bộ kỹ năng</b><span>Claude làm việc theo đúng chuẩn của công ty</span></div><div class="tc" data-w="7,6"><svg><use href="#ic-ext"/></svg><b>Tiện ích</b><span>Thông tin thị trường tự tìm đến</span></div></div><div class="mid sm" data-w="7,8">…để giải bốn bài toán ấy.</div></div>'],
    ['g', W(8, 0) - .1, W(9, 0) - .1, '<div class="deps"><span data-w="8,1">Bán hàng</span><span data-w="8,3">Tiếp thị</span><span data-w="8,6">Kho</span><span data-w="8,7">Đào tạo</span><span data-w="8,10">Quản lý</span></div>' +
      '<div class="apps4 wide"><div class="ap" data-w="8,1"><h5>Bán hàng · CRM</h5><div class="kan"><div></div><div></div><div></div><i class="kc c1"></i><i class="kc c2"></i><i class="kc c3"></i></div></div>' +
      '<div class="ap" data-w="8,3"><h5>Tiếp thị · bài đăng</h5><div class="bars5"><i style="--h:40%"></i><i style="--h:65%"></i><i style="--h:52%"></i><i style="--h:88%"></i><i style="--h:74%"></i></div></div><div class="ap" data-w="8,6"><h5>Kho · đơn hàng</h5><div class="steps3"><i></i><i></i><i></i></div><div class="lbl3"><span>Lấy hàng</span><span>Đóng gói</span><span>Giao</span></div></div>' +
      '' +
      '<div class="ap" data-w="8,7"><h5>Đào tạo</h5><div class="bar"><i></i></div><div class="cert"><i class="seal"></i>Chứng chỉ hoàn thành</div></div></div>'],
    ['h', W(9, 0) - .1, W(10, 0) - .1, '<div class="duo"><div class="tx"><div class="fk">Hướng dẫn</div><div class="mid">Mỗi công cụ, một hướng dẫn từng bước.</div></div><div class="mock"><div class="mbar"><i></i><i></i><i></i><span>Hướng dẫn · chuyên đề</span></div><ol class="gst"><li data-w="9,0"><b>1</b>Chuẩn bị tài khoản, dữ liệu</li><li data-w="9,3"><b>2</b>Sao chép prompt, giao việc cho Claude</li><li data-w="9,5"><b>3</b>Bấm thử bản demo</li><li data-w="9,7"><b>4</b>Bật chạy tự động</li></ol><div class="pcard" data-w="9,4"><span>Prompt tạo bot tìm gói mới</span><em>Sao chép</em></div></div></div>'],
    ['i', W(10, 0) - .1, W(11, 0) - .2, '<div class="duo"><div class="tx"><div class="fk">Luân chuyển</div><div class="mid">Thông tin chảy thông suốt. Quyết định đến nhanh hơn.</div></div><div class="mock"><div class="dash"><div class="kpi"><small>Doanh số tháng</small><b data-n="128">0<em>▲ 12%</em></b><svg class="spark" viewBox="0 0 200 70" preserveAspectRatio="none"><path d="M0 60 L25 52 L50 55 L75 40 L100 44 L125 30 L150 33 L175 18 L200 12"/></svg></div><div style="display:grid;gap:10px;align-content:start"><div class="noti"><i></i><div><b>07:20 · Báo cáo buổi sáng</b><span>3 việc cần duyệt hôm nay</span></div></div><div class="kpi"><small>Đơn chờ duyệt</small><b>3</b></div></div></div><div class="go-ok">Đã duyệt · 07:42</div></div></div>'],
    ['j', W(11, 0) - .2, W(12, 0) - .25, '<div class="big stack3"><div data-w="11,0">Đúng thông tin.</div><div data-w="11,3"><em>Đúng người.</em></div><div data-w="11,5">Đúng lúc.</div></div>'],
    ['k', W(12, 0) - .25, 999, '<div class="endc" style="text-align:center"><svg class="elogo"><use href="#lg"/></svg><div class="big sweep afb">AFB</div><div class="tagl big2" data-w="12,3">Kho ứng dụng cho doanh nghiệp</div><div class="tagl2">Application for Business</div></div>']
  ];

  let film, au, scn, hub3d, raf = 0, cur = -1, done = null, started = false, subI = -1;
  const $ = s => document.getElementById(s);

  function build() {
    film = $('film'); au = $('fa');
    $('scenes').innerHTML = S.map(s => '<section class="sc sc-' + s[0] + '">' + s[3] + '</section>').join('');
    scn = [...film.querySelectorAll('.sc')];
    film.querySelectorAll('[data-w]').forEach(e => { if (!e.classList.contains('tc') && !e.classList.contains('ap')) e.classList.add('wd'); });
    // mảnh dữ liệu
    const cloud = document.createElement('div'); cloud.className = 'cloud'; cloud.id = 'cloud';
    const all = CHIPS_IN.map(t => [t, 0]).concat(CHIPS_MK.map(t => [t, 1]));
    cloud.innerHTML = all.map((c, i) => '<span class="chipf' + (c[1] ? ' mk' : '') + '" data-i="' + i + '">' + (c[1] ? '<b>•</b>' : '') + c[0] + '</span>').join('');
    film.querySelector('.sc-b').prepend(cloud);
    [...cloud.children].forEach((e, i) => {
      const mk = e.classList.contains('mk'), a = (i * 2.399) % 6.283, r = 26 + (i * 37 % 18);
      e._x = Math.cos(a) * r * (mk ? 1.05 : .95); e._y = Math.sin(a) * r * .62; e._z = -200 + (i * 53 % 380);
      e._t = mk ? W(2, (i - CHIPS_IN.length) % 9) : W(1, i % 8) - .15 + (i / CHIPS_IN.length) * .4;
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
      hubs: [{ n: 'Tổng hợp', s: 'gom về một chỗ', v: [-.62, .42, -.66] }, { n: 'Lưu trữ', s: 'có cấu trúc, không mất', v: [.68, .3, -.67] }, { n: 'Vận hành', s: 'có quy trình, có hạn', v: [-.5, -.52, -.69] }, { n: 'Luân chuyển', s: 'đúng người, đúng lúc', v: [.55, -.45, -.7] }].map(h => { const l = Math.hypot(...h.v); h.v = h.v.map(x => x / l); return h; }),
      ht: [W(4, 0), W(4, 2), W(4, 4), W(4, 6)].map(x => x - .4)
    });
    au.onended = () => setTimeout(() => finish(false), 400);
    tick();
  }

  function setW(root, t) {
    root.querySelectorAll('[data-w]').forEach(e => { const k = e.dataset.w.split(','), on = t >= W(+k[0], +k[1]) - .05; if (e._on !== on) { e._on = on; e.classList.toggle('on', on); if (!e.classList.contains('wd') && !e.classList.contains('tc') && !e.classList.contains('ap')) e.classList.add('wd'); } });
  }

  function tick() {
    const t = au.currentTime, dur = au.duration || 51;
    $('fprog').style.width = (t / dur * 100).toFixed(2) + '%';
    let ci = -1; S.forEach((s, i) => { if (t >= s[1] && t < s[2]) ci = i; });
    if (ci !== cur) { scn.forEach((e, i) => e.classList.toggle('on', i === ci)); cur = ci; onScene(S[ci] && S[ci][0]); }
    if (ci >= 0) setW(scn[ci], t);
    // canvas: sáng ở cảnh mở đầu và cảnh bốn bài toán
    const id = S[ci] ? S[ci][0] : '';
    $('fc').classList.toggle('on', id === 'a' || id === 'd' || id === 'b');
    $('fc').style.opacity = id === 'd' ? 1 : id === 'a' ? .55 : id === 'b' ? .25 : 0;
    $('fhubs').style.opacity = id === 'd' ? 1 : 0;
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
        const g = t < W(2, 0) - .1 ? [[1, 0, 'Đơn hàng'], [1, 2, 'Khách hàng'], [1, 4, 'Tồn kho'], [1, 6, 'Báo cáo']] : [[2, 0, 'Gói thầu'], [2, 2, 'Giá đối thủ'], [2, 5, 'Tín hiệu thị trường']];
        let last = null; g.forEach(x => { if (t >= W(x[0], x[1]) - .05) last = x[2]; });
        if (kin._v !== last) { kin._v = last; kin.innerHTML = last ? '<span class="kw">' + last + '</span>' : ''; }
      }
    }
    // số đếm
    if (id === 'i') film.querySelectorAll('.sc-i [data-n]').forEach(b => { const p = Math.min(1, (t - S[8][1] - .4) / 1.6); b.firstChild.nodeValue = Math.round(+b.dataset.n * (1 - Math.pow(1 - Math.max(0, p), 3))) + ' tr'; });
    // phụ đề
    let li = -1; L.forEach((l, i) => { if (t >= l.w[0] - .1 && t < l.end + .35) li = i; });
    const sub = $('sub');
    if (li !== subI) { subI = li; sub.innerHTML = li >= 0 && !L[li].ns ? '<div class="en">' + L[li].text.split(' ').map(w => '<span>' + w + '</span>').join(' ') + '</div>' : ''; }
    if (li >= 0 && !L[li].ns) sub.querySelectorAll('.en span').forEach((s, k) => s.classList.toggle('on', t >= L[li].w[k] - .05));
    raf = requestAnimationFrame(tick);
  }

  function onScene(id) {
    if (id === 'g') scn[6].querySelectorAll('.ap').forEach(a => a.classList.remove('on'));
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
