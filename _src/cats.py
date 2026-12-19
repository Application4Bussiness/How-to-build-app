import re, html
p = '/home/user/How-to-build-app/index.html'
s = open(p).read()
E = html.escape
GR = [  # khoá, tên, biểu tượng
    ('qt', 'Quy trình và vận hành', 'i-route'),
    ('tt', 'Quản lý thông tin', 'i-database'),
    ('mxh', 'Mạng xã hội', 'i-megaphone'),
    ('nc', 'Nghiên cứu thị trường', 'i-radar'),
    ('gia', 'Giá bán và sản phẩm', 'i-chart-column'),
]
DN = {'S': 'Sales', 'M': 'Marketing', 'B': 'Back office'}
# (nhóm, tên, mô tả, ảnh hoặc biểu tượng, bộ phận)
A = [
    ('qt', 'Báo cáo nội bộ', 'Việc của từng người theo tuần, tiến độ, báo cáo tuần và tháng, cảnh báo việc trễ hạn mỗi sáng.', 'cong-viec', 'SMB'),
    ('qt', 'Quản lý khách hàng và đi địa bàn', 'Kế hoạch gặp khách, ảnh tại điểm, kết quả từng lượt. Quản lý xem ngay trên điện thoại.', 'dia-ban', 'S'),
    ('qt', 'Bản đồ làm việc', 'Lịch làm việc của cả nhóm trên bản đồ: ai đang ở đâu, gặp ai, tuần tới đi đâu.', 'ban-do-lam-viec', 'S'),
    ('qt', 'Đơn hàng và duyệt đơn', 'Nhân viên nhập đơn kèm chứng từ, quản lý duyệt trên điện thoại, doanh số tự cộng theo tháng.', 'don-hang', 'SB'),
    ('qt', 'Quy trình xử lý đơn hàng', 'Từ khi nhận đơn đến đóng gói, giao hàng. Mỗi bước có người làm, giờ dự kiến và nhắc khi chậm.', '#i-list-checks', 'B'),
    ('qt', 'Đào tạo nội bộ', 'Khoá học bằng video và tài liệu, bài kiểm tra, cấp chứng chỉ khi học xong.', 'hoc-truc-tuyen', 'SMB'),
    ('qt', 'Podcast học tiếng Anh', 'Mỗi ngày một số podcast ngắn về ngành, kèm từ vựng và bài kiểm tra nghe.', 'podcast', 'SMB'),
    ('qt', 'Đề xuất và phê duyệt', 'Đề xuất tài sản, chi phí, công tác. Người duyệt nhận email, bấm duyệt ngay trên điện thoại.', 'tai-san', 'B'),
    ('qt', 'Tiếp nhận khiếu nại', 'Từ tiếp nhận, phân loại, điều tra đến phản hồi khách. Mỗi bước có người duyệt và hạn xử lý.', 'khieu-nai', 'MB'),
    ('qt', 'Quản lý sự kiện', 'Việc chuẩn bị theo mốc thời gian, người phụ trách, nhắc khi trễ, số người đăng ký theo ngày.', 'su-kien', 'M'),
    ('qt', 'Lịch làm việc chung', 'Lịch công việc, sự kiện, công tác, đào tạo của cả công ty trên một lịch.', 'lich-chung', 'SMB'),
    ('tt', 'Theo dõi doanh số bán hàng', 'Doanh số theo nhà phân phối, sản phẩm và tháng, so với kế hoạch và dự báo.', '#i-chart-column', ''),
    ('tt', 'Quản lý thông tin sản phẩm', 'Catalogue, hướng dẫn sử dụng, hình ảnh, thông số của từng sản phẩm ở một chỗ, tìm trong vài giây.', 'tai-lieu', ''),
    ('tt', 'KPI và báo cáo tháng', 'Chỉ số của từng người tự cập nhật từ các ứng dụng khác, báo cáo theo mẫu chỉ cần bấm gửi.', 'kpi', ''),
    ('mxh', 'Hiệu quả fanpage và quảng cáo', 'Lượt xem, tương tác, chi phí quảng cáo và bài hiệu quả nhất của từng trang, cập nhật mỗi giờ.', 'fanpage', ''),
    ('mxh', 'Lịch bài đăng', 'Mọi bài đã đăng theo ngày, đánh dấu bài thu hút nhất để lên kế hoạch nội dung.', 'lich-bai-dang', ''),
    ('mxh', 'Hồ sơ và chăm sóc khách hàng', 'Tin nhắn của khách gộp thành hồ sơ, chấm mức quan tâm, ghi lại từng lần chăm sóc.', 'cham-soc', ''),
    ('nc', 'Thông tin khách hàng trên bản đồ', 'Mọi bệnh viện, phòng khám trong địa bàn, kèm tin mới, dịch vụ và nhân sự đọc từ website của họ.', 'khach-muc-tieu', ''),
    ('nc', 'Nghiên cứu đối thủ cạnh tranh', 'Hãng, nhà phân phối, sản phẩm và thị phần của đối thủ, cập nhật từ dữ liệu công khai.', '#i-swords', ''),
    ('nc', 'Nghe ngóng mạng xã hội', 'Bài đăng của khách hàng, đối thủ, hội nghề nghiệp theo chủ đề bạn quan tâm, gom về một chỗ.', 'nghe-ngong', ''),
    ('nc', 'Khảo sát bằng mã QR', 'Khách quét mã, trả lời trên điện thoại, kết quả vào bảng tính và thống kê ngay.', 'khao-sat', ''),
    ('gia', 'Giá bán trên thị trường', 'Giá bán lẻ trên các trang thương mại điện tử, theo hãng và nhóm sản phẩm, cập nhật định kỳ.', '#i-globe', ''),
    ('gia', 'So sánh thông số sản phẩm', 'Thông số, xuất xứ, chứng nhận của từng hãng đặt cạnh nhau theo cùng bộ tiêu chí.', '#i-sliders-horizontal', ''),
]
G = {k: (n, ic) for k, n, ic in GR}

def seg(g):
    n, ic = G[g]
    return '<span class="seg"><svg class="ic"><use href="#%s"/></svg>%s</span>' % (ic, E(n))

def dps(d):
    if not d: return ''
    if len(d) == 3: return '<span class="dps"><span>Mọi bộ phận</span></span>'
    return '<span class="dps">' + ''.join('<span>%s</span>' % DN[c] for c in d) + '</span>'

def card(a):
    g, n, t, im, d = a
    pic = ('<div class="il"><svg class="ic"><use href="%s"/></svg></div>' % im) if im.startswith('#') else ('<img src="assets/img/apps/%s.webp" alt="" loading="lazy">' % im)
    dd = (' data-d="%s"' % ' '.join(DN[c] for c in d)) if d else ''
    return ('      <div class="card lk" data-g="%s"%s>\n        <div class="im">%s<span class="lock"><svg class="ic"><use href="#i-lock-keyhole"/></svg>Sắp mở</span></div>\n'
            '        <div class="bd">%s<h3>%s</h3><p>%s</p>%s</div>\n      </div>\n') % (g, dd, pic, seg(g), E(n), E(t), dps(d))

OPEN = ('      <a class="card" data-g="nc" href="giai-phap/theo-doi-thau/">\n'
        '        <div class="im"><img src="tender/media/b01.webp" alt="Ứng dụng phân tích kết quả trúng thầu" loading="lazy"><span class="opn">Đã mở</span></div>\n'
        '        <div class="bd">' + seg('nc') + '<h3>Theo dõi thầu</h3><p>Gói thầu mới, kết quả trúng thầu và nhà thầu đối thủ ở địa bàn của bạn, gửi về email mỗi sáng.</p>\n'
        '          <div class="ft"><span class="go">Xem giải pháp<svg class="ic"><use href="#i-arrow-right"/></svg></span></div></div>\n      </a>\n')
chips = '<button class="chip on" data-f="*"><svg class="ic"><use href="#i-layout-grid"/></svg>Tất cả</button>' + ''.join(
    '<button class="chip" data-f="%s"><svg class="ic"><use href="#%s"/></svg>%s</button>' % (k, ic, E(n)) for k, n, ic in GR)
sub = '<div class="subchips" id="subchips" hidden><span>Bộ phận</span>' + ''.join('<button class="sch%s" data-d="%s">%s</button>' % (' on' if not k else '', k, v) for k, v in [('', 'Tất cả'), ('Sales', 'Sales'), ('Marketing', 'Marketing'), ('Back office', 'Back office')]) + '</div>'

a = s.index('    <div class="chips" id="chips">')
b = s.index('</div>', s.index('<div class="grid" id="grid">'))
# tìm đúng thẻ đóng của lưới: thẻ </div> đứng một mình sau thẻ card cuối
gend = s.index('\n    </div>', s.index('<div class="grid" id="grid">'))
new = ('    <div class="chips" id="chips">\n      ' + chips + '\n    </div>\n    ' + sub + '\n'
       '    <div class="grid" id="grid">\n' + OPEN + ''.join(card(x) for x in A) + '    </div>')
old = s[a:gend + len('\n    </div>')]
assert old.count('class="card') == 20, old.count('class="card')
s = s[:a] + new + s[gend + len('\n    </div>'):]
s = s.replace('store.css?v=11', 'store.css?v=12').replace('store.js?v=6', 'store.js?v=7')
open(p, 'w').write(s)
print('cards', new.count('class="card'))
