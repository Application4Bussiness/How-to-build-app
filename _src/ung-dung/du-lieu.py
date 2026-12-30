# Sinh dữ liệu mẫu: kết quả trúng thầu và gói thầu KHÁNG SINH. Mọi tên bệnh viện, công ty, hãng, số lượng, đơn giá đều do máy đặt.
# Ra tam/tho.json: các tệp thô đúng tiêu đề cột của tệp kết quả thuốc tải từ cổng đấu thầu, cộng tệp danh sách gói thầu theo mẫu của bài.
#   python3 -I _src/ung-dung/du-lieu.py
import json, random, os, datetime as D
R = random.Random(20261230); O = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tam'); os.makedirs(O, exist_ok=True)
MOC = D.date(2026, 12, 26); CAT = MOC - D.timedelta(25); NGAY = D.timedelta
# ---- (lĩnh vực, nhóm hàng, [(tên thuốc, hàm lượng, đơn vị, phần số lượng)], số lượng một năm của nơi cỡ nhỏ, đơn giá gốc, {hãng: (tỉ lệ đầu kỳ, cuối kỳ)}, khả năng tuyến huyện dùng)
SP = [
 ('Kháng sinh tiêm', 'Ceftriaxon', [('Ceftriaxon', '1 g, bột pha tiêm', 'Lọ', .8), ('Ceftriaxon', '2 g, bột pha tiêm', 'Lọ', .2)], 6000, 14000, {'Hừng Đông': (31, 24), 'Đồi Chè': (20, 25), 'Lá Phong': (18, 17), 'Indravane': (19, 21), 'Đèn Lồng': (12, 13)}, .95),
 ('Kháng sinh tiêm', 'Cefoperazon + Sulbactam', [('Cefoperazon + Sulbactam', '1 g + 1 g, bột pha tiêm', 'Lọ', 1)], 3000, 52000, {'Hừng Đông': (12, 30), 'Byulpharm': (27, 21), 'Indravane': (24, 19), 'Đồi Chè': (19, 16), 'Tavrelia': (18, 14)}, .55),
 ('Kháng sinh tiêm', 'Meropenem', [('Meropenem', '1 g, bột pha tiêm', 'Lọ', .75), ('Meropenem', '500 mg, bột pha tiêm', 'Lọ', .25)], 1600, 62000, {'Hừng Đông': (8, 19), 'Kaitoma': (23, 20), 'Tavrelia': (24, 22), 'Indravane': (27, 24), 'Orvalis': (18, 15)}, .25),
 ('Kháng sinh tiêm', 'Piperacilin + Tazobactam', [('Piperacilin + Tazobactam', '4 g + 0,5 g, bột pha tiêm', 'Lọ', 1)], 1300, 78000, {'Hừng Đông': (0, 13), 'Falkenova': (32, 28), 'Tavrelia': (22, 20), 'Indravane': (25, 22), 'Byulpharm': (21, 17)}, .2),
 ('Kháng sinh tiêm', 'Levofloxacin truyền', [('Levofloxacin', '750 mg/150 ml, dung dịch truyền', 'Túi', 1)], 2400, 46000, {'Hừng Đông': (33, 38), 'Lá Phong': (27, 25), 'Byulpharm': (20, 19), 'Falkenova': (20, 18)}, .6),
 ('Kháng sinh tiêm', 'Vancomycin', [('Vancomycin', '500 mg, bột pha tiêm', 'Lọ', 1)], 1100, 42000, {'Hừng Đông': (0, 7), 'Byulpharm': (31, 28), 'Falkenova': (26, 26), 'Đèn Lồng': (19, 20), 'Indravane': (24, 19)}, .15),
 ('Kháng sinh uống', 'Amoxicilin + Clavulanat', [('Amoxicilin + Acid clavulanic', '875 mg + 125 mg, viên nén bao phim', 'Viên', .7), ('Amoxicilin + Acid clavulanic', '500 mg + 125 mg, viên nén bao phim', 'Viên', .3)], 45000, 6200, {'Hừng Đông': (22, 32), 'Đồi Chè': (26, 21), 'Orvalis': (24, 20), 'Lá Phong': (16, 15), 'Đèn Lồng': (12, 12)}, .95),
 ('Kháng sinh uống', 'Cefuroxim', [('Cefuroxim', '500 mg, viên nén bao phim', 'Viên', .7), ('Cefuroxim', '250 mg, viên nén bao phim', 'Viên', .3)], 38000, 4100, {'Hừng Đông': (29, 20), 'Đồi Chè': (24, 28), 'Lá Phong': (21, 23), 'Orvalis': (14, 13), 'Đèn Lồng': (12, 16)}, .9),
 ('Kháng sinh uống', 'Cefixim', [('Cefixim', '200 mg, viên nang', 'Viên', 1)], 24000, 3600, {'Hừng Đông': (17, 22), 'Đồi Chè': (28, 25), 'Đèn Lồng': (25, 27), 'Indravane': (30, 26)}, .85),
 ('Kháng sinh uống', 'Levofloxacin viên', [('Levofloxacin', '500 mg, viên nén bao phim', 'Viên', 1)], 18000, 2900, {'Hừng Đông': (11, 21), 'Lá Phong': (26, 24), 'Kaitoma': (19, 17), 'Indravane': (24, 20), 'Đồi Chè': (20, 18)}, .7),
 ('Kháng sinh uống', 'Azithromycin', [('Azithromycin', '500 mg, viên nén bao phim', 'Viên', 1)], 12000, 4800, {'Hừng Đông': (25, 27), 'Đèn Lồng': (27, 26), 'Orvalis': (22, 20), 'Indravane': (26, 27)}, .6),
]
XX = {'Hừng Đông': 'Việt Nam', 'Đồi Chè': 'Việt Nam', 'Lá Phong': 'Việt Nam', 'Đèn Lồng': 'Việt Nam', 'Indravane': 'Ấn Độ', 'Byulpharm': 'Hàn Quốc', 'Kaitoma': 'Nhật Bản', 'Tavrelia': 'Ý', 'Orvalis': 'Pháp', 'Falkenova': 'Đức'}
HS_GIA = {'Việt Nam': .82, 'Ấn Độ': .94, 'Hàn Quốc': 1.25, 'Nhật Bản': 1.75, 'Ý': 1.5, 'Pháp': 1.45, 'Đức': 1.55}
VIET = {   # cách viết khác nhau trong tệp thô, để thấy vì sao phải có bảng Hãng
 'Hừng Đông': ['Công ty CP Dược phẩm Hừng Đông', 'DƯỢC HỪNG ĐÔNG', 'Dược phẩm Hừng Đông', 'Hung Dong Pharma'], 'Đồi Chè': ['Công ty CP Dược phẩm Đồi Chè', 'Dược Đồi Chè'], 'Lá Phong': ['Công ty CP Dược Lá Phong', 'Dược Lá Phong'], 'Đèn Lồng': ['Công ty TNHH Dược phẩm Đèn Lồng', 'Dược Đèn Lồng'],
 'Indravane': ['Indravane Laboratories Ltd', 'INDRAVANE'], 'Byulpharm': ['Byulpharm Co., Ltd', 'BYULPHARM'], 'Kaitoma': ['Kaitoma Pharmaceutical Co., Ltd', 'Kaitoma'], 'Tavrelia': ['Tavrelia S.p.A.', 'Tavrelia'], 'Orvalis': ['Orvalis SAS', 'ORVALIS'], 'Falkenova': ['Falkenova GmbH', 'Falkenova']}
# ---- cơ sở y tế: tên hoa cỏ, thiên nhiên; tỉnh theo 34 tỉnh, thành phố
L = {'d': 'Bệnh viện Đa khoa ', 'n': 'Bệnh viện Nhi ', 's': 'Bệnh viện Phụ sản ', 't': 'Trung tâm Y tế khu vực ', 'y': 'Bệnh viện Y học cổ truyền ', 'p': 'Bệnh viện Phổi ', 'm': 'Bệnh viện Truyền nhiễm '}
CS0 = '''Hà Nội:d Hoa Sữa*3,n Cánh Diều*2,s Nắng Mai*2,t Bằng Lăng,d Cây Sấu*2|Hồ Chí Minh:d Phượng Vĩ*3,n Mây Hồng*2,s Hoa Hướng Dương*2,t Còng Gió,d Me Tây*2|Đà Nẵng:d Sóng Biếc*2,s Hoa Muống Biển,t Ngọn Hải Đăng|Hải Phòng:d Hoa Phượng Đỏ*2,t Cánh Buồm|Cần Thơ:d Bông Súng*2,n Chuồn Chuồn|Huế:d Hoa Ngô Đồng*2,y Lá Bồ Đề|Bắc Ninh:d Hoa Đào Rừng*2,t Vải Chín|Hưng Yên:d Nhãn Lồng,t Sen Hồng|Quảng Ninh:d Đá Bạc*2,t Sao Hôm|Ninh Bình:d Non Nước,t Cỏ Lau|Phú Thọ:d Lá Cọ*2,t Đồi Xanh|Thái Nguyên:d Búp Chè*2,p Rừng Xanh|Lào Cai:d Mây Ngàn,t Hoa Mận|Tuyên Quang:d Tam Giác Mạch,t Suối Mơ|Lạng Sơn:d Hoa Hồi|Cao Bằng:d Thác Bạc|Sơn La:d Hoa Ban,t Mận Hậu|Điện Biên:d Cánh Đồng Xa|Lai Châu:d Sương Sớm|Thanh Hóa:d Lộc Vừng*2,n Chim Sẻ,t Sóng Lừng|Nghệ An:d Hoa Sen Trắng*2,s Cỏ May,t Đồng Xanh|Hà Tĩnh:d Bưởi Vàng,t Gió Nồm|Quảng Trị:d Hoa Xương Rồng,t Cồn Cát|Quảng Ngãi:d Đường Mía,t Đảo Xanh|Gia Lai:d Dã Quỳ*2,t Hồ Biếc|Đắk Lắk:d Hoa Cà Phê*2,t Đại Ngàn|Khánh Hòa:d Yến Vàng*2,t Cánh Hải Âu|Lâm Đồng:d Thông Reo,t Phượng Tím,d Thanh Long Đỏ|Đồng Nai:d Bưởi Hồng*2,t Cao Su Xanh|Tây Ninh:d Đồng Lúa,t Tràm Vàng|Đồng Tháp:d Sen Tháp Xanh*2,t Sếu Đầu Đỏ|Vĩnh Long:d Dừa Xanh,t Cù Lao Nắng|An Giang:d Cầu Khỉ*2,t Hòn Ngọc|Cà Mau:d Rừng Đước,t Mũi Thuyền'''
CS0 += '''|Hà Nội:p Gió Heo May,m Lá Vông,t Hoa Giấy|Hồ Chí Minh:p Nắng Sớm,m Cây Bàng,t Hoa Mười Giờ|Đà Nẵng:d Cánh Diều Đỏ|Hải Phòng:n Ốc Biển|Cần Thơ:t Bến Nắng|Huế:t Cầu Tre|Bắc Ninh:n Trống Cơm|Hưng Yên:d Đầm Sen|Quảng Ninh:n San Hô|Ninh Bình:n Hạc Trắng|Phú Thọ:n Chè Xanh|Lào Cai:t Ruộng Bậc Thang|Tuyên Quang:d Cam Sành|Lạng Sơn:t Đồi Thông|Cao Bằng:t Hạt Dẻ|Sơn La:d Đồi Mận|Thanh Hóa:d Cói Xanh|Nghệ An:n Cánh Cò|Hà Tĩnh:d Hoa Sim|Quảng Trị:d Biển Lặng|Quảng Ngãi:n Vỏ Sò|Gia Lai:t Hạt Tiêu|Đắk Lắk:n Bướm Vàng|Khánh Hòa:n Sao Biển|Lâm Đồng:n Hoa Cẩm Tú|Đồng Nai:n Hạt Điều|Tây Ninh:d Bông Lúa|Đồng Tháp:n Bông Điên Điển|Vĩnh Long:n Trái Bần|Cà Mau:t Rừng Đước'''
CS = []
for t in CS0.split('|'):
    tinh, ds = t.split(':')
    for x in ds.split(','):
        x, w = (x.split('*') + ['1'])[:2]; CS.append((L[x[0]] + x[2:], tinh, int(w), len(CS) + 1))
TPTW = {'Hà Nội', 'Hồ Chí Minh', 'Đà Nẵng', 'Hải Phòng', 'Cần Thơ', 'Huế'}
NT = [('Công ty Cổ phần Dược phẩm Cánh Đồng Vàng', 9), ('Công ty Cổ phần Dược Núi Xanh', 7), ('Công ty TNHH Dược phẩm Lá Sen', 8), ('Công ty TNHH Dược phẩm Giọt Sương', 6), ('Công ty Cổ phần Thương mại Dược Hoa Nắng', 6), ('Công ty TNHH Dược Bờ Biển', 5), ('Công ty TNHH Dược phẩm Thảo Nguyên', 4), ('Công ty Cổ phần Dược Bến Xuân', 4), ('Công ty TNHH Thương mại Y tế Đốm Lửa', 3), ('Công ty Cổ phần Dược phẩm Hải Lưu', 3), ('Công ty TNHH Dược phẩm Vườn Ươm', 2)]
NT = [(n, w, 'mau-nt-%03d' % (i + 1)) for i, (n, w) in enumerate(NT)]; NPP = [NT[0], NT[1]]      # hai nhà phân phối của Hừng Đông
KENH = {h: R.sample(NT[2:], 3) for h in XX}; KENH['Hừng Đông'] = [NT[0], NT[0], NT[1]]
def chon(d, f):
    a = [(h, p + (q - p) * f) for h, (p, q) in d.items()]; s = R.random() * sum(x for _, x in a)
    for h, x in a:
        s -= x
        if s <= 0 and x > 0: return h
    return a[1][0]
def tron(n): b = 10 ** max(0, len(str(int(n))) - 2); return int(round(n / b) * b)
def cong(d, t): m = d.month - 1 + t; return D.date(d.year + m // 12, m % 12 + 1, min(d.day, 28))
def lamviec(d):
    while d.weekday() > 4: d += NGAY(1)
    return d
DAU, GOI, MOI, so = D.date(2024, 1, 8), [], [], 0
for cs in CS:
    ten, tinh, w, ma = cs; nho = ten.startswith('Trung tâm'); yhct = 'cổ truyền' in ten; k = {1: 1, 2: 2.3, 3: 4.6}[w] * (.55 if nho else .3 if yhct else 1) * R.uniform(.7, 1.35)
    dung = [s for s in SP if R.random() < (s[6] if nho or yhct else .55 + .45 * s[6])]
    if not dung: dung = [SP[0], SP[6]]
    dot = [[s for s in dung if s[0] == lv] for lv in ('Kháng sinh tiêm', 'Kháng sinh uống')] if w > 1 or R.random() < .85 else [dung]
    for ds in dot:
        if not ds: continue
        ngay = lamviec(DAU + NGAY(R.randint(0, 364))); giu = {}
        while True:
            tm = R.choices([12, 18, 24], [66, 12, 22])[0]; f = min(1, max(0, (ngay - DAU).days / (MOC - DAU).days)); so += 1; dong = []
            for s in ds:
                cu = giu.get(s[1]); h = cu if cu and R.random() < .62 and s[5][cu][1] > 5 else chon(s[5], f); giu[s[1]] = h; phan = [(h, 1.)]
                if R.random() < .3:
                    h2 = chon(s[5], f)
                    if h2 != h: p = R.choice([.6, .7, .75]); phan = [(h, p), (h2, 1 - p)]
                q = s[3] * k * R.uniform(.8, 1.25) * (1 + .06 * f) * tm / 12
                for h, p in phan:
                    n = R.choice(KENH[h]) if R.random() < .86 else R.choices(NT[2:], [x[1] for x in NT[2:]])[0]
                    for t, hl, dv, ph in s[2]:
                        if ph < .5 and R.random() < .45: continue
                        nh = {'1 g, bột pha tiêm': 1, '2 g, bột pha tiêm': 1.8, '500 mg, bột pha tiêm': .6 if s[1] == 'Meropenem' else 1, '500 mg + 125 mg, viên nén bao phim': .75, '250 mg, viên nén bao phim': .6}.get(hl, 1)
                        gia = int(round(s[4] * nh * HS_GIA[XX[h]] * R.uniform(.93, 1.08) / 50) * 50); dong.append(dict(nhom=s[1], ten=t, qc=hl, dv=dv, sl=max(10, tron(q * p * ph)), gia=gia, h=h, hv=R.choice(VIET[h]), xx=XX[h], nt=n[0], mnt=n[2], sdk='MAU-%05d' % (sum(ord(c) * (i + 7) for i, c in enumerate(t + hl + h)) % 90000 + 10000)))
            kh, dang, dong_thau = lamviec(ngay - NGAY(R.randint(76, 98))), lamviec(ngay - NGAY(R.randint(54, 62))), lamviec(ngay - NGAY(R.randint(20, 27)))
            du = list(dict.fromkeys([x['nt'] for x in dong] + [x[0] for x in R.sample(NT[2:], R.choice([0, 1, 2]))])); npp_du = R.choice(NPP)[0]
            if not any(x[0] in du for x in NPP) and R.random() < .42: du.append(npp_du)
            lv = 'kháng sinh tiêm' if all(x[0] == 'Kháng sinh tiêm' for x in ds) else 'kháng sinh uống' if all(x[0] == 'Kháng sinh uống' for x in ds) else 'thuốc kháng sinh'
            g = dict(ngay=ngay, cs=cs, tm=tm, tb='TB%02d-%05d' % (dang.year % 100, so), khm='KH%02d-%05d' % (kh.year % 100, so), ten=R.choice(['Mua %s phục vụ khám, chữa bệnh %s', 'Gói thầu %s năm %s', 'Cung ứng %s cho nhà thuốc và các khoa năm %s']) % (lv, ngay.year), kh=kh, dang=dang, dong_thau=dong_thau, du=du, chuanbi=R.random() < .34, ht=R.choices(['Đấu thầu rộng rãi', 'Chào hàng cạnh tranh'], [9, 2])[0], qd='%d/QĐ-MAU' % R.randint(100, 2900), dong=dong)
            if ngay > MOC - NGAY(330) and R.random() < .02:      # vài gói không công bố đơn giá, để thấy phần chưa tính vào tổng
                for x in dong: x['gia'] = 0
            if ngay <= MOC: GOI.append(g)
            elif kh <= MOC: MOI.append(g)
            if ngay > MOC: break
            tre = R.randint(70, 230) if R.random() < .2 else R.randint(-18, 26); ngay = lamviec(cong(ngay, tm) + NGAY(tre))
def so_vn(n): return f'{n:,}'.replace(',', '.')
def ngay_vn(d): return d.strftime('%d/%m/%Y')
C_TH = ['STT', 'Tên thuốc', 'Tên hoạt chất', 'Nồng độ, hàm lượng', 'Đơn vị tính', 'Số lượng', 'Số đăng ký', 'Cơ sở sản xuất', 'Nước sản xuất', 'Đơn giá trúng thầu', 'Mã định danh NT trúng thầu', 'Tên NT trúng thầu', 'Mã TBMT', 'Mã định danh CĐT', 'Tên CĐT', 'Hình thức LCNT', 'Ngày đăng tải KQLCNT', 'Số quyết định', 'Ngày ban hành quyết định', 'Thời gian thực hiện (tháng)', 'Số nhà thầu tham dự', 'Địa điểm']
C_GO = ['STT', 'Mã KHLCNT', 'Mã TBMT', 'Tên gói thầu', 'Tên CĐT', 'Địa điểm', 'Ngày đăng tải', 'Thời điểm đóng thầu', 'Giá gói thầu', 'Tên hoạt chất', 'Nồng độ, hàm lượng', 'Đơn vị tính', 'Số lượng', 'Đơn giá kế hoạch', 'Nhà thầu tham dự', 'Liên kết hồ sơ']
dd = lambda c: ('Thành phố ' if c[1] in TPTW else 'Tỉnh ') + c[1]
def dong_th(g, x, i): c = g['cs']; return [i, x['ten'], x['ten'], x['qc'], x['dv'], so_vn(x['sl']), x['sdk'], x['hv'], x['xx'], so_vn(x['gia']) if x['gia'] else '', x['mnt'], x['nt'], g['tb'], 'mau-cdt-%03d' % c[3], c[0], g['ht'], ngay_vn(g['ngay']), g['qd'], ngay_vn(g['ngay'] - NGAY(3)), g['tm'], len(g['du']), dd(c)]
def hang_moi(g):   # danh mục mời thầu: gộp các hãng trúng về một dòng cho mỗi thuốc
    m = {}
    for x in g['dong']: o = m.setdefault((x['ten'], x['qc']), dict(x, sl=0, gia=0)); o['sl'] += x['sl']; o['gia'] = max(o['gia'], int(round(x['gia'] * 1.12 / 50) * 50))
    return list(m.values())
def dong_go(g, n):   # thông tin biết được tính đến ngày n
    c, H = g['cs'], hang_moi(g); tong = tron(sum(x['sl'] * x['gia'] for x in H)); mo = g['dang'] <= n; xong = g['dong_thau'] <= n
    du = '; '.join(g['du']) if xong else (NPP[so_hash(g['tb']) % 2][0] if mo and g['chuanbi'] else '')
    return [[0, g['khm'], g['tb'] if mo else '', g['ten'], c[0], dd(c), ngay_vn(g['dang'] if mo else g['kh']), ngay_vn(g['dong_thau']) if mo else '', so_vn(tong), x['ten'], x['qc'], x['dv'], so_vn(x['sl']), so_vn(x['gia']), du, 'https://example.com/ho-so/' + g['tb'] if mo else ''] for x in H]
def so_hash(s): return sum(ord(c) for c in s)
def tep_kq(ten, goi, tu, den): r = []; [r.append(dong_th(g, x, len(r) + 1)) for g in sorted(goi, key=lambda g: g['ngay']) for x in g['dong']]; return dict(ten=ten, sheet='Danh sách thuốc', dau='Thời gian xuất dữ liệu: %s đến %s' % (ngay_vn(tu), ngay_vn(den)), cot=C_TH, dong=r)
def tep_go(ten, goi, n): r = [d for g in sorted(goi, key=lambda g: g['kh']) for d in dong_go(g, n)]; [d.__setitem__(0, i + 1) for i, d in enumerate(r)]; return dict(ten=ten, sheet='Gói thầu', dau='Danh sách gói thầu tính đến ngày ' + ngay_vn(n), cot=C_GO, dong=r)
cu, moi, TAT = [], [], GOI + MOI
for y in (2024, 2025, 2026): cu.append(tep_kq('Thuoc trung thau %d.xlsx' % y, [g for g in GOI if g['ngay'].year == y and g['ngay'] < CAT], D.date(y, 1, 1), min(D.date(y, 12, 31), CAT)))
cu.append(tep_go('Goi thau den %s.xlsx' % (CAT - NGAY(1)).isoformat(), [g for g in TAT if g['kh'] < CAT and g['ngay'] >= CAT - NGAY(150)], CAT - NGAY(1)))
M3 = [(CAT, CAT + NGAY(8)), (CAT + NGAY(8), CAT + NGAY(17)), (CAT + NGAY(17), MOC + NGAY(1))]
for a, b in M3:      # mỗi tệp kết quả chép lại 4 ngày của tệp trước, để thấy bước loại dòng trùng; tệp gói thầu luôn ghi đủ các gói đang diễn ra, để thấy bước cập nhật
    moi.append(tep_kq('Thuoc %s den %s.xlsx' % (a.isoformat(), (b - NGAY(1)).isoformat()), [g for g in GOI if a - NGAY(4) <= g['ngay'] < b], a, b - NGAY(1)))
    moi.append(tep_go('Goi thau den %s.xlsx' % (b - NGAY(1)).isoformat(), [g for g in TAT if g['kh'] < b and g['ngay'] >= a], b - NGAY(1)))
json.dump(dict(moc=MOC.isoformat(), cu=cu, moi=moi, nhom=[[s[0], s[1]] for s in SP], hang=[[h, '; '.join(VIET[h]), XX[h]] for h in XX], cs=[[c[0], c[1]] for c in CS], npp='; '.join(x[0] for x in NPP)), open(O + '/tho.json', 'w'), ensure_ascii=False)
B = lambda g: 'kh' if g['dang'] > MOC else 'moi' if g['dong_thau'] > MOC else 'cho'; dem = {}
for g in MOI: dem[B(g)] = dem.get(B(g), 0) + 1
print('gói có kết quả', len(GOI), 'dòng', sum(len(g['dong']) for g in GOI), 'cơ sở', len(CS), 'đang diễn ra', dem, 'cu', [len(t['dong']) for t in cu], 'moi', [len(t['dong']) for t in moi])
