"""scenes.py (chạy 1 lần trên film.js cũ; nay film.js là bản chính, sửa thẳng): thay các cảnh trong assets/js/film.js theo kịch bản intro 19/12/2026 (12 đoạn)."""
import os, re
H = os.path.dirname(os.path.abspath(__file__))
F = os.path.join(H, '..', '..', 'assets', 'js', 'film.js')
s = open(F, encoding='utf8').read()

def span(i, toks):
    return ' '.join('<span data-w="%d,%d">%s</span>' % (i, k, t) for k, t in enumerate(toks))

P0 = 'Mọi quyết định của doanh nghiệp… đều dựa trên thông tin.'.split()
P2 = 'Vậy làm sao để quyết định nhanh hơn… và chính xác hơn?'.split()
P3 = 'Câu trả lời nằm ở cách xử lý dữ liệu.'.split()
P10a = 'Thông tin được xử lý đúng.'.split()

S = r"""  const CHIPS_IN = ['Đơn hàng mới', 'Báo cáo tuần', 'Khách hàng', 'Doanh số tháng', 'Kế hoạch đi địa bàn', 'Tồn đơn chờ xử lý', 'KPI tháng', 'Đề xuất chi', 'Khoá đào tạo', 'Lịch sự kiện', 'Phản hồi khách', 'Đơn chờ duyệt', 'Lịch công tác', 'Hồ sơ khách hàng'];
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
  const ZONES = [[0, 'assets/img/apps/cong-viec.webp', 'Quy trình nội bộ', 'Báo cáo, đơn hàng, đào tạo, phê duyệt'], [5, 'assets/img/apps/khach-muc-tieu.webp', 'Thông tin khách hàng', 'Hồ sơ, lần gặp, phản hồi, chăm sóc'], [10, 'tender/media/e17.webp', 'Thị trường và đối thủ', 'Giá bán, sản phẩm, thị phần, gói thầu']];
  const APPS = [['bao-cao', 'Báo cáo nội bộ'], ['dia-ban', 'Khách hàng và đi địa bàn'], ['fanpage', 'Hiệu quả fanpage'], ['khach-muc-tieu', 'Thông tin khách hàng'], ['hoc-truc-tuyen', 'Đào tạo nội bộ'], ['kpi', 'KPI và báo cáo tháng']];
  const S = [ // [id, từ, đến, html]
    ['a', 0, W(1, 0) - .3, '<div class="big" style="max-width:16ch">__P0__</div>'],
    ['b', W(1, 0) - .3, W(2, 0) - .2, '<div class="kin" id="kin"></div>'],
    ['c', W(2, 0) - .2, W(3, 0) - .15, '<div class="mid" style="max-width:18ch">__P2__</div>'],
    ['d', W(3, 0) - .15, W(4, 0) - .3, '<div class="mid" style="max-width:18ch">__P3__</div>'],
    ['e', W(4, 0) - .3, W(6, 0) - .2, '<div class="sixw">' + SIX.map((t, i) => '<div class="s6" data-w="4,' + (i * 2) + '"><div class="an an' + (i + 1) + '">' + ANI[i] + '</div><b><i>' + (i + 1) + '</i>' + t + '</b></div>').join('') + '</div><div class="mid low" data-w="5,0">Sáu bài toán dữ liệu mà doanh nghiệp nào cũng phải giải.</div>'],
    ['f', W(6, 0) - .2, W(7, 0) - .2, '<div class="zone3">' + ZONES.map(z => '<div class="z3" data-w="6,' + z[0] + '"><img alt="" src="' + z[1] + '"><b>' + z[2] + '</b><span>' + z[3] + '</span></div>').join('') + '</div>'],
    ['g', W(7, 0) - .2, W(8, 0) - .15, '<div class="endc" style="text-align:center"><svg class="elogo"><use href="#lg"/></svg><div class="big sweep afb">AFB</div><div class="tagl big2" data-w="7,3">Kho ứng dụng cho doanh nghiệp</div><div class="tagl2">Application for Business</div></div>'],
    ['h', W(8, 0) - .15, W(9, 0) - .1, '<div class="appw"><div class="mid aph" data-w="8,0">Mỗi ứng dụng giải một phần bài toán ấy.</div><div class="apps6">' + APPS.map((a, i) => '<div class="a6" data-w="8,' + Math.min(8, i * 2) + '"><img alt="" src="assets/img/apps/' + (a[0] === 'bao-cao' ? 'cong-viec' : a[0]) + '.webp"><span>' + a[1] + '</span></div>').join('') + '</div><div class="abadge"><span data-w="8,11">Xây bằng Claude Code</span><span data-w="8,14">Đã vận dụng trong thực tế</span></div></div>'],
    ['i', W(9, 0) - .1, W(10, 0) - .1, '<div class="duo"><div class="tx"><div class="fk">Hướng dẫn</div><div class="mid">Cài đặt từng bước, cho chính doanh nghiệp của bạn.</div></div><div class="mock"><div class="mbar"><i></i><i></i><i></i><span>Hướng dẫn cài đặt</span></div><ol class="gst"><li data-w="9,0"><b>1</b>Chọn cấu hình, chuẩn bị tài khoản</li><li data-w="9,3"><b>2</b>Sao chép prompt, giao việc cho Claude Code</li><li data-w="9,7"><b>3</b>Chạy thử với dữ liệu mẫu</li><li data-w="9,9"><b>4</b>Bật chạy tự động mỗi ngày</li></ol><div class="pcard" data-w="9,5"><span>Prompt soạn sẵn</span><em>Sao chép</em></div></div></div>'],
    ['j', W(10, 0) - .1, W(11, 0) - .2, '<div class="duo"><div class="tx"><div class="fk">Ra quyết định</div><div class="mid"><span data-w="10,0">Thông tin được xử lý đúng.</span> <em data-w="10,6">Quyết định nhanh và chính xác.</em></div></div><div class="mock"><div class="dash"><div class="kpi"><small>Doanh số tháng</small><b data-n="128">0<em>▲ 12%</em></b><svg class="spark" viewBox="0 0 200 70" preserveAspectRatio="none"><path d="M0 60 L25 52 L50 55 L75 40 L100 44 L125 30 L150 33 L175 18 L200 12"/></svg></div><div style="display:grid;gap:10px;align-content:start"><div class="noti"><i></i><div><b>07:20 · Báo cáo buổi sáng</b><span>3 việc cần quyết hôm nay</span></div></div><div class="kpi"><small>Thị phần</small><b>24%</b></div></div></div><div class="go-ok">Đã quyết · 07:42</div></div></div>'],
    ['k', W(11, 0) - .2, 999, '<div class="endc" style="text-align:center"><svg class="elogo"><use href="#lg"/></svg><div class="big sweep afb">AFB</div><div class="tagl big2" data-w="11,3">Ứng dụng thật, <em>cho công việc thật.</em></div><div class="tagl2">Application for Business</div></div>']
  ];
"""
S = S.replace('__P0__', span(0, P0)).replace('__P2__', span(2, P2)).replace('__P3__', span(3, P3))
a = s.index('  const CHIPS_IN = ')
b = s.index('  let film, au, scn,')
s = s[:a] + S + '\n' + s[b:]

# cảnh 3D: 6 nút đúng 6 bài toán, nối thành vòng
lines = s.split('\n')
hi = next(k for k, l in enumerate(lines) if l.startswith('      hubs:'))
if lines[hi + 1].startswith('      ht:'):
    lines[hi:hi + 2] = ["      hubs: [], links: [], ht: [],   // không hiện nút 3D: cảnh sáu bài toán dùng hoạt ảnh"]
s = '\n'.join(lines)
# đổi cách bật canvas + mảnh dữ liệu theo id cảnh mới
s = s.replace("$('fc').classList.toggle('on', id === 'a' || id === 'd' || id === 'b');\n    $('fc').style.opacity = id === 'd' ? 1 : id === 'a' ? .55 : id === 'b' ? .25 : 0;\n    $('fhubs').style.opacity = id === 'd' ? 1 : 0;",
              "$('fc').classList.toggle('on', id === 'a' || id === 'e' || id === 'b');\n    $('fc').style.opacity = id === 'e' ? .3 : id === 'a' ? .55 : id === 'b' ? .25 : 0;\n    $('fhubs').style.opacity = 0;")
s = s.replace("e._t = mk ? W(2, (i - CHIPS_IN.length) % 9) : W(1, i % 8) - .15 + (i / CHIPS_IN.length) * .4;",
              "e._t = mk ? W(1, 7 + (i - CHIPS_IN.length) % 8) : W(1, i % 7) - .15 + (i / CHIPS_IN.length) * .4;")
old_kin = re.search(r"        const g = t < W\(2, 0\) - \.1 \? .*?;\n", s)
assert old_kin, 'kin'
s = s.replace(old_kin.group(0), "        const g = [[1, 0, 'Bán cho ai?'], [1, 3, 'Bán sản phẩm nào?'], [1, 7, 'Giá bao nhiêu?'], [1, 10, 'Đối thủ đang làm gì?']];\n")
s = s.replace("if (sc && cloud.parentNode !== scn[2]) scn[2].prepend(cloud);", "if (sc && cloud.parentNode !== scn[2]) scn[2].prepend(cloud);")
s = s.replace("if (id === 'i') film.querySelectorAll('.sc-i [data-n]').forEach(b => { const p = Math.min(1, (t - S[8][1] - .4) / 1.6);",
              "if (id === 'j') film.querySelectorAll('.sc-j [data-n]').forEach(b => { const p = Math.min(1, (t - S[9][1] - .4) / 1.6);")
s = s.replace("if (id === 'g') scn[6].querySelectorAll('.ap').forEach(a => a.classList.remove('on'));", "if (id === 'h') scn[7].querySelectorAll('.a6').forEach(a => a.classList.remove('on'));")
s = s.replace("if (!e.classList.contains('tc') && !e.classList.contains('ap')) e.classList.add('wd');", "if (!e.classList.contains('tc') && !e.classList.contains('ap') && !e.classList.contains('a6') && !e.classList.contains('s6') && !e.classList.contains('z3')) e.classList.add('wd');")
s = s.replace("const t = au.currentTime, dur = au.duration || 51;", "const t = au.currentTime, dur = au.duration || 52;")
open(F, 'w', encoding='utf8').write(s)
print('ok')
