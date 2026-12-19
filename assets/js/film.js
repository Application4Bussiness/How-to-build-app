/* Phim mở đầu: cảnh đồng bộ theo mốc thời gian từng từ của giọng đọc */
(function () {
  'use strict';
  const OFF = 1.2;
  const CUTS = [[2.722, 0.4], [3.68, 0.15], [4.822, 0.15], [5.795, 0.15], [7.032, 0.4], [10.417, 0.35], [12.933, 0.35], [13.698, 0.16], [14.455, 0.16], [15.19, 0.16], [15.735, 0.16], [16.344, 0.16], [17.323, 0.5], [20.261, 0.3], [21.507, 0.06], [24.2, 0.5], [26.711, 0.35], [28.718, 0.2], [30.441, 0.06], [32.407, 0.3], [35.839, 0.4], [37.281, 0.2], [39.112, 0.55], [40.13, 0.25], [40.857, 0.06]];
  const at = t => { let s = t; for (const c of CUTS) if (c[0] < t) s += c[1]; return s + OFF; };

  // lời đọc: [câu, mốc bắt đầu từng từ, mốc kết thúc, ẩn phụ đề vì chữ đã hiện trên cảnh] · sinh bằng _src/intro4/gen_film.py
  const L = [
    ["Mọi quyết định của doanh nghiệp… đều dựa trên thông tin.", [0.0, 0.255, 0.4, 0.582, 0.727, 0.909, 1.455, 1.673, 1.891, 2.073, 2.255], 2.727, 1],
    ["Bán cho ai. Bán sản phẩm nào. Giá bao nhiêu. Đối thủ đang làm gì.", [2.982, 3.2, 3.345, 3.927, 4.073, 4.255, 4.436, 5.091, 5.236, 5.455, 6.036, 6.182, 6.436, 6.582, 6.764], 6.982, 1],
    ["Vậy làm sao để quyết định nhanh hơn… và chính xác hơn?", [7.418, 7.927, 8.145, 8.364, 8.545, 8.703, 8.836, 9.055, 9.6, 9.745, 9.964, 10.145], 10.327, 1],
    ["Câu trả lời nằm ở cách xử lý dữ liệu.", [10.836, 10.982, 11.127, 11.491, 11.709, 11.855, 12.145, 12.291, 12.509, 12.655], 12.873, 1],
    ["Thu thập. Lưu trữ. Tổng hợp. Trích xuất. Phân tích. Trực quan hoá.", [13.236, 13.382, 13.891, 14.109, 14.618, 14.836, 15.236, 15.418, 15.891, 16.073, 16.509, 16.727, 16.945], 17.418, 1],
    ["Sáu bài toán dữ liệu… mà doanh nghiệp nào cũng phải giải.", [17.673, 17.891, 18.036, 18.255, 18.4, 18.8, 18.909, 19.091, 19.345, 19.564, 19.745, 19.927], 20.291, 1],
    ["Từ quy trình nội bộ, thông tin khách hàng… đến thị trường và đối thủ cạnh tranh.", [20.436, 20.655, 20.8, 20.982, 21.2, 21.564, 21.745, 21.855, 22.036, 22.509, 22.691, 22.836, 23.2, 23.345, 23.527, 23.709, 23.855], 24.145, 0],
    ["AFB · Kho ứng dụng cho doanh nghiệp.", [24.509, 24.8, 25.018, 25.527, 25.745, 25.891, 26.109, 26.291, 26.473], 26.691, 1],
    ["Mỗi ứng dụng giải một phần bài toán ấy. Xây bằng Claude Code, và đều đã được vận dụng trong thực tế.", [26.927, 27.145, 27.291, 27.509, 27.727, 27.873, 28.091, 28.236, 28.455, 29.109, 29.327, 29.545, 30.018, 30.564, 30.855, 31.073, 31.182, 31.364, 31.509, 31.727, 31.909, 32.091], 32.527, 1],
    ["Kèm hướng dẫn cài đặt từng bước… để bạn dựng cho chính doanh nghiệp mình.", [32.614, 32.795, 32.977, 33.195, 33.377, 33.595, 33.777, 34.177, 34.286, 34.505, 34.723, 34.941, 35.123, 35.305, 35.45], 35.959, 0],
    ["Thông tin được xử lý đúng. Quyết định nhanh… và chính xác.", [36.032, 36.177, 36.468, 36.686, 36.832, 36.977, 37.486, 37.632, 37.85, 38.311, 38.432, 38.65], 39.232, 1],
    ["AFB · Ứng dụng thật, cho công việc thật.", [39.305, 39.523, 39.741, 40.286, 40.395, 40.614, 41.05, 41.195, 41.377, 41.559], 41.923, 1]
  ].map(l => ({ text: l[0], w: l[1].map(at), end: at(l[2]), ns: l[3] }));
  const W = (i, k) => L[i].w[k];

  const CHIPS_IN = ['Đơn hàng mới', 'Báo cáo tuần', 'Khách hàng', 'Doanh số tháng', 'Kế hoạch đi địa bàn', 'Tồn đơn chờ xử lý', 'KPI tháng', 'Đề xuất chi', 'Khoá đào tạo', 'Lịch sự kiện', 'Phản hồi khách', 'Đơn chờ duyệt', 'Lịch công tác', 'Hồ sơ khách hàng'];
  const CHIPS_MK = ['Giá bán thị trường', 'Đối thủ mới', 'Tin ngành', 'Kế hoạch mua sắm', 'Bài đăng đối thủ', 'Thông số sản phẩm', 'Thị phần', 'Nhà phân phối', 'Khảo sát khách hàng'];

  const SIX = ['Thu thập', 'Lưu trữ', 'Tổng hợp', 'Trích xuất', 'Phân tích', 'Trực quan hoá'];
  // 6 hoạt ảnh cho sáu bài toán (19/12/2026): chạy bằng CSS khi thẻ hiện (.s6.on), số đếm bằng tick()
  const ROWS = n => Array.from({ length: n }, (_, i) => '<p style="--d:' + (.45 + i * .38).toFixed(2) + 's"><span></span><span></span><span></span></p>').join('');
  const LN = n => Array.from({ length: n }, (_, i) => '<i class="' + ([2, 5, 7].includes(i) ? 'k k' + [2, 5, 7].indexOf(i) : '') + '"></i>').join('');
  const ANI = [
    '<div class="br"><i></i><i></i><i></i><span>muasamcong.mof.gov.vn</span><em>Tự động</em></div><div class="flow"><span></span><span></span><span></span><span></span><span></span></div><div class="sh"><div class="hd"><span></span><span></span><span></span></div>' + ROWS(5) + '</div>',
    '<div class="db"><div class="lv"></div><i class="cap"></i></div><div class="drop"><span></span><span></span><span></span></div><div class="cnt"><b data-n="12480" data-u="">0</b><small>dòng dữ liệu đã lưu</small><div class="tg"><span>Google Sheet</span><span>Sao lưu mỗi ngày</span><span>Phân quyền xem</span></div></div>',
    '<div class="mini m0"><b>Sales</b><i></i><i></i></div><div class="mini m1"><b>Marketing</b><i></i><i></i></div><div class="mini m2"><b>Back office</b><i></i><i></i></div><svg class="cn" viewBox="0 0 160 90" preserveAspectRatio="none"><path d="M27 25 C27 36 80 34 80 47"/><path d="M80 25 L80 47"/><path d="M133 25 C133 36 80 34 80 47"/><path class="mv" d="M27 25 C27 36 80 34 80 47"/><path class="mv" d="M80 25 L80 47"/><path class="mv" d="M133 25 C133 36 80 34 80 47"/></svg><div class="sum"><b>Báo cáo tổng hợp</b><p><span></span><em></em></p><p><span></span><em></em></p><p class="tot"><span>Tổng</span><em data-n="3" data-u=" bộ phận">0</em></p></div>',
    '<div class="doc"><small>Tài liệu.pdf</small>' + LN(9) + '<div class="scan"></div></div><svg class="ar" viewBox="0 0 20 10"><path d="M1 5 H17 M13 1 L18 5 L13 9"/></svg><div class="fm"><small>Dữ liệu trích xuất</small><div class="fd f0"><span>Sản phẩm</span><b>Vật tư A</b></div><div class="fd f1"><span>Số lượng</span><b>1.200</b></div><div class="fd f2"><span>Đơn giá</span><b>45.000 đ</b></div></div>',
    '<small class="ttl">Doanh số theo tháng</small><div class="ch">' + [34, 46, 40, 58, 52, 70, 86].map((h, i) => '<i style="--h:' + h + '%;--d:' + (.25 + i * .14).toFixed(2) + 's"></i>').join('') + '</div><svg class="tr" viewBox="0 0 100 50" preserveAspectRatio="none"><path d="M4 40 L18 33 L32 36 L46 24 L60 28 L74 16 L90 6"/></svg><em class="bd">▲ 18%</em>',
    '<svg class="dn" viewBox="0 0 42 42"><circle class="bg" cx="21" cy="21" r="15.9"/><circle class="s0" cx="21" cy="21" r="15.9"/><circle class="s1" cx="21" cy="21" r="15.9"/><circle class="s2" cx="21" cy="21" r="15.9"/><text x="21" y="23.5">24%</text></svg><div class="kp"><small>Doanh số</small><b data-n="128" data-u=" tr">0</b><svg viewBox="0 0 100 30" preserveAspectRatio="none"><path d="M0 26 L14 22 L28 24 L42 15 L56 18 L70 9 L84 11 L100 3"/></svg></div><div class="lg"><span><i></i>Nhóm A</span><span><i></i>Nhóm B</span><span><i></i>Nhóm C</span></div>'
  ];
  const ZONES = [[0, 'assets/img/film/bao-cao.webp', 'Quy trình nội bộ', 'Báo cáo, đơn hàng, đào tạo, phê duyệt'], [5, 'assets/img/film/khach-hang.webp', 'Thông tin khách hàng', 'Hồ sơ, lần gặp, phản hồi, chăm sóc'], [10, 'tender/media/e17.webp', 'Thị trường và đối thủ', 'Giá bán, sản phẩm, thị phần, gói thầu']];
  const APPS = [['bao-cao', 'Báo cáo nội bộ'], ['dia-ban', 'Khách hàng và đi địa bàn'], ['fanpage', 'Hiệu quả fanpage'], ['khach-hang', 'Thông tin khách hàng'], ['dao-tao', 'Đào tạo nội bộ'], ['kpi', 'KPI và báo cáo tháng']];   // ảnh nét dựng từ app thật, dữ liệu + tên giả (19/12/2026)
  const S = [ // [id, từ, đến, html]
    ['a', 0, W(1, 0) - .3, '<div class="big" style="max-width:16ch"><span data-w="0,0">Mọi</span> <span data-w="0,1">quyết</span> <span data-w="0,2">định</span> <span data-w="0,3">của</span> <span data-w="0,4">doanh</span> <span data-w="0,5">nghiệp…</span> <span data-w="0,6">đều</span> <span data-w="0,7">dựa</span> <span data-w="0,8">trên</span> <span data-w="0,9">thông</span> <span data-w="0,10">tin.</span></div>'],
    ['b', W(1, 0) - .3, W(2, 0) - .2, '<div class="kin" id="kin"></div>'],
    ['c', W(2, 0) - .2, W(3, 0) - .15, '<div class="mid" style="max-width:18ch"><span data-w="2,0">Vậy</span> <span data-w="2,1">làm</span> <span data-w="2,2">sao</span> <span data-w="2,3">để</span> <span data-w="2,4">quyết</span> <span data-w="2,5">định</span> <span data-w="2,6">nhanh</span> <span data-w="2,7">hơn…</span> <span data-w="2,8">và</span> <span data-w="2,9">chính</span> <span data-w="2,10">xác</span> <span data-w="2,11">hơn?</span></div>'],
    ['d', W(3, 0) - .15, W(4, 0) - .3, '<div class="mid" style="max-width:18ch"><span data-w="3,0">Câu</span> <span data-w="3,1">trả</span> <span data-w="3,2">lời</span> <span data-w="3,3">nằm</span> <span data-w="3,4">ở</span> <span data-w="3,5">cách</span> <span data-w="3,6">xử</span> <span data-w="3,7">lý</span> <span data-w="3,8">dữ</span> <span data-w="3,9">liệu.</span></div>'],
    ['e', W(4, 0) - .3, W(6, 0) - .2, '<div class="sixw">' + SIX.map((t, i) => '<div class="s6" data-w="4,' + (i * 2) + '"><div class="an an' + (i + 1) + '">' + ANI[i] + '</div><b><i>' + (i + 1) + '</i>' + t + '</b></div>').join('') + '</div><div class="mid low" data-w="5,0">Sáu bài toán dữ liệu mà doanh nghiệp nào cũng phải giải.</div>'],
    ['f', W(6, 0) - .2, W(7, 0) - .2, '<div class="zone3">' + ZONES.map(z => '<div class="z3" data-w="6,' + z[0] + '"><img alt="" src="' + z[1] + '"><b>' + z[2] + '</b><span>' + z[3] + '</span></div>').join('') + '</div>'],
    ['g', W(7, 0) - .2, W(8, 0) - .15, '<div class="endc" style="text-align:center"><svg class="elogo"><use href="#lg"/></svg><div class="big sweep afb">AFB</div><div class="tagl big2" data-w="7,3">Kho ứng dụng cho doanh nghiệp</div><div class="tagl2">Application for Business</div></div>'],
    ['h', W(8, 0) - .15, W(9, 0) - .1, '<div class="appw"><div class="mid aph" data-w="8,0">Mỗi ứng dụng giải một phần bài toán ấy.</div><div class="apps6">' + APPS.map((a, i) => '<div class="a6" data-w="8,' + Math.min(8, i * 2) + '"><img alt="" src="assets/img/film/' + a[0] + '.webp"><span>' + a[1] + '</span></div>').join('') + '</div><div class="abadge"><span data-w="8,11">Xây bằng Claude Code</span><span data-w="8,14">Đã vận dụng trong thực tế</span></div></div>'],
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
    const t = au.currentTime, dur = au.duration || 52;
    $('fprog').style.width = (t / dur * 100).toFixed(2) + '%';
    let ci = -1; S.forEach((s, i) => { if (t >= s[1] && t < s[2]) ci = i; });
    if (ci !== cur) { scn.forEach((e, i) => e.classList.toggle('on', i === ci)); cur = ci; onScene(S[ci] && S[ci][0]); }
    if (ci >= 0) setW(scn[ci], t);
    // canvas: sáng ở cảnh mở đầu và cảnh bốn bài toán
    const id = S[ci] ? S[ci][0] : '';
    $('fc').classList.toggle('on', id === 'a' || id === 'e' || id === 'b');
    $('fc').style.opacity = id === 'e' ? .3 : id === 'a' ? .55 : id === 'b' ? .25 : 0;
    $('fhubs').style.opacity = 0;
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
    if (id === 'e') scn[4].querySelectorAll('.s6').forEach(c => { const t0 = W(4, +c.dataset.w.split(',')[1]); c.querySelectorAll('[data-n]').forEach(b => { const p = Math.max(0, Math.min(1, (t - t0 - .6) / 1.8)); b.textContent = Math.round(+b.dataset.n * (1 - Math.pow(1 - p, 3))).toLocaleString('vi-VN') + b.dataset.u; }); });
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
