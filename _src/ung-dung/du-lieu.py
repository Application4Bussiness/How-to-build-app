# Sinh dữ liệu mẫu (mọi tên bệnh viện, công ty, hãng đều do máy đặt). Ra tam/tho.json: các tệp thô đúng tiêu đề cột tải về từ cổng đấu thầu.
#   python3 -I _src/ung-dung/du-lieu.py
import json, random, os, datetime as D
R = random.Random(20261229); O = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tam'); os.makedirs(O, exist_ok=True)
MOC = D.date(2026, 12, 26); DAU = D.date(2024, 1, 5)
# ---- nhóm hàng: (nhóm, lĩnh vực, [(tên hàng, quy cách, đơn vị, số lượng từ, đến)], {hãng: (tỉ lệ đầu kỳ, cuối kỳ)})
VT = [
 ('Găng tay y tế', [('Găng tay khám bệnh không bột', 'Cỡ S, M, L, hộp 50 đôi', 'Đôi', 20000, 260000), ('Găng tay phẫu thuật tiệt trùng', 'Số 6,5 đến 8, gói 1 đôi', 'Đôi', 4000, 60000), ('Găng tay khám nitrile', 'Cỡ S, M, L, hộp 100 chiếc', 'Chiếc', 30000, 200000), ('Găng tay khám có bột', 'Cỡ M, L, hộp 50 đôi', 'Đôi', 15000, 180000)],
  {'Hừng Đông': (13, 29), 'Sunmeda': (30, 22), 'Sao Biển': (22, 18), 'Đồi Thông': (18, 14), 'Huaren Care': (17, 17)}),
 ('Khẩu trang y tế', [('Khẩu trang y tế 3 lớp', 'Hộp 50 chiếc, dây đeo tai', 'Chiếc', 20000, 300000), ('Khẩu trang y tế 4 lớp tiệt trùng', 'Gói 1 chiếc', 'Chiếc', 10000, 120000), ('Khẩu trang phẫu thuật dây buộc', 'Hộp 50 chiếc', 'Chiếc', 5000, 60000)],
  {'Hừng Đông': (24, 26), 'Sao Biển': (28, 24), 'Cầu Vồng': (20, 27), 'Đồi Thông': (28, 23)}),
 ('Bơm kim tiêm', [('Bơm tiêm nhựa dùng một lần 5 ml', 'Kèm kim 23G, hộp 100 cái', 'Cái', 30000, 400000), ('Bơm tiêm nhựa dùng một lần 10 ml', 'Kèm kim 23G, hộp 100 cái', 'Cái', 20000, 260000), ('Bơm tiêm nhựa dùng một lần 20 ml', 'Hộp 50 cái', 'Cái', 5000, 80000), ('Bơm tiêm cho ăn 50 ml', 'Hộp 25 cái', 'Cái', 1000, 14000)],
  {'Hừng Đông': (0, 9), 'Sao Biển': (34, 30), 'Kaitoma': (18, 21), 'Cầu Vồng': (30, 24), 'Huaren Care': (18, 16)}),
 ('Dây truyền dịch', [('Bộ dây truyền dịch có kim', 'Dài 150 cm, 20 giọt/ml', 'Bộ', 8000, 120000), ('Dây truyền dịch có bầu đếm giọt', 'Dài 180 cm', 'Bộ', 4000, 50000), ('Dây nối bơm tiêm điện', 'Dài 140 cm', 'Cái', 2000, 30000)],
  {'Hừng Đông': (27, 14), 'Norvela': (15, 24), 'Pinemed': (24, 28), 'Sao Biển': (34, 34)}),
 ('Kim luồn tĩnh mạch', [('Kim luồn tĩnh mạch có cánh, có cửa', 'Cỡ 18G, 20G, 22G, 24G', 'Cái', 5000, 90000), ('Kim luồn tĩnh mạch an toàn', 'Cỡ 20G, 22G, 24G', 'Cái', 2000, 40000), ('Kim cánh bướm lấy máu', 'Cỡ 23G, 25G', 'Cái', 4000, 50000)],
  {'Norvela': (22, 27), 'Kaitoma': (31, 27), 'Delvanta': (25, 24), 'Huaren Care': (22, 22)}),
 ('Băng, gạc', [('Gạc phẫu thuật tiệt trùng 10 x 10 cm, 8 lớp', 'Gói 10 miếng', 'Gói', 6000, 90000), ('Băng cuộn vải 10 cm x 5 m', 'Bịch 10 cuộn', 'Cuộn', 4000, 60000), ('Băng dính lụa 5 cm x 5 m', 'Hộp 6 cuộn', 'Cuộn', 2000, 30000), ('Gạc hút y tế khổ 80 cm', 'Kiện 1.000 m', 'Mét', 4000, 70000)],
  {'Hừng Đông': (12, 17), 'Cầu Vồng': (36, 33), 'Đồi Thông': (30, 27), 'Pinemed': (22, 23)}),
 ('Dung dịch sát khuẩn', [('Dung dịch rửa tay sát khuẩn nhanh', 'Chai 500 ml có vòi', 'Chai', 300, 9000), ('Dung dịch sát khuẩn povidon iod 10%', 'Chai 500 ml', 'Chai', 200, 7000), ('Dung dịch khử khuẩn dụng cụ mức độ cao', 'Can 5 lít', 'Can', 40, 900), ('Cồn 70 độ', 'Chai 500 ml', 'Chai', 500, 12000)],
  {'Cầu Vồng': (31, 26), 'Delvanta': (26, 30), 'Đồi Thông': (43, 44)}),
 ('Ống thông, dẫn lưu', [('Ống thông tiểu 2 nhánh', 'Cỡ 12 đến 24 Fr', 'Cái', 500, 14000), ('Ống thông dạ dày', 'Cỡ 12 đến 18 Fr', 'Cái', 500, 9000), ('Dây thở oxy hai nhánh', 'Người lớn, trẻ em', 'Cái', 2000, 30000), ('Ống nội khí quản có bóng', 'Số 6,0 đến 8,0', 'Cái', 200, 6000)],
  {'Hừng Đông': (0, 12), 'Pinemed': (33, 27), 'Sunmeda': (36, 32), 'Huaren Care': (31, 29)}),
 ('Vật tư xét nghiệm', [('Ống nghiệm EDTA K2 nắp cao su', '2 ml, hộp 100 ống', 'Ống', 10000, 160000), ('Ống nghiệm Heparin', '2 ml, hộp 100 ống', 'Ống', 8000, 120000), ('Lọ đựng nước tiểu có nắp', '50 ml', 'Lọ', 5000, 60000), ('Đầu côn vàng 200 µl', 'Túi 1.000 cái', 'Cái', 10000, 150000)],
  {'Sao Biển': (26, 22), 'Cầu Vồng': (38, 42), 'Kaitoma': (36, 36)}),
 ('Test nhanh', [('Test nhanh HBsAg', 'Hộp 50 test', 'Test', 1000, 26000), ('Test nhanh kháng nguyên sốt xuất huyết', 'Hộp 25 test', 'Test', 500, 12000), ('Test thử đường huyết', 'Hộp 50 que', 'Que', 3000, 60000)],
  {'Pinemed': (40, 37), 'Delvanta': (29, 33), 'Huaren Care': (31, 30)}),
]
TH = [
 ('Kháng sinh', [('Amoxicilin + Acid clavulanic', '875 mg + 125 mg, viên nén bao phim', 'Viên', 10000, 180000), ('Ceftriaxon', '1 g, bột pha tiêm', 'Lọ', 2000, 40000), ('Levofloxacin', '500 mg, viên nén', 'Viên', 5000, 80000), ('Cefuroxim', '500 mg, viên nén', 'Viên', 8000, 120000), ('Meropenem', '1 g, bột pha tiêm', 'Lọ', 500, 12000)],
  {'Hừng Đông': (10, 18), 'Đồi Chè': (25, 22), 'Curavia': (24, 19), 'Meditera': (20, 21), 'Lá Phong': (21, 20)}),
 ('Giảm đau, hạ sốt', [('Paracetamol', '500 mg, viên nén', 'Viên', 30000, 400000), ('Paracetamol', '1 g/100 ml, dung dịch truyền', 'Chai', 2000, 40000), ('Ibuprofen', '400 mg, viên nén', 'Viên', 8000, 90000), ('Diclofenac', '75 mg/3 ml, dung dịch tiêm', 'Ống', 2000, 30000)],
  {'Hừng Đông': (25, 30), 'Đồi Chè': (30, 27), 'Lá Phong': (25, 24), 'Orvalis': (20, 19)}),
 ('Tim mạch, huyết áp', [('Amlodipin', '5 mg, viên nén', 'Viên', 30000, 500000), ('Losartan', '50 mg, viên nén', 'Viên', 20000, 300000), ('Bisoprolol', '2,5 mg, viên nén', 'Viên', 10000, 200000), ('Atorvastatin', '20 mg, viên nén', 'Viên', 15000, 260000)],
  {'Hừng Đông': (0, 11), 'Zentora': (30, 27), 'Orvalis': (25, 23), 'Đồi Chè': (24, 21), 'Curavia': (21, 18)}),
 ('Đái tháo đường', [('Metformin', '850 mg, viên nén bao phim', 'Viên', 30000, 450000), ('Gliclazid', '30 mg, viên phóng thích kéo dài', 'Viên', 15000, 260000), ('Insulin trộn 30/70', '100 IU/ml, lọ 10 ml', 'Lọ', 500, 12000)],
  {'Zentora': (38, 40), 'Lá Phong': (30, 28), 'Meditera': (32, 32)}),
 ('Dạ dày, tiêu hóa', [('Omeprazol', '20 mg, viên nang', 'Viên', 15000, 260000), ('Esomeprazol', '40 mg, bột pha tiêm', 'Lọ', 1000, 24000), ('Bacillus subtilis', '2 tỷ bào tử, ống uống', 'Ống', 5000, 60000)],
  {'Hừng Đông': (21, 13), 'Curavia': (33, 37), 'Đồi Chè': (26, 28), 'Pharmavela': (20, 22)}),
 ('Dịch truyền', [('Natri clorid', '0,9%, chai 500 ml', 'Chai', 5000, 120000), ('Ringer lactat', 'Chai 500 ml', 'Chai', 4000, 90000), ('Glucose', '5%, chai 500 ml', 'Chai', 3000, 60000)],
  {'Lá Phong': (52, 47), 'Meditera': (18, 20), 'Đồi Chè': (30, 33)}),
 ('Hô hấp', [('Salbutamol', '2,5 mg/2,5 ml, dung dịch khí dung', 'Ống', 2000, 50000), ('Ambroxol', '30 mg, viên nén', 'Viên', 10000, 120000), ('Budesonid', '0,5 mg/2 ml, hỗn dịch khí dung', 'Ống', 1000, 30000)],
  {'Orvalis': (34, 36), 'Pharmavela': (36, 33), 'Curavia': (30, 31)}),
 ('Vitamin, khoáng chất', [('Vitamin C', '500 mg, viên nén', 'Viên', 10000, 160000), ('Calci carbonat + Vitamin D3', '600 mg + 400 IU, viên nén', 'Viên', 8000, 110000), ('Sắt sulfat + Acid folic', '50 mg + 0,35 mg, viên nang', 'Viên', 6000, 90000)],
  {'Hừng Đông': (17, 23), 'Lá Phong': (44, 40), 'Pharmavela': (39, 37)}),
]
XX = {'Hừng Đông': 'Việt Nam', 'Sao Biển': 'Việt Nam', 'Đồi Thông': 'Việt Nam', 'Cầu Vồng': 'Việt Nam', 'Sunmeda': 'Malaysia', 'Huaren Care': 'Trung Quốc', 'Norvela': 'Thụy Điển', 'Kaitoma': 'Nhật Bản', 'Delvanta': 'Đức', 'Pinemed': 'Hàn Quốc',
      'Đồi Chè': 'Việt Nam', 'Lá Phong': 'Việt Nam', 'Curavia': 'Ấn Độ', 'Meditera': 'Ý', 'Orvalis': 'Pháp', 'Zentora': 'Đức', 'Pharmavela': 'Hungary'}
VIET = {   # cách viết khác nhau trong tệp thô, để thấy vì sao phải có bảng Hãng
 'Hừng Đông': ['Hừng Đông Medical', 'HỪNG ĐÔNG MEDICAL', 'Công ty CP Hừng Đông', 'Hung Dong Medical'], 'Sao Biển': ['Sao Biển Med', 'Công ty TNHH Sao Biển Med'], 'Đồi Thông': ['Đồi Thông JSC', 'ĐỒI THÔNG'], 'Cầu Vồng': ['Cầu Vồng Care', 'Cầu Vồng'],
 'Sunmeda': ['Sunmeda Sdn. Bhd.', 'SUNMEDA'], 'Huaren Care': ['Huaren Care Co., Ltd', 'Huaren Care'], 'Norvela': ['Norvela AB', 'NORVELA'], 'Kaitoma': ['Kaitoma Corporation', 'Kaitoma'], 'Delvanta': ['Delvanta GmbH', 'Delvanta'], 'Pinemed': ['Pinemed Co., Ltd', 'PINEMED'],
 'Đồi Chè': ['Công ty CP Dược phẩm Đồi Chè', 'Dược Đồi Chè'], 'Lá Phong': ['Công ty CP Dược Lá Phong', 'Dược Lá Phong'], 'Curavia': ['Curavia Pharmaceuticals Ltd', 'CURAVIA'], 'Meditera': ['Meditera S.p.A.', 'Meditera'], 'Orvalis': ['Orvalis SAS', 'ORVALIS'], 'Zentora': ['Zentora Pharma GmbH', 'Zentora'], 'Pharmavela': ['Pharmavela Zrt.', 'Pharmavela']}
# ---- cơ sở y tế: tên hoa cỏ, thiên nhiên; tỉnh theo 34 tỉnh, thành phố
L = {'d': 'Bệnh viện Đa khoa ', 'n': 'Bệnh viện Nhi ', 's': 'Bệnh viện Phụ sản ', 't': 'Trung tâm Y tế khu vực ', 'y': 'Bệnh viện Y học cổ truyền ', 'p': 'Bệnh viện Phổi ', 'm': 'Bệnh viện Truyền nhiễm '}
CS0 = '''Hà Nội:d Hoa Sữa*3,n Cánh Diều*2,s Nắng Mai*2,t Bằng Lăng,d Hồ Gươm Xanh*2|Hồ Chí Minh:d Phượng Vĩ*3,n Mây Hồng*2,s Hoa Hướng Dương*2,t Còng Gió,d Me Tây*2|Đà Nẵng:d Sóng Biếc*2,s Hoa Muống Biển,t Ngọn Hải Đăng|Hải Phòng:d Hoa Phượng Đỏ*2,t Cánh Buồm|Cần Thơ:d Bông Súng*2,n Chuồn Chuồn|Huế:d Hoa Ngô Đồng*2,y Lá Bồ Đề|Bắc Ninh:d Hoa Đào Rừng*2,t Vải Chín|Hưng Yên:d Nhãn Lồng,t Sen Hồng|Quảng Ninh:d Đá Bạc*2,t Sao Hôm|Ninh Bình:d Non Nước,t Cỏ Lau|Phú Thọ:d Lá Cọ*2,t Đồi Xanh|Thái Nguyên:d Búp Chè*2,p Rừng Xanh|Lào Cai:d Mây Ngàn,t Hoa Mận|Tuyên Quang:d Tam Giác Mạch,t Suối Mơ|Lạng Sơn:d Hoa Hồi|Cao Bằng:d Thác Bạc|Sơn La:d Hoa Ban,t Mận Hậu|Điện Biên:d Cánh Đồng Xa|Lai Châu:d Sương Sớm|Thanh Hóa:d Lộc Vừng*2,n Chim Sẻ,t Sóng Lừng|Nghệ An:d Hoa Sen Trắng*2,s Cỏ May,t Đồng Xanh|Hà Tĩnh:d Bưởi Vàng,t Gió Nồm|Quảng Trị:d Hoa Xương Rồng,t Cồn Cát|Quảng Ngãi:d Đường Mía,t Đảo Xanh|Gia Lai:d Dã Quỳ*2,t Hồ Biếc|Đắk Lắk:d Hoa Cà Phê*2,t Đại Ngàn|Khánh Hòa:d Yến Vàng*2,t Cánh Hải Âu|Lâm Đồng:d Thông Reo,t Phượng Tím,d Thanh Long Đỏ|Đồng Nai:d Bưởi Hồng*2,t Cao Su Xanh|Tây Ninh:d Đồng Lúa,t Tràm Vàng|Đồng Tháp:d Sen Tháp Xanh*2,t Sếu Đầu Đỏ|Vĩnh Long:d Dừa Xanh,t Cù Lao Nắng|An Giang:d Thốt Nốt*2,t Hòn Ngọc|Cà Mau:d Rừng Đước,t Mũi Thuyền'''
CS = []
for t in CS0.split('|'):
    tinh, ds = t.split(':')
    for x in ds.split(','):
        x, w = (x.split('*') + ['1'])[:2]; CS.append((L[x[0]] + x[2:], tinh, int(w), len(CS) + 1))
TPTW = {'Hà Nội', 'Hồ Chí Minh', 'Đà Nẵng', 'Hải Phòng', 'Cần Thơ', 'Huế'}
NT = [('Công ty TNHH Thiết bị Y tế Sông Xanh', 'v', 9), ('Công ty Cổ phần Vật tư Y tế Cánh Buồm', 'v', 8), ('Công ty TNHH Thương mại Đồng Hoa', 'v', 7), ('Công ty TNHH Y tế Mây Trắng', 'v', 6), ('Công ty Cổ phần Trang thiết bị Sao Hôm', 'v', 5), ('Công ty TNHH Thiết bị Vườn Ươm', 'v', 4), ('Công ty TNHH Vật tư Y tế Suối Nguồn', 'v', 4), ('Công ty Cổ phần Y tế Hải Lưu', 'v', 3), ('Công ty TNHH Khoa học Đốm Lửa', 'v', 3), ('Công ty TNHH Thương mại Bến Đò', 'v', 2), ('Công ty TNHH Thiết bị Cây Bàng', 'v', 2),
      ('Công ty Cổ phần Dược phẩm Cánh Đồng Vàng', 't', 9), ('Công ty TNHH Dược phẩm Lá Sen', 't', 8), ('Công ty Cổ phần Dược Núi Xanh', 't', 6), ('Công ty TNHH Dược phẩm Giọt Sương', 't', 5), ('Công ty Cổ phần Thương mại Dược Hoa Nắng', 't', 5), ('Công ty TNHH Dược Bờ Biển', 't', 3), ('Công ty TNHH Dược phẩm Thảo Nguyên', 't', 3), ('Công ty Cổ phần Dược Bến Xuân', 't', 2)]
NT = [(n, k, w, 'mau-nt-%03d' % (i + 1)) for i, (n, k, w) in enumerate(NT)]
UA = {}   # hãng nào hay đi qua nhà thầu nào
for h in XX:
    for k in 'vt': UA[h, k] = [R.choice([n for n in NT if n[1] == k]) for _ in range(3)]
UA['Hừng Đông', 'v'] = [NT[0], NT[1], NT[5]]; UA['Hừng Đông', 't'] = [NT[11], NT[13]]
def chon(d, f):
    a = [(h, p + (q - p) * f) for h, (p, q) in d.items()]; s = R.random() * sum(x for _, x in a)
    for h, x in a:
        s -= x
        if s <= 0: return h
    return a[0][0]
GIU = {}; GOI = []; so = 0
ngay = DAU
while ngay <= MOC:
    if ngay.weekday() < 5:
        nhip = 1 + .55 * (ngay.year - 2024) * .5 + (.35 if ngay.month in (3, 4, 10, 11, 12) else 0)
        for _ in range(int(nhip * .55) + (R.random() < (nhip * .55) % 1)):
            f = (ngay - DAU).days / (MOC - DAU).days; cs = R.choices(CS, [c[2] for c in CS])[0]; thuoc = R.random() < .44; so += 1
            nhs = R.sample(TH if thuoc else VT, R.choices([1, 2, 3], [5, 4, 2])[0]); dong = []
            tm = R.choice([12, 12, 12, 18, 24]) if thuoc else 12
            for ten_nh, sp, hg in nhs:
                giu = GIU.get((cs[3], ten_nh))
                h = giu if giu and R.random() < .66 and hg[giu][1] > 6 else chon(hg, f); GIU[cs[3], ten_nh] = h
                n = R.choice(UA[h, 't' if thuoc else 'v']) if R.random() < .72 else R.choices([x for x in NT if x[1] == ('t' if thuoc else 'v')], [x[2] for x in NT if x[1] == ('t' if thuoc else 'v')])[0]
                for s in R.sample(sp, min(len(sp), R.choice([1, 2, 2, 3, 3, 4]))):
                    h2 = h if R.random() < .8 else chon(hg, f)
                    sl = R.randint(s[3], s[4]) * (.6 + .3 * cs[2]); b = 10 ** (len(str(int(sl))) - 2); sl = int(sl // b * b)
                    dong.append(dict(ten=s[0], qc=s[1], dv=s[2], sl=sl, h=h2, hv=R.choice(VIET[h2]), xx=XX[h2], nt=n[0], mnt=n[3], sdk=('VN-%05d-%02d' % (abs(hash((s[0], h2))) % 90000 + 10000, 20) if thuoc else '')))
            GOI.append(dict(ngay=ngay, cs=cs, thuoc=thuoc, tm=tm, tb='TB%02d-%05d' % (ngay.year % 100, so), tg=R.choices([1, 2, 3, 4, 5, 6, 8], [2, 4, 5, 4, 3, 2, 1])[0], ht=R.choices(['Đấu thầu rộng rãi', 'Chào hàng cạnh tranh', 'Mua sắm trực tiếp'], [8, 2, 1])[0], qd='%d/QĐ-MAU' % R.randint(100, 2900), dong=dong))
    ngay += D.timedelta(1)
def so_vn(n): return f'{n:,}'.replace(',', '.')
def ngay_vn(d): return d.strftime('%d/%m/%Y')
def hash_sdk(ten, h): return sum(ord(c) * (i + 7) for i, c in enumerate(ten + h)) % 90000 + 10000
C_VT = ['STT', 'Tên thiết bị, vật tư y tế', 'Đơn vị tính', 'Khối lượng', 'Xuất xứ (quốc gia, vùng lãnh thổ)', 'Mã HS', 'Kỹ mã hiệu', 'Nhãn hiệu', 'Hãng sản xuất', 'Chủng loại (model)', 'Số lưu hành hoặc số giấy phép nhập khẩu', 'Năm sản xuất', 'Cấu hình, tính năng kỹ thuật cơ bản', 'Đơn giá trúng thầu', 'Mã định danh NT trúng thầu', 'Tên NT trúng thầu', 'Mã TBMT', 'Mã định danh CĐT', 'Tên CĐT', 'Hình thức LCNT', 'Ngày đăng tải KQLCNT', 'Số quyết định', 'Ngày ban hành quyết định', 'Số nhà thầu tham dự', 'Địa điểm']
C_TH = ['STT', 'Tên thuốc', 'Tên hoạt chất', 'Nồng độ, hàm lượng', 'Đơn vị tính', 'Số lượng', 'Số đăng ký', 'Cơ sở sản xuất', 'Nước sản xuất', 'Đơn giá trúng thầu', 'Mã định danh NT trúng thầu', 'Tên NT trúng thầu', 'Mã TBMT', 'Mã định danh CĐT', 'Tên CĐT', 'Hình thức LCNT', 'Ngày đăng tải KQLCNT', 'Số quyết định', 'Ngày ban hành quyết định', 'Thời gian thực hiện (tháng)', 'Số nhà thầu tham dự', 'Địa điểm']
def dong_vt(g, x, i):
    c = g['cs']; dd = ('Thành phố ' if c[1] in TPTW else 'Tỉnh ') + c[1]
    return [i, x['ten'], x['dv'], so_vn(x['sl']), x['xx'], '', '', '', x['hv'], '', 'MAU-%05d/BYT' % hash_sdk(x['ten'], x['h']), g['ngay'].year, x['qc'], '', x['mnt'], x['nt'], g['tb'], 'mau-cdt-%03d' % c[3], c[0], g['ht'], ngay_vn(g['ngay']), g['qd'], ngay_vn(g['ngay'] - D.timedelta(3)), g['tg'], dd]
def dong_th(g, x, i):
    c = g['cs']; dd = ('Thành phố ' if c[1] in TPTW else 'Tỉnh ') + c[1]
    return [i, x['ten'], x['ten'], x['qc'], x['dv'], so_vn(x['sl']), 'MAU-%05d' % hash_sdk(x['ten'], x['h']), x['hv'], x['xx'], '', x['mnt'], x['nt'], g['tb'], 'mau-cdt-%03d' % c[3], c[0], g['ht'], ngay_vn(g['ngay']), g['qd'], ngay_vn(g['ngay'] - D.timedelta(3)), g['tm'], g['tg'], dd]
def tep(ten, goi, thuoc, sheet, tu, den):
    r = []; [r.append((dong_th if thuoc else dong_vt)(g, x, len(r) + 1)) for g in goi if g['thuoc'] == thuoc for x in g['dong'] if ten_nhom is None or True]
    return dict(ten=ten, sheet=sheet, dau='Thời gian xuất dữ liệu: %s đến %s' % (ngay_vn(tu), ngay_vn(den)), cot=C_TH if thuoc else C_VT, dong=r)
ten_nhom = None
CAT = MOC - D.timedelta(25)      # tệp trước mốc này: đã nằm sẵn trong bảng mẫu; sau mốc: tệp để thử nạp
cu, moi = [], []
for y in (2024, 2025, 2026):
    for thuoc in (False, True):
        g = [x for x in GOI if x['ngay'].year == y and x['ngay'] < CAT]
        cu.append(tep('%s %d.xlsx' % ('Thuoc trung thau' if thuoc else 'Vat tu y te trung thau', y), g, thuoc, 'Danh sách thuốc' if thuoc else 'Danh sách hàng hóa', D.date(y, 1, 1), min(D.date(y, 12, 31), CAT)))
for k, (a, b) in enumerate([(CAT, CAT + D.timedelta(8)), (CAT + D.timedelta(8), CAT + D.timedelta(17)), (CAT + D.timedelta(17), MOC + D.timedelta(1))]):
    # mỗi tệp mới chép lại 4 ngày của tệp trước, để thấy bước loại dòng trùng
    for thuoc in (False, True):
        g = [x for x in GOI if a - D.timedelta(4) <= x['ngay'] < b]
        moi.append(tep('%s %s den %s.xlsx' % ('Thuoc' if thuoc else 'Vat tu y te', a.isoformat(), (b - D.timedelta(1)).isoformat()), g, thuoc, 'Danh sách thuốc' if thuoc else 'Danh sách hàng hóa', a, b - D.timedelta(1)))
json.dump(dict(moc=MOC.isoformat(), cu=cu, moi=moi, nhom=[['Vật tư y tế', n] for n, *_ in VT] + [['Thuốc', n] for n, *_ in TH], hang=[[h, '; '.join(VIET[h]), XX[h]] for h in XX], cs=[[c[0], c[1]] for c in CS]), open(O + '/tho.json', 'w'), ensure_ascii=False)
print('gói', len(GOI), 'dòng', sum(len(g['dong']) for g in GOI), 'cơ sở', len(CS), 'cu', [len(t['dong']) for t in cu], 'moi', [len(t['dong']) for t in moi])
