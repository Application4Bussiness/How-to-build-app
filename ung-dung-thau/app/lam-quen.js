/* LÀM QUEN THAO TÁC: chỉ lần lượt từng chỗ trên màn hình. Mở ở Thêm, Làm quen thao tác.
   Mỗi bước = [màn hình, chỗ chỉ trên máy tính, chỗ chỉ trên điện thoại, tiêu đề, lời]. Sửa hoặc thêm bước ngay trong bảng này. */
const LAM_QUEN = [
  ['tong-quan', '.h1', '.h1', 'Dung lượng thị trường', 'Tổng giá trị các bệnh viện đang mua mỗi năm, phần hãng mình đang cung cấp và phần còn lại.'],
  ['tong-quan', '.tabn', '.tabn', 'Nhóm điều trị', 'Mỗi tab là một nhóm như kháng sinh, tim mạch. Chọn một tab để xem riêng nhóm đó, rồi chọn tiếp phân nhóm và hoạt chất ở hàng dưới.'],
  ['tong-quan', '.lt', '.lt', 'Generic và biệt dược gốc', 'Bệnh viện mời thầu hai loại thuốc này ở hai gói riêng, nên xem riêng thì thị phần mới đúng.'],
  ['tong-quan', '.big', '.big', 'Năm phần của thị trường', 'Bấm vào từng màu để xem danh sách bệnh viện tạo nên con số đó.'],
  ['tong-quan', '.spm', '.spm .hg', 'Thị phần từng nhóm điều trị', 'Bấm vào một nhóm để xem từng phân nhóm, rồi từng hoạt chất. Bấm tiếp vào hoạt chất để xem tên thuốc của từng hãng.'],
  ['tong-quan', '.o4', '.o4', 'Việc cần làm', 'Bấm vào từng ô để mở đúng nhóm khách hàng cần chăm sóc.'],
  ['ban-do', '.trai .dg', '.trai .dg', 'Khách hàng cần follow', 'Bấm một dòng để mở thẻ của bệnh viện hoặc gói thầu đó.'],
  ['ban-do', '.ban', '.nutmap', 'Bản đồ', 'Xem nơi cần follow, dung lượng hoặc thị phần theo tỉnh. Bấm vào tỉnh để xem riêng tỉnh đó.'],
  ['goi-thau', '.buoc', '.buoc', 'Bốn bước của gói thầu', 'Từ kế hoạch, đang mời thầu, chờ kết quả đến có kết quả.'],
  ['doi-thu', '.trai .ds', '.trai .dg', 'Thị phần từng hãng', 'Bấm một hãng để so với hãng mình theo nhóm điều trị, nhóm thầu và tên thuốc.'],
  ['doi-thu', '.trai .sao', '.trai .sao', 'Theo dõi', 'Bấm ngôi sao, khi có tin mới thì chuông và email sẽ báo.'],
  ['tong-quan', '.dau .xl', '.dau .xl', 'Tải Excel', 'Tải đúng phần đang xem trên màn hình, kể cả sau khi lọc.']
];
function lamQuen(i = 0) {
  $('#lq')?.remove(); if (!LAM_QUEN[i]) { luu('quen', 1); return di({ t: 'tong-quan', phu: '', the: null }); } const [t, may, dtt, ten, loi] = LAM_QUEN[i]; if (N.t !== t || N.the) { if (t === 'ban-do') O.bd.loai = ''; di({ t, phu: '', the: null }, true); }
  const c = $(dt() || !rong() && dtt === '.nutmap' ? dtt : may) || $('.nd'), e = document.createElement('div'); c.scrollIntoView({ block: c.offsetHeight > innerHeight * .6 ? 'start' : 'center' }); const r = c.getBoundingClientRect(), y0 = Math.max(4, r.top - 6), y1 = Math.min(innerHeight - 4, r.bottom + 6), x0 = Math.max(4, r.left - 6), x1 = Math.min(innerWidth - 4, r.right + 6);
  e.id = 'lq'; e.innerHTML = `<i style="left:${x0}px;top:${y0}px;width:${x1 - x0}px;height:${y1 - y0}px"></i><div role="dialog" aria-label="Làm quen thao tác"><small>${i + 1} / ${LAM_QUEN.length}</small><h2>${ten}</h2><p>${loi}</p><footer><button data-lq="${LAM_QUEN.length}">Bỏ qua</button>${i ? `<button data-lq="${i - 1}">Trước</button>` : ''}<button class="chinh" data-lq="${i + 1}">${i + 1 < LAM_QUEN.length ? 'Tiếp' : 'Xong'}</button></footer></div>`; document.body.append(e);
  /* đặt khung lời ở phía còn nhiều chỗ nhất */
  const k = e.lastChild, w = k.offsetWidth, h = k.offsetHeight, duoi = innerHeight - y1, tren = y0, phai = innerWidth - x1; let L, T; if (duoi > h + 16) { T = y1 + 12; L = x0; } else if (tren > h + 16) { T = y0 - h - 12; L = x0; } else if (phai > w + 16) { L = x1 + 12; T = y0; } else if (x0 > w + 16) { L = x0 - w - 12; T = y0; } else { L = x0; T = innerHeight - h - 16; }
  k.style.left = Math.max(12, Math.min(innerWidth - w - 12, L)) + 'px'; k.style.top = Math.max(12, Math.min(innerHeight - h - 12, T)) + 'px'; k.querySelector('.chinh').focus({ preventScroll: true });
}
document.addEventListener('click', e => { const x = e.target.closest('[data-lq]'); if (x) { e.stopPropagation(); lamQuen(+x.dataset.lq); } });
addEventListener('keydown', e => { if (e.key === 'Escape' && $('#lq')) lamQuen(99); });
VIEC.quen = () => lamQuen(0);
if (window.MOT_TEP && !doc('quen', 0)) setTimeout(() => lamQuen(0), 500);
