# Sinh dữ liệu mẫu: kết quả trúng thầu và gói thầu THUỐC. Mọi tên bệnh viện, công ty, hãng, tên thuốc, số lượng, đơn giá đều do máy đặt.
# Hoạt chất, nhóm điều trị, dạng bào chế thì đúng cách gọi của ngành. Cách chia gói theo quy định đấu thầu thuốc tại cơ sở y tế công lập:
#   gói thuốc generic có Nhóm 1 đến Nhóm 5, hồ sơ mời thầu chỉ ghi hoạt chất; gói biệt dược gốc không chia nhóm, hồ sơ ghi tên thuốc kèm chữ "hoặc tương đương điều trị".
# Ra tam/tho.json: các tệp thô đúng tiêu đề cột của tệp kết quả thuốc tải từ cổng đấu thầu, cộng tệp danh sách gói thầu theo mẫu của bài.
#   python3 -I _src/ung-dung/du-lieu.py
import json, random, os, datetime as D
R = random.Random(44); O = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tam'); os.makedirs(O, exist_ok=True)
MOC = D.date(2026, 12, 26); CAT = MOC - D.timedelta(25); NGAY = D.timedelta
# ---- mỗi thuốc: (phân nhóm, thế hệ, hoạt chất, dạng bào chế, [(hàm lượng, đơn vị, phần số lượng, hệ số giá)], số lượng một năm của nơi cỡ nhỏ, khả năng tuyến huyện dùng, gốc tên biệt dược, dạng muối, giá và hãng theo nhóm thầu)
# Nhóm thầu: G = biệt dược gốc, 1 đến 5 = Nhóm 1 đến Nhóm 5 của thuốc generic; giá kế hoạch giảm dần từ G, 1, rồi 2 và 3, rồi 4, 5 như quy định. "2 27000 HD 46-30 …" = Nhóm 2, giá gốc 27.000 đ, Hừng Đông trúng 46 phần đầu kỳ, 30 phần cuối kỳ
HG = {'HD': 'Hừng Đông', 'DC': 'Đồi Chè', 'LP': 'Lá Phong', 'DL': 'Đèn Lồng', 'IN': 'Indravane', 'BY': 'Byulpharm', 'KA': 'Kaitoma', 'TA': 'Tavrelia', 'OR': 'Orvalis', 'FA': 'Falkenova'}
SP0 = {'Kháng sinh': [
 ('Penicilin', '', 'Ampicilin + Sulbactam', 'Bột pha tiêm', [('1 g + 0,5 g', 'Lọ', 1, 1)], 2600, .4, 'ampisul', 'natri + natri', '1 64000 TA 60-55 FA 40-45|2 39000 HD 20-34 BY 45-38 IN 35-28|4 21000 DC 55-52 LP 45-48'),
 ('Penicilin', '', 'Amoxicilin + Acid clavulanic', 'Viên nén bao phim', [('875 mg + 125 mg', 'Viên', .7, 1), ('500 mg + 125 mg', 'Viên', .3, .75)], 42000, .9, 'clav', 'trihydrat + kali', 'G 16500 OR 1-1|1 10800 TA 55-50 FA 45-50|2 5900 HD 32-54 DC 40-27 IN 28-19|3 4300 HD 25-34 LP 45-40 DL 30-26|4 2700 DC 45-42 DL 30-32 LP 25-26'),
 ('Penicilin', '', 'Amoxicilin + Acid clavulanic', 'Bột pha tiêm', [('1 g + 0,2 g', 'Lọ', 1, 1)], 1900, .3, 'clavinj', 'natri + kali', '1 43000 OR 60-58 TA 40-42|2 34000 BY 52-46 IN 48-54|4 25000 DC 60-55 LP 40-45'),
 ('Penicilin', '', 'Piperacilin + Tazobactam', 'Bột pha tiêm', [('4 g + 0,5 g', 'Lọ', 1, 1)], 1200, .15, 'pitaz', 'natri + natri', 'G 198000 FA 1-1|1 99000 FA 45-40 TA 55-60|2 72000 HD 0-24 BY 52-40 IN 48-36|5 52000 IN 100-100'),
 ('Cephalosporin', 'Thế hệ 1', 'Cefazolin', 'Bột pha tiêm', [('1 g', 'Lọ', 1, 1)], 3800, .45, 'zolin', 'natri', '1 29500 TA 55-52 OR 45-48|2 19000 HD 48-44 DC 30-32 BY 22-24|4 8200 HD 25-22 DL 40-42 LP 35-36'),
 ('Cephalosporin', 'Thế hệ 2', 'Cefuroxim', 'Viên nén bao phim', [('500 mg', 'Viên', .7, 1), ('250 mg', 'Viên', .3, .6)], 36000, .85, 'furox', 'axetil', 'G 21800 OR 1-1|1 9100 TA 50-48 FA 50-52|2 5300 HD 52-32 DC 28-38 IN 20-30|3 3900 HD 40-28 LP 34-42 DL 26-30|4 2500 DC 42-46 LP 30-28 DL 28-26'),
 ('Cephalosporin', 'Thế hệ 2', 'Cefuroxim', 'Bột pha tiêm', [('750 mg', 'Lọ', .6, 1), ('1,5 g', 'Lọ', .4, 1.7)], 2700, .35, 'furoxinj', 'natri', '1 39000 OR 58-55 TA 42-45|2 24500 HD 34-38 DC 36-34 BY 30-28|4 11500 LP 52-50 DL 48-50'),
 ('Cephalosporin', 'Thế hệ 3', 'Cefixim', 'Viên nang cứng', [('200 mg', 'Viên', 1, 1)], 24000, .75, 'fixim', 'trihydrat', '2 6400 HD 26-44 IN 43-31 DC 31-25|3 3700 DL 42-38 LP 34-34 HD 24-28|4 1500 DC 52-50 DL 48-50'),
 ('Cephalosporin', 'Thế hệ 3', 'Ceftriaxon', 'Bột pha tiêm', [('1 g', 'Lọ', .8, 1), ('2 g', 'Lọ', .2, 1.8)], 6000, .9, 'triax', 'natri', 'G 141000 FA 1-1|1 58500 TA 40-42 KA 32-28 OR 28-30|2 27500 HD 50-33 DC 20-27 IN 16-24 BY 14-16|4 9800 HD 34-26 DC 28-34 LP 22-24 DL 16-16|5 6900 IN 100-100'),
 ('Cephalosporin', 'Thế hệ 3', 'Ceftazidim', 'Bột pha tiêm', [('1 g', 'Lọ', .7, 1), ('2 g', 'Lọ', .3, 1.8)], 3000, .35, 'tazid', 'pentahydrat', '1 54500 TA 52-50 OR 48-50|2 29000 HD 18-26 BY 44-38 DC 38-36|4 12400 DC 40-38 LP 34-36 DL 26-26'),
 ('Cephalosporin', 'Thế hệ 3', 'Cefoperazon + Sulbactam', 'Bột pha tiêm', [('1 g + 1 g', 'Lọ', 1, 1)], 2500, .3, 'perasul', 'natri + natri', '1 118000 TA 100-100|2 63000 HD 18-50 BY 45-27 IN 37-23|4 39000 HD 10-22 DC 50-42 LP 40-36'),
 ('Cephalosporin', 'Thế hệ 4', 'Cefepim', 'Bột pha tiêm', [('1 g', 'Lọ', .65, 1), ('2 g', 'Lọ', .35, 1.8)], 1400, .15, 'fepim', 'hydroclorid', '1 85000 OR 54-50 KA 46-50|2 44500 BY 52-50 IN 48-50|4 29500 DC 58-55 DL 42-45'),
 ('Carbapenem', '', 'Meropenem', 'Bột pha tiêm', [('1 g', 'Lọ', .75, 1), ('500 mg', 'Lọ', .25, .6)], 2700, .15, 'merop', 'trihydrat', 'G 520000 KA 1-1|1 146000 TA 52-54 OR 48-46|2 67000 HD 10-42 IN 53-33 BY 37-25|4 45500 DC 100-88 HD 0-12'),
 ('Carbapenem', '', 'Imipenem + Cilastatin', 'Bột pha tiêm', [('500 mg + 500 mg', 'Lọ', 1, 1)], 1500, .1, 'imicil', 'monohydrat + natri', 'G 338000 TA 1-1|1 128000 KA 54-52 FA 46-48|2 63500 IN 55-56 BY 45-44|4 48000 DC 100-100'),
 ('Quinolon', '', 'Levofloxacin', 'Dung dịch tiêm truyền', [('750 mg/150 ml', 'Túi', .65, 1), ('500 mg/100 ml', 'Túi', .35, .72)], 2200, .4, 'levinf', 'hemihydrat', 'G 252000 KA 1-1|1 118000 FA 60-58 OR 40-42|2 64500 HD 44-54 BY 32-26 IN 24-20|4 31500 HD 36-44 LP 64-56'),
 ('Quinolon', '', 'Levofloxacin', 'Viên nén bao phim', [('500 mg', 'Viên', 1, 1)], 18000, .6, 'levo', 'hemihydrat', 'G 36200 KA 1-1|1 12600 FA 52-50 TA 48-50|2 3500 HD 24-42 IN 42-32 DC 34-26|3 2200 LP 56-52 DL 44-48|4 1150 DC 54-50 LP 46-50'),
 ('Quinolon', '', 'Ciprofloxacin', 'Dung dịch tiêm truyền', [('200 mg/100 ml', 'Chai', .6, 1), ('400 mg/200 ml', 'Chai', .4, 1.7)], 2400, .35, 'cipro', 'lactat', '1 48500 FA 62-60 OR 38-40|2 28500 HD 30-26 IN 42-44 BY 28-30|4 14200 LP 58-60 DL 42-40'),
 ('Aminoglycosid', '', 'Amikacin', 'Dung dịch tiêm', [('500 mg/2 ml', 'Ống', 1, 1)], 3300, .4, 'mika', 'sulfat', '1 32500 OR 100-100|2 14800 HD 34-40 IN 66-60|4 6300 LP 52-48 DL 48-52'),
 ('Aminoglycosid', '', 'Gentamicin', 'Dung dịch tiêm', [('80 mg/2 ml', 'Ống', 1, 1)], 9000, .65, 'genta', 'sulfat', '4 1250 HD 22-24 LP 28-26 DL 26-27 DC 24-23'),
 ('Glycopeptid', '', 'Vancomycin', 'Bột pha tiêm', [('1 g', 'Lọ', .55, 1.8), ('500 mg', 'Lọ', .45, 1)], 1700, .1, 'vanco', 'hydroclorid', '1 58000 FA 58-56 TA 42-44|2 36500 HD 0-16 BY 58-48 IN 42-36|4 19500 DL 62-60 DC 38-40'),
 ('Macrolid', '', 'Azithromycin', 'Viên nén bao phim', [('500 mg', 'Viên', 1, 1)], 11000, .5, 'azith', 'dihydrat', 'G 71500 OR 1-1|1 18600 TA 54-52 KA 46-48|2 8100 HD 36-40 IN 64-60|3 5300 HD 30-34 DL 70-66|4 2800 DC 56-54 DL 44-46'),
 ('Macrolid', '', 'Clarithromycin', 'Viên nén bao phim', [('500 mg', 'Viên', 1, 1)], 8600, .4, 'clari', '', '1 15200 OR 52-54 FA 48-46|2 5500 IN 58-56 DC 42-44|3 3700 LP 60-58 HD 40-42|4 2350 DL 52-50 LP 48-50')],
'Tim mạch': [
 ('Tăng huyết áp', '', 'Amlodipin', 'Viên nén', [('5 mg', 'Viên', .75, 1), ('10 mg', 'Viên', .25, 1.7)], 210000, .95, 'lodip', 'besilat', 'G 8200 FA 1-1|1 1950 TA 48-46 OR 52-54|2 760 HD 36-44 IN 38-34 DC 26-22|3 420 HD 22-30 LP 42-38 DL 36-32|4 165 DC 40-38 DL 32-34 LP 28-28'),
 ('Tăng huyết áp', '', 'Telmisartan', 'Viên nén', [('40 mg', 'Viên', .7, 1), ('80 mg', 'Viên', .3, 1.7)], 105000, .7, 'telsar', '', 'G 9900 FA 1-1|1 4100 KA 44-46 FA 56-54|2 1650 HD 20-34 IN 46-38 BY 34-28|3 980 LP 54-52 DL 46-48|4 460 DC 52-54 LP 48-46'),
 ('Tăng huyết áp', '', 'Perindopril', 'Viên nén', [('4 mg', 'Viên', .65, 1), ('8 mg', 'Viên', .35, 1.6)], 90000, .7, 'perin', 'erbumin', 'G 5400 OR 1-1|1 2850 OR 52-50 TA 48-50|2 1650 IN 56-52 DC 44-48|3 1050 DL 58-56 LP 42-44|4 560 DC 100-100'),
 ('Tăng huyết áp', '', 'Bisoprolol', 'Viên nén bao phim', [('5 mg', 'Viên', .6, 1), ('2,5 mg', 'Viên', .4, .75)], 98000, .7, 'bisol', 'fumarat', 'G 4300 OR 1-1|1 2300 FA 58-56 TA 42-44|2 1100 HD 30-36 IN 40-36 DC 30-28|3 690 HD 20-24 LP 80-76|4 350 DL 54-52 DC 46-48'),
 ('Rối loạn lipid máu', '', 'Atorvastatin', 'Viên nén bao phim', [('20 mg', 'Viên', .65, 1), ('10 mg', 'Viên', .35, .65)], 125000, .85, 'torva', 'calci trihydrat', 'G 15900 FA 1-1|1 3900 TA 52-50 OR 48-50|2 1450 HD 42-50 IN 34-28 DC 24-22|3 820 HD 28-34 DL 38-34 LP 34-32|4 380 DC 44-42 LP 30-32 DL 26-26'),
 ('Rối loạn lipid máu', '', 'Rosuvastatin', 'Viên nén bao phim', [('10 mg', 'Viên', .7, 1), ('20 mg', 'Viên', .3, 1.6)], 76000, .55, 'rosva', 'calci', 'G 12800 KA 1-1|1 5200 TA 54-52 KA 46-48|2 2100 HD 26-38 BY 40-34 IN 34-28|3 1200 LP 58-54 DL 42-46|4 590 DC 60-58 DL 40-42'),
 ('Chống huyết khối', '', 'Clopidogrel', 'Viên nén bao phim', [('75 mg', 'Viên', 1, 1)], 68000, .6, 'pidog', 'bisulfat', 'G 16800 OR 1-1|1 5600 OR 46-44 FA 54-56|2 1900 HD 34-40 IN 38-34 BY 28-26|3 1150 DL 56-54 LP 44-46|4 560 DC 58-56 LP 42-44'),
 ('Chống huyết khối', '', 'Rivaroxaban', 'Viên nén bao phim', [('15 mg', 'Viên', .5, 1), ('20 mg', 'Viên', .5, 1.1)], 11000, .15, 'rivax', '', 'G 58000 FA 1-1|1 27500 TA 60-56 KA 40-44|2 15200 HD 0-18 IN 58-46 BY 42-36|4 8600 DC 62-60 DL 38-40'),
 ('Đau thắt ngực', '', 'Trimetazidin', 'Viên giải phóng có kiểm soát', [('35 mg', 'Viên', 1, 1)], 82000, .6, 'metaz', 'dihydroclorid', 'G 5400 OR 1-1|1 2700 TA 100-100|2 1350 IN 54-50 HD 20-26 DC 26-24|3 830 LP 52-50 DL 48-50|4 430 DC 56-54 LP 44-46')],
'Đái tháo đường': [
 ('Insulin', '', 'Insulin glargine', 'Dung dịch tiêm', [('300 IU/3 ml', 'Bút tiêm', 1, 1)], 900, .4, 'glarin', '', 'G 277000 OR 1-1|1 205000 FA 58-54 TA 42-46|2 158000 BY 100-100|5 96000 IN 100-100'),
 ('Insulin', '', 'Insulin người trộn 30/70', 'Hỗn dịch tiêm', [('1000 IU/10 ml', 'Lọ', 1, 1)], 2300, .75, 'mixin', '', '1 68000 TA 54-52 FA 46-48|2 52000 BY 100-100|5 41000 IN 100-100'),
 ('Biguanid', '', 'Metformin', 'Viên nén bao phim', [('850 mg', 'Viên', .6, 1), ('500 mg', 'Viên', .4, .7)], 215000, .95, 'formet', 'hydroclorid', 'G 3900 OR 1-1|1 1650 TA 52-50 FA 48-50|2 760 HD 16-28 IN 48-42 DC 36-30|3 480 LP 40-38 DL 38-36 HD 22-26|4 215 DC 46-44 LP 28-28 DL 26-28'),
 ('Sulfonylurea', '', 'Gliclazid', 'Viên giải phóng có kiểm soát', [('30 mg', 'Viên', .5, 1), ('60 mg', 'Viên', .5, 1.7)], 120000, .8, 'glizid', '', 'G 5200 OR 1-1|1 2450 TA 56-54 OR 44-46|2 1250 HD 14-24 IN 50-44 BY 36-32|3 780 DL 54-52 LP 46-48|4 390 DC 58-56 LP 42-44'),
 ('Ức chế DPP-4', '', 'Sitagliptin', 'Viên nén bao phim', [('100 mg', 'Viên', .5, 1), ('50 mg', 'Viên', .5, .62)], 15000, .25, 'sitag', 'phosphat monohydrat', 'G 19800 KA 1-1|1 11200 FA 54-52 TA 46-48|2 6200 HD 0-22 IN 56-42 BY 44-36|3 3900 DL 52-50 LP 48-50|4 2150 DC 100-100'),
 ('Ức chế SGLT2', '', 'Empagliflozin', 'Viên nén bao phim', [('10 mg', 'Viên', .7, 1), ('25 mg', 'Viên', .3, 1.25)], 11000, .18, 'empag', '', 'G 25500 FA 1-1|2 11800 IN 58-54 BY 42-46|3 7600 LP 100-100|4 4400 DC 60-58 DL 40-42'),
 ('Ức chế SGLT2', '', 'Dapagliflozin', 'Viên nén bao phim', [('10 mg', 'Viên', 1, 1)], 13000, .22, 'dapag', 'propanediol monohydrat', 'G 20900 KA 1-1|1 12600 TA 100-100|2 7100 HD 0-20 IN 60-46 BY 40-34|4 3100 DC 54-52 LP 46-48')],
'Tiêu hóa': [
 ('Ức chế bơm proton', '', 'Esomeprazol', 'Viên nang cứng', [('40 mg', 'Viên', .5, 1), ('20 mg', 'Viên', .5, .65)], 62000, .85, 'esopra', 'magnesi dihydrat', '1 7900 OR 52-50 TA 48-50|2 2900 HD 44-48 IN 32-28 DC 24-24|3 1800 HD 24-28 LP 40-38 DL 36-34|4 820 DC 42-40 DL 30-32 LP 28-28'),
 ('Ức chế bơm proton', '', 'Esomeprazol', 'Bột pha tiêm', [('40 mg', 'Lọ', 1, 1)], 2700, .4, 'esoprinj', 'natri', 'G 153000 KA 1-1|1 79000 OR 56-54 FA 44-46|2 37500 HD 30-38 BY 38-34 IN 32-28|4 16800 DC 50-48 LP 50-52'),
 ('Ức chế bơm proton', '', 'Pantoprazol', 'Viên bao tan ở ruột', [('40 mg', 'Viên', 1, 1)], 46000, .5, 'pantra', 'natri sesquihydrat', 'G 18600 FA 1-1|1 6800 FA 54-52 TA 46-48|2 2300 HD 22-30 IN 44-40 BY 34-30|3 1350 LP 56-54 DL 44-46|4 620 DC 54-52 DL 46-48'),
 ('Bảo vệ niêm mạc dạ dày', '', 'Rebamipid', 'Viên nén bao phim', [('100 mg', 'Viên', 1, 1)], 52000, .4, 'rebam', '', 'G 4900 KA 1-1|2 2300 HD 18-24 BY 46-42 IN 36-34|3 1450 DL 54-52 LP 46-48|4 690 DC 56-54 LP 44-46'),
 ('Chống nôn', '', 'Ondansetron', 'Dung dịch tiêm', [('8 mg/4 ml', 'Ống', 1, 1)], 2900, .3, 'ondan', 'hydroclorid', '1 24500 TA 58-56 FA 42-44|2 11800 HD 28-32 IN 72-68|4 5100 LP 54-52 DL 46-48'),
 ('Gan mật', '', 'Acid ursodeoxycholic', 'Viên nang cứng', [('300 mg', 'Viên', 1, 1)], 13000, .22, 'ursod', '', '1 15800 TA 60-58 OR 40-42|2 8400 BY 54-52 IN 46-48|4 3300 DC 52-50 LP 48-50')],
'Giảm đau, chống viêm': [
 ('Giảm đau, hạ sốt', '', 'Paracetamol', 'Dung dịch tiêm truyền', [('1 g/100 ml', 'Chai', 1, 1)], 5200, .7, 'paramolinf', '', '1 36500 OR 54-52 FA 46-48|2 19800 HD 38-44 BY 34-30 IN 28-26|4 9600 LP 52-50 DL 48-50'),
 ('Giảm đau, hạ sốt', '', 'Paracetamol', 'Viên nén', [('500 mg', 'Viên', 1, 1)], 160000, .95, 'paramol', '', '1 1650 OR 100-100|2 520 HD 40-46 DC 60-54|3 330 HD 24-28 LP 76-72|4 135 DC 38-36 DL 34-34 LP 28-30'),
 ('Chống viêm không steroid', '', 'Celecoxib', 'Viên nang cứng', [('200 mg', 'Viên', 1, 1)], 38000, .6, 'celcox', '', 'G 12600 FA 1-1|1 5400 TA 56-54 OR 44-46|2 1900 HD 26-34 IN 40-36 DC 34-30|3 1050 LP 54-52 DL 46-48|4 480 DC 52-50 DL 48-50'),
 ('Chống viêm không steroid', '', 'Etoricoxib', 'Viên nén bao phim', [('90 mg', 'Viên', .5, 1.15), ('60 mg', 'Viên', .5, 1)], 17000, .35, 'torcox', '', 'G 14900 TA 1-1|1 7800 TA 52-50 KA 48-50|2 3600 HD 0-18 IN 58-48 BY 42-34|3 2200 DL 58-56 LP 42-44|4 1150 DC 100-100'),
 ('Chống viêm không steroid', '', 'Meloxicam', 'Dung dịch tiêm', [('15 mg/1,5 ml', 'Ống', 1, 1)], 3100, .4, 'melox', '', 'G 24500 FA 1-1|1 17200 FA 100-100|2 9400 IN 56-54 BY 44-46|4 3600 LP 40-38 DL 34-32 HD 26-30')],
'Hô hấp': [
 ('Giãn phế quản', '', 'Salbutamol', 'Khí dung định liều', [('100 mcg/liều, 200 liều', 'Bình xịt', 1, 1)], 620, .8, 'salbut', 'sulfat', 'G 82000 OR 1-1|1 58000 OR 52-50 TA 48-50|2 44500 BY 54-52 IN 46-48|5 33500 IN 100-100'),
 ('Giãn phế quản', '', 'Salbutamol', 'Dung dịch khí dung', [('2,5 mg/2,5 ml', 'Ống', .6, 1), ('5 mg/2,5 ml', 'Ống', .4, 1.7)], 9800, .7, 'salbutneb', 'sulfat', 'G 8600 OR 1-1|1 5900 OR 58-56 FA 42-44|2 4300 HD 32-38 BY 68-62|4 2600 HD 22-28 LP 78-72'),
 ('Corticoid hít', '', 'Budesonid', 'Hỗn dịch khí dung', [('0,5 mg/2 ml', 'Ống', 1, 1)], 5400, .45, 'budes', '', 'G 24900 KA 1-1|1 14600 TA 54-52 KA 46-48|2 10800 BY 100-100|4 7200 LP 100-100'),
 ('Kháng leukotrien', '', 'Montelukast', 'Viên nén bao phim', [('10 mg', 'Viên', 1, 1)], 22000, .4, 'montel', 'natri', 'G 14900 FA 1-1|1 6300 TA 52-50 FA 48-50|2 2300 HD 24-32 IN 42-38 DC 34-30|3 1350 DL 56-54 LP 44-46|4 690 DC 58-56 DL 42-44'),
 ('Long đờm', '', 'Acetylcystein', 'Bột pha uống', [('200 mg', 'Gói', 1, 1)], 46000, .85, 'cystein', '', '1 2650 OR 56-54 TA 44-46|2 1350 HD 34-40 DC 66-60|4 510 LP 40-38 DL 34-34 DC 26-28')]}
TT = ['lv', 'phu', 'hc', 'dang', 'hl', 'sl', 'huyen', 'goc', 'muoi', 'nt']
def doc_nt(s):   # ⇒ { nhóm thầu: (giá, {hãng: (đầu kỳ, cuối kỳ)}) }
    ra = {}
    for x in s.split('|'): x = x.split(); ra[x[0]] = (int(x[1]), {HG[h]: tuple(int(n) * (1.35 if h == 'HD' else 1) for n in w.split('-')) for h, w in zip(x[2::2], x[3::2])})
    return ra
SP = [dict(zip(TT, x), td=td) for td in SP0 for x in SP0[td]]
for i, s in enumerate(SP):
    s['ma'], s['nt'] = i, doc_nt(s['nt']); g = [s['nt'][n][0] for n in 'G12345' if n in s['nt']]; n3 = s['nt'].get('3')
    assert all(a > b * 1.2 for a, b in zip(g, g[1:])), ('giá kế hoạch chưa giảm dần theo nhóm thầu', s['hc'], s['dang']); assert not n3 or s['dang'].startswith('Viên'), s['hc']      # Nhóm 3 cần chứng minh tương đương sinh học, thuốc tiêm không có
# ---- tên biệt dược của từng hãng: đầu tên hãng ghép với gốc tên hoạt chất, không trùng thuốc có thật
DAU_TEN = {'Hừng Đông': 'Hudo', 'Đồi Chè': 'Doche', 'Lá Phong': 'Lapho', 'Đèn Lồng': 'Delon', 'Indravane': 'Indra', 'Byulpharm': 'Byul', 'Kaitoma': 'Kaito', 'Tavrelia': 'Tavre', 'Orvalis': 'Orva', 'Falkenova': 'Falke'}
def biet_duoc(s, h, hl): return DAU_TEN[h] + s['goc'] + (' ' + hl.split('/')[0].replace(' mg', '').replace(' + ', '/') if len(s['hl']) > 1 else '')
def hoat_chat(s):   # tệp thật hay ghi kèm dạng muối
    if not s['muoi'] or R.random() < .35: return s['hc']
    return ' + '.join(f'{a} (dưới dạng {("Kali clavulanat" if m == "kali" else a + " " + m)})' for a, m in zip(s['hc'].split(' + '), s['muoi'].split(' + ')))
DANG = {'Bột pha tiêm': ['Bột pha tiêm', 'Thuốc bột pha tiêm', 'Bột đông khô pha tiêm'], 'Dung dịch tiêm truyền': ['Dung dịch tiêm truyền', 'Dung dịch truyền tĩnh mạch'], 'Dung dịch tiêm': ['Dung dịch tiêm', 'Thuốc tiêm'], 'Hỗn dịch tiêm': ['Hỗn dịch tiêm'], 'Viên nén': ['Viên nén', 'Viên nén không bao'], 'Viên nén bao phim': ['Viên nén bao phim', 'Viên bao phim'], 'Viên nang cứng': ['Viên nang cứng', 'Viên nang'],
 'Viên giải phóng có kiểm soát': ['Viên giải phóng có kiểm soát', 'Viên nén giải phóng kéo dài'], 'Viên bao tan ở ruột': ['Viên bao tan ở ruột', 'Viên nén bao tan ở ruột'], 'Khí dung định liều': ['Khí dung định liều', 'Thuốc hít định liều dạng phun mù'], 'Dung dịch khí dung': ['Dung dịch khí dung', 'Dung dịch dùng cho khí dung'], 'Hỗn dịch khí dung': ['Hỗn dịch khí dung', 'Hỗn dịch dùng để hít'], 'Bột pha uống': ['Bột pha uống', 'Thuốc cốm pha uống']}
DUONG = {'Dung dịch tiêm truyền': 'Tiêm truyền', 'Khí dung định liều': 'Hít', 'Dung dịch khí dung': 'Khí dung', 'Hỗn dịch khí dung': 'Khí dung', 'Bột pha uống': 'Uống'}; duong = lambda d: DUONG.get(d, 'Uống' if d.startswith('Viên') else 'Tiêm')
NHOM_THAU = lambda n: R.choice(['Biệt dược gốc', 'BDG']) if n == 'G' else R.choice(['Nhóm ' + n, 'Nhóm ' + n, 'N' + n])
# phần số lượng của từng nhóm thầu, và khả năng mỗi hạng bệnh viện mua nhóm đó
PHAN = {'uong': {'G': .03, '1': .07, '2': .3, '3': .3, '4': .5, '5': .2}, 'tiem': {'G': .05, '1': .12, '2': .36, '3': .4, '4': .5, '5': .3}}
MUA = {0: {'G': 0, '1': .04, '2': .5, '3': .9, '4': 1, '5': .3}, 1: {'G': .06, '1': .35, '2': 1, '3': .6, '4': .9, '5': .3}, 2: {'G': .24, '1': .75, '2': 1, '3': .45, '4': .7, '5': .3}, 3: {'G': .6, '1': 1, '2': 1, '3': .3, '4': .55, '5': .3}}
XX = {'Hừng Đông': 'Việt Nam', 'Đồi Chè': 'Việt Nam', 'Lá Phong': 'Việt Nam', 'Đèn Lồng': 'Việt Nam', 'Indravane': 'Ấn Độ', 'Byulpharm': 'Hàn Quốc', 'Kaitoma': 'Nhật Bản', 'Tavrelia': 'Ý', 'Orvalis': 'Pháp', 'Falkenova': 'Đức'}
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
        x, w = (x.split('*') + ['1'])[:2]; CS.append((L[x[0]] + x[2:], tinh, int(w), len(CS) + 1, x[0]))
# bệnh viện chuyên khoa dùng nhóm thuốc nào nhiều, ít so với bệnh viện đa khoa
KHOA = {'n': {'Tim mạch': 0, 'Đái tháo đường': 0, 'Tiêu hóa': .5, 'Hô hấp': 1.25}, 's': {'Tim mạch': .1, 'Đái tháo đường': .1, 'Tiêu hóa': .35, 'Hô hấp': 0}, 'y': {'Kháng sinh': .3, 'Đái tháo đường': .7, 'Hô hấp': .4}, 'p': {'Tim mạch': .3, 'Đái tháo đường': .25, 'Tiêu hóa': .5, 'Hô hấp': 1.5}, 'm': {'Tim mạch': .3, 'Đái tháo đường': .25, 'Hô hấp': .7}}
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
def chon_nhom(s, hang):   # bệnh viện này mua thuốc s ở những nhóm thầu nào
    L, ra, n = [(k, MUA[hang][k]) for k in s['nt'] if k != 'G'], [], R.choices([1, 2, 3], {0: [80, 20, 0], 1: [55, 45, 0], 2: [28, 62, 10], 3: [12, 60, 28]}[hang])[0]
    while L and len(ra) < n:
        k = R.choices([x[0] for x in L], [x[1] + .001 for x in L])[0]; ra.append(k); L = [x for x in L if x[0] != k]
    return sorted(ra)
HE_GIA = lambda s, h: .92 + (sum(ord(c) * (i + 3) for i, c in enumerate(s['hc'] + s['dang'] + h)) % 17) / 100      # mỗi hãng một mức giá riêng, chênh trong khoảng 16%
DAU, GOI, MOI, so, SDK = D.date(2024, 1, 8), [], [], 0, {}
for cs in CS:
    ten, tinh, w, ma, ck = cs; nho = ten.startswith('Trung tâm'); yhct = 'cổ truyền' in ten; hang = 0 if nho or yhct else w; k = {1: 1, 2: 2.3, 3: 4.6}[w] * (.55 if nho else .3 if yhct else 1) * R.uniform(.7, 1.35)
    dung = [s for s in SP if R.random() < (s['huyen'] * .55 if hang == 0 else (.03 + .07 * w) + .42 * s['huyen']) * KHOA.get(ck, {}).get(s['td'], 1)]
    if len(dung) < 3: dung = [SP[1], SP[5], SP[8]]
    mua = [(s, n) for s in dung for n in chon_nhom(s, hang)]; goc = [(s, 'G') for s in dung if 'G' in s['nt'] and R.random() < MUA[hang]['G']]
    if w > 1 or R.random() < .3: dot = [('1', [m for m in mua if m[0]['td'] == 'Kháng sinh']), ('2', [m for m in mua if m[0]['td'] != 'Kháng sinh'])]
    else: dot = [('', mua)]
    for goi_so, ds in dot + [('G', goc)]:
        if not ds: continue
        ngay = lamviec(DAU + NGAY(R.randint(0, 364))); giu = {}
        while True:
            tm = R.choices([12, 18, 24], [66, 12, 22])[0]; f = min(1, max(0, (ngay - DAU).days / (MOC - DAU).days)); so += 1; dong = []
            for s, n in ds:
                gia0, HX = s['nt'][n]; cu = giu.get((s['ma'], n)); h = cu if cu and R.random() < .6 and HX[cu][1] > 5 else chon(HX, f) if len(HX) > 1 else list(HX)[0]; giu[s['ma'], n] = h
                P = PHAN['uong' if duong(s['dang']) == 'Uống' else 'tiem']; cung = [x[1] for x in mua + goc if x[0] is s]; q = s['sl'] * k * R.uniform(.8, 1.25) * (1 + .06 * f) * tm / 12 * P[n] / sum(P[x] for x in cung)
                nt = R.choice(KENH[h]) if R.random() < .86 else R.choices(NT[2:], [x[1] for x in NT[2:]])[0]
                for hl, dv, ph, hs in s['hl']:
                    if ph < .5 and R.random() < .66: continue
                    b = 50 if gia0 > 3000 else 5; gia = int(round(gia0 * hs * HE_GIA(s, h) * R.uniform(.96, 1.05) / b) * b); bd = biet_duoc(s, h, hl)
                    dong.append(dict(s=s['ma'], n=n, ten=bd, hc=hoat_chat(s), hc0=s['hc'], qc=hl, dang=s['dang'], dv=dv, sl=max(10, tron(q * ph)), gia=gia, h=h, hv=R.choice(VIET[h]), xx=XX[h], nt=nt[0], mnt=nt[2], sdk='MAU-%05d' % SDK.setdefault((bd, s['dang'], hl), 10000 + len(SDK) * 137)))
            if not dong: break
            kh, dang, dong_thau = lamviec(ngay - NGAY(R.randint(76, 98))), lamviec(ngay - NGAY(R.randint(54, 62))), lamviec(ngay - NGAY(R.randint(20, 27)))
            du = list(dict.fromkeys([x['nt'] for x in dong] + [x[0] for x in R.sample(NT[2:], R.choice([0, 1, 2]))])); npp_du = R.choice(NPP)[0]
            if goi_so != 'G' and not any(x[0] in du for x in NPP) and R.random() < .42: du.append(npp_du)
            tg = {'G': 'Gói thầu thuốc biệt dược gốc hoặc tương đương điều trị', '1': 'Gói thầu số 1: Thuốc generic nhóm kháng sinh', '2': 'Gói thầu số 2: Thuốc generic các nhóm điều trị khác'}.get(goi_so, 'Gói thầu thuốc generic') + ' năm ' + str(ngay.year)
            g = dict(ngay=ngay, cs=cs, tm=tm, tb='TB%02d-%05d' % (dang.year % 100, so), khm='KH%02d-%05d' % (kh.year % 100, so), ten=tg, kh=kh, dang=dang, dong_thau=dong_thau, du=du, chuanbi=goi_so != 'G' and R.random() < .38, ht=R.choices(['Đấu thầu rộng rãi', 'Chào hàng cạnh tranh'], [9, 2])[0], qd='%d/QĐ-MAU' % R.randint(100, 2900), dong=dong)
            if ngay > MOC - NGAY(330) and R.random() < .02:      # vài gói không công bố đơn giá, để thấy phần chưa tính vào tổng
                for x in dong: x['gia'] = 0
            if ngay <= MOC: GOI.append(g)
            elif kh <= MOC: MOI.append(g)
            if ngay > MOC: break
            tre = R.randint(70, 230) if R.random() < .2 else R.randint(-18, 26); ngay = lamviec(cong(ngay, tm) + NGAY(tre))
def so_vn(n): return f'{n:,}'.replace(',', '.')
def ngay_vn(d): return d.strftime('%d/%m/%Y')
C_TH = ['STT', 'Tên thuốc', 'Tên hoạt chất', 'Nồng độ, hàm lượng', 'Đường dùng', 'Dạng bào chế', 'Đơn vị tính', 'Số lượng', 'Số đăng ký', 'Cơ sở sản xuất', 'Nước sản xuất', 'Đơn giá trúng thầu', 'Nhóm thuốc', 'Mã định danh NT trúng thầu', 'Tên NT trúng thầu', 'Mã TBMT', 'Mã định danh CĐT', 'Tên CĐT', 'Hình thức LCNT', 'Ngày đăng tải KQLCNT', 'Số quyết định', 'Ngày ban hành quyết định', 'Thời gian thực hiện (tháng)', 'Số nhà thầu tham dự', 'Địa điểm']
C_GO = ['STT', 'Mã KHLCNT', 'Mã TBMT', 'Tên gói thầu', 'Tên CĐT', 'Địa điểm', 'Ngày đăng tải', 'Thời điểm đóng thầu', 'Giá gói thầu', 'Tên thuốc', 'Tên hoạt chất', 'Nồng độ, hàm lượng', 'Dạng bào chế', 'Nhóm thuốc', 'Đơn vị tính', 'Số lượng', 'Đơn giá kế hoạch', 'Nhà thầu tham dự', 'Liên kết hồ sơ']
dd = lambda c: ('Thành phố ' if c[1] in TPTW else 'Tỉnh ') + c[1]
def dong_th(g, x, i): c = g['cs']; return [i, x['ten'], x['hc'], x['qc'], duong(x['dang']), R.choice(DANG[x['dang']]), x['dv'], so_vn(x['sl']), x['sdk'], x['hv'], x['xx'], so_vn(x['gia']) if x['gia'] else '', NHOM_THAU(x['n']), x['mnt'], x['nt'], g['tb'], 'mau-cdt-%03d' % c[3], c[0], g['ht'], ngay_vn(g['ngay']), g['qd'], ngay_vn(g['ngay'] - NGAY(3)), g['tm'], len(g['du']), dd(c)]
def hang_moi(g):   # danh mục mời thầu thuốc generic chỉ ghi hoạt chất, hàm lượng, dạng bào chế, nhóm thầu; gói biệt dược gốc mới ghi tên thuốc
    return [dict(x, gia=int(round(x['gia'] * 1.12 / 50) * 50)) for x in g['dong']]
def dong_go(g, n):   # thông tin biết được tính đến ngày n
    c, H = g['cs'], hang_moi(g); tong = tron(sum(x['sl'] * x['gia'] for x in H)); mo = g['dang'] <= n; xong = g['dong_thau'] <= n
    du = '; '.join(g['du']) if xong else (NPP[so_hash(g['tb']) % 2][0] if mo and g['chuanbi'] else '')
    return [[0, g['khm'], g['tb'] if mo else '', g['ten'], c[0], dd(c), ngay_vn(g['dang'] if mo else g['kh']), ngay_vn(g['dong_thau']) if mo else '', so_vn(tong), x['ten'] + ' hoặc tương đương điều trị' if x['n'] == 'G' else '', x['hc0'], x['qc'], x['dang'], 'Biệt dược gốc' if x['n'] == 'G' else 'Nhóm ' + x['n'], x['dv'], so_vn(x['sl']), so_vn(x['gia']), du, 'https://example.com/ho-so/' + g['tb'] if mo else ''] for x in H]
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
json.dump(dict(moc=MOC.isoformat(), cu=cu, moi=moi, nhom=[[s['td'], s['lv'], s['phu'], s['hc'], s['dang']] for s in SP], hang=[[h, '; '.join(VIET[h]), XX[h]] for h in XX], cs=[[c[0], c[1]] for c in CS], npp='; '.join(x[0] for x in NPP)), open(O + '/tho.json', 'w'), ensure_ascii=False)
B = lambda g: 'kh' if g['dang'] > MOC else 'moi' if g['dong_thau'] > MOC else 'cho'; dem = {}
for g in MOI: dem[B(g)] = dem.get(B(g), 0) + 1
print('gói có kết quả', len(GOI), 'dòng', sum(len(g['dong']) for g in GOI), 'cơ sở', len(CS), 'đang diễn ra', dem, 'cu', [len(t['dong']) for t in cu], 'moi', [len(t['dong']) for t in moi])

if __name__ == '__main__':      # soi nhanh: giá trị theo nhóm kháng sinh, theo hãng, theo nhóm thầu trong 12 tháng cuối
    def bang(f, G=[g for g in GOI if g['ngay'] > MOC - NGAY(365)]):
        d = {}
        for g in G:
            for x in g['dong']: d[f(x)] = d.get(f(x), 0) + x['sl'] * x['gia']
        t = sum(d.values()); return round(t / 26000), {k: round(v / t * 100, 1) for k, v in sorted(d.items(), key=lambda a: -a[1])}
    print(bang(lambda x: SP[x['s']]['td'])); print(bang(lambda x: SP[x['s']]['lv'])); print(bang(lambda x: x['h'])); print(bang(lambda x: x['n'])); print(len({x['ten'] for g in GOI for x in g['dong']}), 'tên thuốc')
