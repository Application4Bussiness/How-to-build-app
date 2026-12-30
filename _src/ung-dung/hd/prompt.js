/* PROMPT ĐẦY ĐỦ: đưa cho Claude Code để xây cả ứng dụng từ đầu. o = các ô người đọc điền. */
const O_DIEN = [
  ['ten', 'Tên ứng dụng', 'Kết quả thầu'], ['hang', 'Hãng của mình', 'Hừng Đông'], ['doithu', 'Hãng đối thủ', 'Byulpharm, Indravane'],
  ['nhom', 'Sản phẩm cần theo dõi', 'ceftriaxon, meropenem, vancomycin'], ['npp', 'Nhà phân phối của mình', 'Công ty Cổ phần Dược Núi Xanh'], ['mau', 'Màu chủ đạo', 'xanh navy']];
const dienPrompt = o => { const g = (k, m) => o[k] && o[k].trim() ? o[k].trim() : `[điền ${m}]`; return `Hãy xây cho tôi một ứng dụng web tên "${g('ten', 'tên ứng dụng')}" để phân tích kết quả trúng thầu của các bệnh viện, trung tâm y tế công lập trên cả nước. Tôi không biết lập trình. Hãy nói bằng tiếng Việt, lời thường, và chỉ rõ bấm vào đâu mỗi khi tôi phải tự làm.

Trong kho có tệp giao-dien-mau.html. Hãy mở tệp này bằng trình duyệt, bấm thử từng màn hình ở máy tính và điện thoại, rồi làm giao diện theo cách trình bày đó.

MỤC ĐÍCH
Tôi đã có nhiều tệp Excel kết quả trúng thầu và danh sách gói thầu tải từ cổng đấu thầu. Mỗi dòng là một mặt hàng. Mở ứng dụng là tôi biết ngay:
- Các bệnh viện mua bao nhiêu mỗi năm, hãng của tôi đang cung cấp bao nhiêu, phần còn lại nằm ở đâu.
- Bệnh viện nào sắp hết hợp đồng, gói nào đang mời thầu mà nhà phân phối của tôi chưa dự.
- Đối thủ bán ở đâu, qua nhà thầu nào, giá bao nhiêu, thị phần tăng hay giảm.
- Mỗi bệnh viện đang dùng thuốc của hãng nào, đơn giá bao nhiêu, khi nào hết hợp đồng.
Hãng của tôi: ${g('hang', 'hãng của mình')}
Hãng đối thủ: ${g('doithu', 'hãng đối thủ')}
Sản phẩm cần theo dõi: ${g('nhom', 'tên sản phẩm')}
Nhà phân phối của tôi: ${g('npp', 'tên nhà phân phối')}

BA PHẦN CỦA ỨNG DỤNG
1. Giao diện là trang tĩnh HTML, CSS, JavaScript trong kho GitHub này, chạy bằng GitHub Pages. Không dùng thư viện hay phông chữ tải từ trang khác lúc mở.
2. Máy chủ là một tệp Google Apps Script gắn với file Google Sheet, triển khai dạng ứng dụng web. Lưu bản gốc ở may-chu/Ma.gs.
3. Dữ liệu nằm trong Google Sheet và Google Drive của công ty. Kho GitHub công khai nên không được chứa dữ liệu thật, email hay khóa bí mật.

GOOGLE SHEET CÓ CÁC TAB
- Kết quả: mỗi mặt hàng trúng thầu một dòng, gồm mã dòng, ngày nạp, nhóm lớn, nhóm hàng, tên hàng hóa, quy cách và hàm lượng, đơn vị tính, số lượng, đơn giá trúng thầu, hãng, hãng theo tệp gốc, xuất xứ, số đăng ký, nhà thầu trúng, mã nhà thầu, cơ sở y tế, tỉnh, mã gói thầu, hình thức, ngày có kết quả, số quyết định, thời gian hợp đồng, số nhà thầu dự, tệp nguồn.
- Gói thầu: mỗi mặt hàng trong một gói một dòng, gồm mã kế hoạch, mã gói thầu, tên gói, cơ sở y tế, tỉnh, ngày đăng, thời điểm đóng thầu, giá gói thầu, tên hàng hóa, quy cách, số lượng, đơn giá kế hoạch, nhà thầu tham dự, liên kết hồ sơ.
- Nhóm hàng: từ khóa nhận vào, từ khóa loại ra và hình vẽ của từng sản phẩm.
- Hãng: tên chuẩn, các cách viết khác, vai trò là Của tôi, Đối thủ hoặc để trống, nước, liên kết logo.
- Cơ sở y tế: tên chuẩn, các cách viết khác, tỉnh, loại hình.
- Người dùng: email, họ tên, vai trò, đang dùng, cách nhận email, tỉnh quan tâm.
- Theo dõi, Đối thủ (ghi chép nghiên cứu), Tên cột (các tên cột có thể gặp trong tệp tải về), Tệp đã nạp, Cấu hình (trong đó có nhà phân phối của tôi và tỷ giá), Nhật ký.
Mọi quy tắc xếp nhóm và gộp tên hãng nằm trên Google Sheet để tôi tự sửa, không viết cứng trong mã.

CÁCH TÍNH
- Dung lượng của một sản phẩm tại một bệnh viện là giá trị hợp đồng mới nhất, quy ra một năm.
- Mỗi sản phẩm tại mỗi bệnh viện chỉ thuộc một trong năm phần: hãng của tôi đang cung cấp, hãng khác cung cấp, nhà phân phối của tôi đang dự gói mới, có gói mới nhưng chưa thấy nhà phân phối của tôi dự, hợp đồng đã hết mà chưa có gói mới. Năm phần cộng lại đúng 100%.
- Hợp đồng hết quá hai năm mà không có gói mới thì không tính.
- Dòng chưa có đơn giá thì không cộng vào tổng, ghi riêng ở mục Chưa tính vào tổng.
- Thị phần của một hãng là giá trị trúng thầu của hãng đó chia cho tổng giá trị trúng thầu trong cùng khoảng thời gian, cùng sản phẩm, cùng địa bàn.

MÁY CHỦ PHẢI LÀM
- Có hàm caiDat chạy một lần: tạo đủ các tab, tạo thư mục Google Drive chứa tệp tải về, tạo khóa bí mật trong Thuộc tính tập lệnh, thêm tôi làm quản trị, đặt lịch chạy.
- Mỗi giờ xem thư mục Drive và các thư mục con. Tệp mới thì đọc, tự tìm dòng tiêu đề, nhận cột theo tab Tên cột, tự biết là tệp kết quả hay tệp gói thầu, đổi tỉnh cũ sang 34 tỉnh thành hiện nay, thống nhất tên hãng và bệnh viện, xếp nhóm hàng, bỏ dòng trùng rồi ghi vào đúng tab. Tệp lỗi thì ghi lý do vào tab Tệp đã nạp và làm tiếp tệp khác.
- Đóng gói mọi dòng thành một tệp nén để ứng dụng tải nhanh. Ứng dụng hỏi phiên bản trước, có bản mới mới tải.
- Đăng nhập bằng email có trong tab Người dùng và mã 6 số gửi qua email, mã dùng được 10 phút, sai 5 lần thì khóa mã. Mỗi máy nhớ đăng nhập 60 ngày. Bỏ tên khỏi danh sách thì mất quyền ngay ở lần mở kế tiếp.
- Khi ghi dữ liệu thì khóa file để hai người cùng ghi không mất dòng, mỗi lệnh ghi có mã riêng để gửi lại không bị trùng.
- Có menu "Kết quả thầu" trên Google Sheet: Nạp tệp mới ngay, Xếp lại nhóm hàng và tên hãng, Đóng gói cho ứng dụng, Gửi thử bản tin cho tôi, Kiểm tra cài đặt.

CÁC MÀN HÌNH
1. Tổng quan. Trên cùng là dung lượng thị trường, phần hãng tôi đang cung cấp và phần còn lại, bên dưới là một thanh chia năm màu. Bấm vào màu nào thì mở danh sách bệnh viện của phần đó. Tiếp theo là thị phần từng sản phẩm của hãng tôi cạnh đối thủ lớn nhất, bảng xếp hạng các hãng, việc cần làm trong tuần, dung lượng theo tỉnh.
2. Bản đồ thầu. Bên trái là khách hàng cần follow, việc gần hạn nhất nằm trên cùng, đổi được sang kết quả trúng thầu. Ở giữa là thẻ chi tiết. Bên phải là bản đồ 34 tỉnh thành có Hoàng Sa và Trường Sa, tô đậm nhạt theo số khách hàng cần follow, dung lượng hoặc thị phần. Bấm một tỉnh thì cả màn hình lọc theo tỉnh đó.
3. Gói thầu. Bốn ô trên cùng là bốn bước Kế hoạch, Đang mời thầu, Chờ kết quả, Có kết quả. Thẻ gói thầu có thời hạn, giá trị kế hoạch, hàng trong hồ sơ, nhà thầu tham dự, lịch sử mua của bệnh viện đó.
4. Đối thủ. Danh sách hãng xếp theo thị phần, thẻ của mỗi hãng so với hãng tôi qua các năm, từng sản phẩm, giá trúng bình quân, hợp đồng sắp hết hạn, nhà thầu đang bán, ghi chép nghiên cứu.
5. Theo dõi. Mọi bệnh viện, gói thầu, hãng, nhà thầu đã bấm ngôi sao. Có nút chép danh sách bệnh viện để thêm vào BOT tải hồ sơ thầu.
6. Thêm. Nhà thầu, địa bàn, hợp đồng của hãng tôi theo tháng hết hạn, tra cứu gõ không dấu kèm tải Excel, phân tích từng sản phẩm, cài đặt.
Thẻ bệnh viện cho biết từng sản phẩm đang dùng hãng nào, qua nhà thầu nào, số lượng, đơn giá, tháng hết hạn và có nút thêm ngày nhắc vào lịch. Thẻ sản phẩm có năm mục Tổng quan, Thị phần, Nơi dùng, Kết quả, Gói thầu.
Thanh trên cùng có ô tìm kiếm, nhóm hàng lớn, tỉnh, đổi giữa USD và VNĐ, tải Excel, chuông. Đổi ở đây thì mọi màn hình đổi theo.

GIAO DIỆN
- Màu chủ đạo ${g('mau', 'màu chủ đạo')}. Năm phần của thị trường dùng cùng năm màu ở mọi màn hình: vàng là hãng của tôi, xám là hãng khác, xanh dương là nhà phân phối đang dự, đỏ là chưa thấy nhà phân phối dự, xanh xám là hợp đồng đã hết.
- Mỗi sản phẩm có hình vẽ nhỏ, mỗi hãng có logo, đặt cạnh tên ở mọi danh sách.
- Máy tính: thanh màn hình bên trái, bấm vào dòng nào thì thẻ chi tiết hiện ngay bên phải, không rời danh sách. Điện thoại: thanh màn hình ở đáy, thẻ chi tiết phủ kín màn hình, không phải kéo ngang.
- Chữ dễ đọc, tiêu đề là cụm từ ngắn, số lớn, chi tiết ở dòng nhỏ bên dưới. Tiền viết gọn như $585K, $1,2M, 350 tr. Thời hạn viết như Còn hạn 16 tháng, Quá hạn 41 ngày, Đóng thầu sau 9 ngày. Không dùng từ kỹ thuật, không dùng biểu tượng cảm xúc.
- Mở lần sau phải hiện dữ liệu ngay từ bản lưu trên máy, rồi mới tải bản mới phía sau. Mất mạng vẫn xem được.

CÀI NHƯ ỨNG DỤNG
Làm đủ để cài được trên iPhone, Android và máy tính: tệp khai báo ứng dụng, biểu tượng, chạy khi mất mạng. Trong mục Thêm có nút "Cài ứng dụng". Trình duyệt hỗ trợ thì bấm là cài, iPhone thì hiện hướng dẫn từng bước.

THÔNG BÁO VÀ EMAIL
- Trong ứng dụng: chuông báo số kết quả mới, ghi rõ nơi đang theo dõi và gói có hãng tôi trúng.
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
  ['Màn hình', 'Thêm một màn hình', 'Trong mục Thêm, thêm màn hình "So sánh hai bệnh viện". Tôi chọn hai bệnh viện, màn hình hiện song song từng sản phẩm đang dùng hãng nào, qua nhà thầu nào, đơn giá bao nhiêu, còn bao nhiêu ngày hết hợp đồng. Dùng lại kiểu bảng và màu đang có. Xong thì chụp ảnh máy tính và điện thoại cho tôi xem trước khi gộp.'],
  ['Màn hình', 'Đổi cách hiển thị', 'Ở màn hình [tên màn hình], tôi thấy [điều chưa vừa ý, ví dụ chữ nhỏ, khó tìm nút lọc]. Hãy đề xuất hai cách sửa kèm ảnh, tôi chọn một cách rồi mới làm.'],
  ['Màn hình', 'Thêm biểu đồ giá', 'Trong thẻ sản phẩm, thêm khối cho biết đơn giá trúng thấp nhất, trung vị và cao nhất của từng hãng trong 12 tháng qua, tách theo quy cách và đơn vị tính. Không so các quy cách khác nhau với nhau.'],
  ['Dữ liệu', 'Đọc thêm loại tệp mới', 'Tôi có một loại tệp mới, dòng tiêu đề gồm các cột [chép tên cột vào đây]. Hãy kiểm tra máy chủ đã đọc được chưa. Nếu chỉ thiếu tên cột thì chỉ tôi thêm gì vào tab Tên cột, không sửa mã khi chưa cần.'],
  ['Dữ liệu', 'Rà tên hãng và nhóm hàng', 'Dưới đây là các dòng đang nằm ở mục Chưa xếp nhóm hoặc chưa rõ hãng [dán các dòng từ Google Sheet]. Hãy đề xuất từ khóa thêm vào tab Nhóm hàng và cách viết thêm vào tab Hãng, trình bày thành bảng để tôi chép sang Google Sheet.'],
  ['Dữ liệu', 'Cho BOT đọc danh sách theo dõi', 'BOT Hồ sơ thầu của tôi đang chọn bệnh viện bằng tay. Hãy đọc mã BOT ở thư mục [tên thư mục] và thêm cách lấy danh sách bệnh viện từ tab Theo dõi của Google Sheet này, mỗi sáng tự cập nhật trước khi tra cứu.'],
  ['Thông báo', 'Đổi nội dung bản tin', 'Trong bản tin sáng thứ Hai, thêm mục "Đối thủ trúng trong tuần" gồm bệnh viện, sản phẩm, nhà thầu. Đặt ngay sau phần kết quả trong tuần. Tối đa 10 dòng, còn lại ghi số lượng và nút mở ứng dụng.'],
  ['Thông báo', 'Nhắc gói sắp đóng thầu', 'Mỗi sáng, nếu có gói thầu còn đúng 7, 3 hoặc 1 ngày là đóng thầu mà cột Nhà thầu tham dự chưa có nhà phân phối của tôi, thì gửi email cho người có tỉnh quan tâm trùng với tỉnh của bệnh viện. Ngày nào không có thì không gửi.'],
  ['Đối thủ', 'Tìm hiểu một đối thủ', 'Hãy tìm hiểu hãng [tên hãng] với sản phẩm [tên sản phẩm] từ các nguồn công khai là trang chính thức của hãng, danh mục thuốc được cấp số đăng ký và kết quả đấu thầu. Lập bảng gồm sản phẩm, hàm lượng, quy cách, điểm khác biệt, nhà phân phối. Mỗi dòng ghi rõ nguồn, không tìm thấy thì để trống, không suy đoán. Trình bày theo các cột của tab Đối thủ để tôi chép vào.'],
  ['Đối thủ', 'Phân tích trước một cuộc thầu', 'Dưới đây là lịch sử mua sản phẩm [tên sản phẩm] của [tên bệnh viện], tải từ màn hình Tra cứu [dán dữ liệu]. Hãy cho biết bệnh viện thường chia lô thế nào, hãng nào trúng nhiều, nhà thầu nào quen thuộc và tôi cần chuẩn bị gì trước lần thầu kế tiếp.'],
  ['Vận hành', 'Nối máy chủ tự động', 'Tôi không muốn dán lại mã Apps Script mỗi lần sửa. Hãy đọc mục Nối máy chủ tự động trong CLAUDE.md, hướng dẫn tôi từng bước tạo ba khóa trong GitHub Secrets, rồi bật GitHub Actions để mỗi lần gộp vào main thì mã máy chủ tự cập nhật. Không yêu cầu tôi dán khóa vào cuộc trò chuyện.'],
  ['Vận hành', 'Báo lỗi', 'Khi tôi [việc đã làm] thì thấy [điều xảy ra, dán nguyên câu báo lỗi hoặc gửi ảnh chụp]. Tôi mong đợi [điều đáng lẽ xảy ra]. Hãy tìm nguyên nhân, giải thích ngắn gọn rồi sửa, thử lại đúng tình huống đó trước khi báo xong.']
];
