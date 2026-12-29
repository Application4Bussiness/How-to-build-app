"""Dựng các tệp tải về vào tai-ve/ung-dung-thau/:
   Mau-Google-Sheet-co-du-lieu.xlsx, Mau-Google-Sheet-trong.xlsx, Tep-ket-qua-mau.zip, bo-khung-ung-dung.zip
   Chạy sau chay-mau.cjs:  python3 -I dong-goi.py"""
import json, os, zipfile, datetime
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter as L
from openpyxl.worksheet.datavalidation import DataValidation
G = os.path.dirname(os.path.abspath(__file__)); KHO = os.path.dirname(os.path.dirname(G)); RA = KHO + '/tai-ve/ung-dung-thau'; os.makedirs(RA, exist_ok=True)
B = json.load(open(G + '/tam/bang.json', encoding='utf8'))
XANH, NHAT, CHU = '0F5E63', 'E1EFED', '16313B'; F = lambda **k: Font(name='Arial', size=k.pop('size', 10), color=k.pop('color', CHU), **k)
RONG = {'Kết quả': [16, 12, 13, 20, 38, 26, 10, 12, 14, 16, 28, 14, 20, 34, 14, 34, 16, 15, 22, 14, 18, 14, 12, 30], 'Nhóm hàng': [16, 26, 60, 30], 'Hãng': [20, 60, 14, 16, 30], 'Cơ sở y tế': [40, 40, 20, 24, 30], 'Người dùng': [30, 20, 13, 13, 22, 28, 20], 'Theo dõi': [30, 16, 42, 18], 'Đối thủ': [14, 14, 20, 20, 16, 60, 30], 'Tên cột': [18, 90], 'Tệp đã nạp': [36, 40, 18, 18, 14, 12, 16, 34], 'Cấu hình': [34, 46, 62], 'Nhật ký': [20, 18, 70]}
DAU = {k: v['dau'] for k, v in B.items()}
DAU.update({'Người dùng': ['Email', 'Họ tên', 'Vai trò', 'Đang dùng', 'Nhận email', 'Tỉnh quan tâm', 'Đăng nhập lần cuối'], 'Theo dõi': ['Email', 'Loại', 'Tên', 'Ngày thêm'], 'Đối thủ': ['Mã', 'Ngày', 'Người ghi', 'Hãng', 'Chủ đề', 'Nội dung', 'Nguồn'], 'Tệp đã nạp': ['Mã tệp', 'Tên tệp', 'Sửa lần cuối', 'Nạp lúc', 'Số dòng đọc', 'Thêm mới', 'Trùng, bỏ qua', 'Ghi chú'], 'Nhật ký': ['Lúc', 'Việc', 'Chi tiết']})
THU_TU = ['Kết quả', 'Nhóm hàng', 'Hãng', 'Cơ sở y tế', 'Người dùng', 'Theo dõi', 'Đối thủ', 'Tên cột', 'Tệp đã nạp', 'Cấu hình', 'Nhật ký']
CHON = {('Hãng', 3): 'Của tôi,Đối thủ', ('Người dùng', 3): 'Quản trị,Xem', ('Người dùng', 4): 'Có,Không', ('Người dùng', 5): 'Khi có kết quả mới,Hằng tuần,Không', ('Nhóm hàng', 1): 'Thuốc,Vật tư y tế'}
MOTA = [('Kết quả', 'Mỗi dòng là một mặt hàng trúng thầu. Máy chủ tự ghi, không cần gõ tay.'), ('Nhóm hàng', 'Quy tắc xếp nhóm. Tên hàng có từ khóa nào thì vào nhóm đó.'), ('Hãng', 'Gộp các cách viết của cùng một hãng, chọn hãng Của tôi và Đối thủ.'), ('Cơ sở y tế', 'Tên bệnh viện, trung tâm y tế và tỉnh.'), ('Người dùng', 'Email nào có trong tab này mới mở được ứng dụng.'), ('Theo dõi', 'Bệnh viện, hãng, nhà thầu từng người đang theo dõi.'), ('Đối thủ', 'Ghi chép nghiên cứu đối thủ, nhập ngay trên ứng dụng.'), ('Tên cột', 'Tên cột của tệp tải về ứng với cột nào của ứng dụng.'), ('Tệp đã nạp', 'Tệp nào đã đọc, thêm bao nhiêu dòng, bỏ bao nhiêu dòng trùng.'), ('Cấu hình', 'Tên ứng dụng, thư mục Google Drive, số ngày báo trước khi hết hạn.'), ('Nhật ký', 'Lịch sử nạp tệp và gửi email.')]
BUOC = ['Mở trang sheets.new để tạo một bảng tính Google mới.', 'Chọn Tệp, Nhập, Tải lên, rồi chọn chính tệp Excel này. Ở ô Vị trí nhập chọn Thay thế bảng tính, bấm Nhập dữ liệu.', 'Chọn Tiện ích mở rộng, Apps Script. Dán mã máy chủ, bấm Lưu.', 'Chọn hàm caiDat, bấm Chạy và cho phép. Máy chủ tự tạo thư mục trên Google Drive và tự hẹn giờ.', 'Chọn Triển khai, Tùy chọn triển khai mới, Ứng dụng web. Chép địa chỉ kết thúc bằng /exec.', 'Dán địa chỉ đó vào tệp cau-hinh.js của ứng dụng.']
def gia(v): return datetime.datetime.strptime(v['d'], '%d/%m/%Y') if isinstance(v, dict) else v
def lam(ten, day):
    wb = Workbook(); s = wb.active; s.title = 'Hướng dẫn'; s.sheet_view.showGridLines = False; s.sheet_properties.tabColor = 'C96F16'
    for c, w in zip('ABC', (4, 26, 96)): s.column_dimensions[c].width = w
    s['B2'] = 'Bảng dữ liệu của ứng dụng Kết quả thầu'; s['B2'].font = F(size=18, bold=True, color=XANH)
    s['B3'] = ('Đã có sẵn ' + f"{len(B['Kết quả']['dong']):,}".replace(',', '.') + ' dòng kết quả mẫu để xem thử ngay. Mọi tên bệnh viện, công ty, hãng đều do máy đặt. Cột đơn giá để trống.') if day else 'Bảng trống, dùng khi bắt đầu với dữ liệu của công ty. Quy tắc nhóm hàng và tên cột đã điền sẵn để tham khảo.'; s['B3'].font = F(size=11)
    r = 5; s.cell(r, 2, 'Các bước cài đặt').font = F(size=13, bold=True)
    for i, b in enumerate(BUOC, 1):
        r += 1; s.cell(r, 2, f'Bước {i}').font = F(size=11, bold=True, color=XANH); c = s.cell(r, 3, b); c.font = F(size=11); c.alignment = Alignment(wrap_text=True, vertical='top'); s.cell(r, 2).alignment = Alignment(vertical='top'); s.row_dimensions[r].height = 32 if len(b) > 95 else 18
    r += 1; c = s.cell(r, 3, 'Hướng dẫn có hình từng bước'); c.hyperlink = 'https://application4bussiness.github.io/How-to-build-app/ung-dung-thau/'; c.font = F(size=11, underline='single', color=XANH)
    r += 2; s.cell(r, 2, 'Các tab trong bảng').font = F(size=13, bold=True)
    for t, m in MOTA:
        r += 1; c = s.cell(r, 2, t); c.hyperlink = f"#'{t}'!A1"; c.font = F(size=11, underline='single', color=XANH); s.cell(r, 3, m).font = F(size=11); s.row_dimensions[r].height = 18
    for t in THU_TU:
        s = wb.create_sheet(t); d = DAU[t]; s.append(d); s.freeze_panes = 'A2'; s.row_dimensions[1].height = 30
        for j, w in enumerate(RONG[t], 1): s.column_dimensions[L(j)].width = w
        for c in s[1]: c.font = F(bold=True, color='FFFFFF'); c.fill = PatternFill('solid', fgColor=XANH); c.alignment = Alignment(wrap_text=True, vertical='center')
        dong = [[gia(v) for v in x] for x in B[t]['dong']] if t in B and (day or t in ('Nhóm hàng', 'Tên cột', 'Cấu hình')) else []
        if t == 'Cấu hình': dong = [[x[0], '' if x[0] in ('Địa chỉ ứng dụng', 'Thư mục chứa tệp kết quả') else x[1], x[2]] for x in dong]
        if t == 'Kết quả': s.sheet_properties.tabColor = XANH
        for x in dong: s.append(x)
        for row in s.iter_rows(min_row=2, max_row=max(2, len(dong) + 1)):
            for c in row:
                c.font = F()
                if isinstance(c.value, datetime.datetime): c.number_format = 'dd/mm/yyyy'
                elif isinstance(c.value, int): c.number_format = '#,##0'
                if t in ('Nhóm hàng', 'Hãng', 'Tên cột', 'Cấu hình'): c.alignment = Alignment(wrap_text=True, vertical='top')
        for (tt, cot), ds in CHON.items():
            if tt == t: v = DataValidation(type='list', formula1=f'"{ds}"', allow_blank=True, showErrorMessage=False); s.add_data_validation(v); v.add(f'{L(cot)}2:{L(cot)}1000')
        if t == 'Kết quả' and dong: s.auto_filter.ref = f'A1:{L(len(d))}{len(dong) + 1}'
    wb.properties.creator = 'AFB'; wb.properties.created = wb.properties.modified = datetime.datetime(2026, 12, 1); wb.save(f'{RA}/{ten}')
lam('Mau-Google-Sheet-co-du-lieu.xlsx', True); lam('Mau-Google-Sheet-trong.xlsx', False)
def nen(ten, ds):
    with zipfile.ZipFile(f'{RA}/{ten}', 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for a, b in sorted(ds): i = zipfile.ZipInfo(a, (2026, 12, 1, 8, 0, 0)); i.compress_type = zipfile.ZIP_DEFLATED; i.external_attr = 0o644 << 16; z.writestr(i, b if isinstance(b, bytes) else open(b, 'rb').read())
nen('Tep-ket-qua-mau.zip', [(f'Tep ket qua mau/{t}', f'{G}/tam/moi/{t}') for t in os.listdir(G + '/tam/moi')])
APP = KHO + '/ung-dung-thau/app'; ds = [('ket-qua-thau/' + os.path.relpath(os.path.join(d, t), APP), os.path.join(d, t)) for d, _, f in os.walk(APP) for t in f if t != 'cau-hinh.js']
ch = open(APP + '/cau-hinh.js', encoding='utf8').read().replace("huongDan: '../'", "huongDan: 'https://application4bussiness.github.io/How-to-build-app/ung-dung-thau/'"); assert 'https://application4' in ch
ds += [('ket-qua-thau/cau-hinh.js', ch.encode())] + [('ket-qua-thau/' + os.path.relpath(os.path.join(d, t), G + '/khung'), os.path.join(d, t)) for d, _, f in os.walk(G + '/khung') for t in f]
nen('bo-khung-ung-dung.zip', ds)
for t in sorted(os.listdir(RA)): print(t, os.path.getsize(f'{RA}/{t}') // 1024, 'KB')
