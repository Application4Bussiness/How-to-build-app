/* PROMPT ĐẦY ĐỦ: đưa cho Claude Code để xây cả ứng dụng từ đầu. o = các ô người đọc điền. */
const O_DIEN = [
  ['ten', 'Tên ứng dụng', 'Kết quả thầu'], ['hang', 'Hãng của mình', 'Hừng Đông'], ['doithu', 'Hãng đối thủ', 'Sunmeda, Sao Biển'],
  ['nhom', 'Nhóm hàng cần theo dõi', 'găng tay y tế, dây truyền dịch, kháng sinh'], ['cot', 'Tên cột trong tệp của mình', 'Tên hàng hóa, Hãng sản xuất, Số lượng, Nhà thầu trúng'], ['mau', 'Màu chủ đạo', 'xanh lục đậm']];
const dienPrompt = o => { const g = (k, m) => o[k] && o[k].trim() ? o[k].trim() : `[điền ${m}]`; return `Hãy xây cho tôi một ứng dụng web tên "${g('ten', 'tên ứng dụng')}" để phân tích kết quả trúng thầu thuốc và vật tư y tế của các bệnh viện, trung tâm y tế công lập trên cả nước. Tôi không biết lập trình. Hãy nói bằng tiếng Việt, lời thường, và chỉ rõ bấm vào đâu mỗi khi tôi phải tự làm.

MỤC ĐÍCH
Tôi đã có nhiều tệp Excel kết quả trúng thầu tải từ cổng đấu thầu. Mỗi dòng là một mặt hàng trúng thầu. Ứng dụng phải giúp tôi trả lời nhanh:
- Hãng của tôi đang có bao nhiêu thị phần ở từng nhóm hàng, tăng hay giảm.
- Đối thủ bán ở đâu, qua nhà thầu nào, vừa giành hoặc vừa mất nơi nào.
- Bệnh viện nào mua nhiều nhất, đang dùng hãng nào, khi nào hết hợp đồng.
- Nhà thầu nào trúng nhiều nhất và thường đi cùng hãng nào.
Hãng của tôi: ${g('hang', 'hãng của mình')}
Hãng đối thủ: ${g('doithu', 'hãng đối thủ')}
Nhóm hàng cần theo dõi: ${g('nhom', 'nhóm hàng')}
Cột trong tệp của tôi: ${g('cot', 'tên các cột trong tệp Excel')}

BA PHẦN CỦA ỨNG DỤNG
1. Giao diện là trang tĩnh HTML, CSS, JavaScript trong kho GitHub này, chạy bằng GitHub Pages. Không dùng thư viện hay phông chữ tải từ trang khác lúc mở.
2. Máy chủ là một tệp Google Apps Script gắn với file Google Sheet, triển khai dạng ứng dụng web. Lưu bản gốc ở may-chu/Ma.gs.
3. Dữ liệu nằm trong Google Sheet và Google Drive của công ty. Kho GitHub công khai nên không được chứa dữ liệu thật, email hay khóa bí mật.

GOOGLE SHEET CÓ CÁC TAB
- Kết quả: mỗi mặt hàng một dòng, gồm mã dòng, ngày nạp, lĩnh vực, nhóm hàng, tên hàng hóa, quy cách, đơn vị tính, số lượng, đơn giá trúng thầu, hãng, hãng theo tệp gốc, xuất xứ, số lưu hành, nhà thầu trúng, mã nhà thầu, cơ sở y tế, tỉnh, mã gói thầu, hình thức, ngày có kết quả, số quyết định, thời gian hợp đồng, số nhà thầu dự, tệp nguồn.
- Nhóm hàng: từ khóa nhận vào và từ khóa loại ra của từng nhóm.
- Hãng: tên chuẩn, các cách viết khác, vai trò là Của tôi, Đối thủ hoặc để trống.
- Cơ sở y tế: tên chuẩn, các cách viết khác, tỉnh, loại hình.
- Người dùng: email, họ tên, vai trò, đang dùng, cách nhận email, tỉnh quan tâm.
- Theo dõi, Đối thủ (ghi chép nghiên cứu), Tên cột (các tên cột có thể gặp trong tệp tải về), Tệp đã nạp, Cấu hình, Nhật ký.
Mọi quy tắc xếp nhóm và gộp tên hãng nằm trên Google Sheet để tôi tự sửa, không viết cứng trong mã.

MÁY CHỦ PHẢI LÀM
- Có hàm caiDat chạy một lần: tạo đủ các tab, tạo thư mục Google Drive chứa tệp kết quả, tạo khóa bí mật trong Thuộc tính tập lệnh, thêm tôi làm quản trị, đặt lịch chạy.
- Mỗi giờ xem thư mục Drive và các thư mục con. Tệp mới thì đọc, tự tìm dòng tiêu đề, nhận cột theo tab Tên cột, đổi tỉnh cũ sang 34 tỉnh thành hiện nay, thống nhất tên hãng và bệnh viện, xếp nhóm hàng, bỏ dòng trùng rồi ghi vào tab Kết quả. Tệp lỗi thì ghi lý do vào tab Tệp đã nạp và làm tiếp tệp khác.
- Đóng gói mọi dòng thành một tệp nén để ứng dụng tải nhanh. Ứng dụng hỏi phiên bản trước, có bản mới mới tải.
- Đăng nhập bằng email có trong tab Người dùng và mã 6 số gửi qua email, mã dùng được 10 phút, sai 5 lần thì khóa mã. Mỗi máy nhớ đăng nhập 60 ngày. Bỏ tên khỏi danh sách thì mất quyền ngay ở lần mở kế tiếp.
- Khi ghi dữ liệu thì khóa file để hai người cùng ghi không mất dòng, mỗi lệnh ghi có mã riêng để gửi lại không bị trùng.
- Có menu "Kết quả thầu" trên Google Sheet: Nạp tệp mới ngay, Xếp lại nhóm hàng và tên hãng, Gửi thử bản tin cho tôi, Kiểm tra cài đặt.

CÁC MÀN HÌNH
1. Tổng quan: số gói, số mặt hàng, số cơ sở, số nhà thầu, số hãng kèm mức tăng giảm so với kỳ trước; biểu đồ theo tháng; thị phần hãng; top nhà thầu, top bệnh viện, top nhóm hàng; kết quả mới nhất; hợp đồng sắp hết hạn.
2. Thị phần của mình: đường thị phần 8 quý, bảng từng nhóm hàng (thị phần, thứ hạng, hãng dẫn đầu), nơi vừa giành được, nơi vừa mất, nơi đang dùng hãng khác sắp hết hợp đồng.
3. Đối thủ: chọn một hãng để so trực tiếp với tôi, nơi hãng đó bán, nhà thầu đi cùng, hợp đồng đang giữ, ghi chép nghiên cứu theo chủ đề Sản phẩm, Giá, Kênh bán, Hoạt động.
4. Sản phẩm, Cơ sở y tế, Nhà thầu, Hãng: danh sách sắp xếp và tìm được, bấm vào mở hồ sơ riêng. Hồ sơ bệnh viện cho biết từng nhóm hàng đang dùng hãng nào, trước đó dùng hãng nào, nhà thầu nào, ngày hết hạn.
5. Bản đồ 34 tỉnh thành, có Hoàng Sa và Trường Sa, tô đậm nhạt theo quy mô hoặc theo thị phần của tôi.
6. Sắp hết hạn: chia theo tháng, lọc 30, 60, 90, 180 ngày, tách hãng của tôi và hãng khác, thêm được vào lịch.
7. Tra cứu: gõ không dấu vẫn tìm được, chọn cột hiển thị, xuất Excel.
8. Đang theo dõi: bấm theo dõi bệnh viện, nhà thầu, hãng, nhóm hàng; có nút chép danh sách bệnh viện để thêm vào BOT tải hồ sơ thầu.
9. Thông báo và Cài đặt.
Bộ lọc chung cho mọi màn hình: thuốc hoặc vật tư, khoảng thời gian, nhóm hàng, tỉnh, cách đo theo mặt hàng, gói thầu hoặc số lượng. Chỉ hiện cách đo theo giá trị khi cột đơn giá có số.

GIAO DIỆN
- Màu chủ đạo ${g('mau', 'màu chủ đạo')}. Hãng của tôi luôn màu cam ở mọi biểu đồ, đối thủ đang so màu xanh lam, còn lại màu xám. Có nền sáng và nền tối.
- Máy tính có menu bên trái. Điện thoại có 5 nút ở đáy màn hình, bảng dài đổi thành danh sách thẻ, không phải kéo ngang.
- Chữ dễ đọc, câu ngắn, không dùng từ kỹ thuật, không dùng biểu tượng cảm xúc. Biểu đồ có số ngay trên thanh, rê chuột hoặc chạm vào thì hiện chi tiết.
- Mở lần sau phải hiện dữ liệu ngay từ bản lưu trên máy, rồi mới tải bản mới phía sau. Mất mạng vẫn xem được.

CÀI NHƯ ỨNG DỤNG
Làm đủ để cài được trên iPhone, Android và máy tính: tệp khai báo ứng dụng, biểu tượng, chạy khi mất mạng. Trong ứng dụng có nút "Cài ứng dụng". Trình duyệt hỗ trợ thì bấm là cài, iPhone thì hiện hướng dẫn từng bước.

THÔNG BÁO VÀ EMAIL
- Trong ứng dụng: chuông báo số kết quả mới, đánh dấu nơi đang theo dõi, hãng của tôi, đối thủ, và trường hợp bệnh viện đổi từ hãng này sang hãng khác.
- Email ngay khi có dữ liệu mới, gửi cho người chọn "Khi có kết quả mới", đầu thư là nơi người đó đang theo dõi.
- Bản tin 7 giờ sáng thứ Hai: kết quả trong tuần, nhà thầu trúng nhiều, hợp đồng sắp hết hạn trong 90 ngày. Không có gì mới thì không gửi.
- Mỗi người tự chọn cách nhận trong phần Cài đặt.

CÁCH LÀM
1. Trước khi viết mã, hỏi tôi tối đa 5 câu nếu còn thiếu thông tin, rồi tóm tắt kế hoạch để tôi đồng ý.
2. Làm bản dùng thử chạy bằng dữ liệu bịa trước, tên bệnh viện, công ty, hãng đều không có thật. Mở bằng trình duyệt, chụp ảnh từng màn hình ở máy tính và điện thoại cho tôi xem.
3. Tôi đồng ý giao diện thì mới viết máy chủ. Tự kiểm thử máy chủ bằng bộ giả lập trước khi giao.
4. Tạo tệp Google Sheet mẫu có sẵn tab và tiêu đề cột để tôi nhập vào Google Sheet.
5. Hướng dẫn tôi từng bước: đưa bảng mẫu lên Google Sheet, dán mã Apps Script, triển khai, dán địa chỉ máy chủ, bật GitHub Pages, cài lên điện thoại.
6. Ghi lại cấu trúc và các quy tắc vào tệp CLAUDE.md để lần sau tôi quay lại, chỉ cần nói điều muốn sửa.`; };

/* PROMPT CẢI TIẾN: [nhóm, tên, prompt] */
const MAU_PROMPT = [
  ['Màn hình', 'Thêm một màn hình', 'Thêm màn hình "So sánh hai bệnh viện". Tôi chọn hai bệnh viện, màn hình hiện song song từng nhóm hàng đang dùng hãng nào, qua nhà thầu nào, còn bao nhiêu ngày hết hợp đồng. Dùng lại kiểu bảng và màu đang có. Xong thì chụp ảnh máy tính và điện thoại cho tôi xem trước khi gộp.'],
  ['Màn hình', 'Đổi cách hiển thị', 'Ở màn hình [tên màn hình], tôi thấy [điều chưa vừa ý, ví dụ chữ nhỏ, khó tìm nút lọc]. Hãy đề xuất hai cách sửa kèm ảnh, tôi chọn một cách rồi mới làm.'],
  ['Màn hình', 'Thêm biểu đồ giá', 'Tab Kết quả đã có số ở cột Đơn giá trúng thầu. Trong hồ sơ sản phẩm, thêm khối cho biết đơn giá thấp nhất, trung vị và cao nhất của từng hãng trong 12 tháng gần đây, tách theo quy cách và đơn vị tính. Không so các quy cách khác nhau với nhau.'],
  ['Dữ liệu', 'Đọc thêm loại tệp mới', 'Tôi có một loại tệp mới, dòng tiêu đề gồm các cột [chép tên cột vào đây]. Hãy kiểm tra máy chủ đã đọc được chưa. Nếu chỉ thiếu tên cột thì chỉ tôi thêm gì vào tab Tên cột, không sửa mã khi chưa cần.'],
  ['Dữ liệu', 'Rà tên hãng và nhóm hàng', 'Dưới đây là các dòng đang nằm ở mục Chưa xếp nhóm hoặc chưa rõ hãng [dán các dòng từ Google Sheet]. Hãy đề xuất từ khóa thêm vào tab Nhóm hàng và cách viết thêm vào tab Hãng, trình bày thành bảng để tôi chép sang Google Sheet.'],
  ['Dữ liệu', 'Cho BOT đọc danh sách theo dõi', 'BOT Hồ sơ thầu của tôi đang chọn bệnh viện bằng tay. Hãy đọc mã BOT ở thư mục [tên thư mục] và thêm cách lấy danh sách bệnh viện từ tab Theo dõi của Google Sheet này, mỗi sáng tự cập nhật trước khi tra cứu.'],
  ['Thông báo', 'Đổi nội dung bản tin', 'Trong bản tin sáng thứ Hai, thêm mục "Đối thủ trúng trong tuần" gồm bệnh viện, nhóm hàng, nhà thầu. Đặt ngay sau phần kết quả trong tuần. Tối đa 10 dòng, còn lại ghi số lượng và nút mở ứng dụng.'],
  ['Thông báo', 'Nhắc trước khi hết hợp đồng', 'Mỗi sáng, nếu có hợp đồng của hãng tôi còn đúng 90, 60 hoặc 30 ngày thì gửi email cho người có tỉnh quan tâm trùng với tỉnh của bệnh viện. Ngày nào không có thì không gửi.'],
  ['Đối thủ', 'Tìm hiểu một đối thủ', 'Hãy tìm hiểu hãng [tên hãng] trong nhóm hàng [tên nhóm] từ các nguồn công khai là trang chính thức của hãng, danh mục công bố thiết bị y tế và kết quả đấu thầu. Lập bảng gồm sản phẩm, quy cách, điểm khác biệt, nhà phân phối. Mỗi dòng ghi rõ nguồn, không tìm thấy thì để trống, không suy đoán. Trình bày theo các cột của tab Đối thủ để tôi chép vào.'],
  ['Đối thủ', 'Phân tích trước một cuộc thầu', 'Dưới đây là lịch sử mua nhóm hàng [tên nhóm] của [tên bệnh viện], xuất từ màn hình Tra cứu [dán dữ liệu]. Hãy cho biết bệnh viện thường chia lô thế nào, hãng nào trúng nhiều, nhà thầu nào quen thuộc và tôi cần chuẩn bị gì trước lần thầu kế tiếp.'],
  ['Vận hành', 'Nối máy chủ tự động', 'Tôi không muốn dán lại mã Apps Script mỗi lần sửa. Hãy đọc mục Nối máy chủ tự động trong CLAUDE.md, hướng dẫn tôi từng bước tạo ba khóa trong GitHub Secrets, rồi bật GitHub Actions để mỗi lần gộp vào main thì mã máy chủ tự cập nhật. Không yêu cầu tôi dán khóa vào cuộc trò chuyện.'],
  ['Vận hành', 'Báo lỗi', 'Khi tôi [việc đã làm] thì thấy [điều xảy ra, dán nguyên câu báo lỗi hoặc gửi ảnh chụp]. Tôi mong đợi [điều đáng lẽ xảy ra]. Hãy tìm nguyên nhân, giải thích ngắn gọn rồi sửa, thử lại đúng tình huống đó trước khi báo xong.']
];
