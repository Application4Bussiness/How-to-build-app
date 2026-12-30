/* PROMPT ĐẦY ĐỦ: đưa cho Claude Code để xây cả ứng dụng từ đầu. o = các ô người đọc điền. */
const O_DIEN = [
  ['ten', 'Tên ứng dụng', 'Kết quả thầu'], ['hang', 'Hãng của mình', 'Hừng Đông'], ['doithu', 'Hãng đối thủ', 'Byulpharm, Indravane'],
  ['nhom', 'Thuốc cần theo dõi', 'kháng sinh (ceftriaxon, meropenem), tim mạch (atorvastatin)'], ['npp', 'Nhà phân phối của mình', 'Công ty Cổ phần Dược Núi Xanh'], ['mau', 'Màu chủ đạo', 'xanh navy']];
const dienPrompt = o => { const g = (k, m) => o[k] && o[k].trim() ? o[k].trim() : `[điền ${m}]`; return `Hãy xây cho tôi một ứng dụng web tên "${g('ten', 'tên ứng dụng')}" để phân tích kết quả trúng thầu của các bệnh viện, trung tâm y tế công lập trên cả nước. Tôi không biết lập trình. Hãy nói bằng tiếng Việt, lời thường, và chỉ rõ bấm vào đâu mỗi khi tôi phải tự làm.

Trong kho có tệp giao-dien-mau.html. Hãy mở tệp này bằng trình duyệt, bấm thử từng màn hình ở máy tính và điện thoại, rồi làm giao diện theo cách trình bày đó.

MỤC ĐÍCH
Tôi đã có nhiều tệp Excel kết quả trúng thầu và danh sách gói thầu tải từ cổng đấu thầu. Mỗi dòng là một thuốc. Mở ứng dụng là tôi biết ngay:
- Các bệnh viện mua bao nhiêu mỗi năm, hãng của tôi đang cung cấp bao nhiêu, phần còn lại nằm ở đâu.
- Bệnh viện nào sắp hết hợp đồng, gói nào đang mời thầu mà nhà phân phối của tôi chưa dự.
- Đối thủ bán ở đâu, qua nhà thầu nào, giá bao nhiêu, thị phần tăng hay giảm.
- Mỗi bệnh viện đang dùng thuốc của hãng nào, đơn giá bao nhiêu, khi nào hết hợp đồng.
Hãng của tôi: ${g('hang', 'hãng của mình')}
Hãng đối thủ: ${g('doithu', 'hãng đối thủ')}
Thuốc cần theo dõi: ${g('nhom', 'nhóm điều trị và hoạt chất')}
Nhà phân phối của tôi: ${g('npp', 'tên nhà phân phối')}

BA PHẦN CỦA ỨNG DỤNG
1. Giao diện là trang tĩnh HTML, CSS, JavaScript trong kho GitHub này, chạy bằng GitHub Pages. Không dùng thư viện hay phông chữ tải từ trang khác lúc mở.
2. Máy chủ là một tệp Google Apps Script gắn với file Google Sheet, triển khai dạng ứng dụng web. Lưu bản gốc ở may-chu/Ma.gs.
3. Dữ liệu nằm trong Google Sheet và Google Drive của công ty. Kho GitHub công khai nên không được chứa dữ liệu thật, email hay khóa bí mật.

PHÂN LOẠI THUỐC
- Xếp theo ba cấp: nhóm điều trị (kháng sinh, tim mạch, đái tháo đường…), phân nhóm (cephalosporin, statin, insulin…), hoạt chất ở một dạng bào chế (ceftriaxon bột pha tiêm). Dưới mỗi hoạt chất là tên thuốc của từng hãng. Dạng bào chế là bộ lọc thêm, không phải cấp phân loại chính.
- Loại thuốc gồm generic và biệt dược gốc. Bệnh viện công mời thầu hai loại ở hai gói khác nhau. Gói generic chia Nhóm 1 đến Nhóm 5 theo tiêu chí kỹ thuật, hồ sơ ghi tên hoạt chất. Gói biệt dược gốc không chia nhóm, hồ sơ ghi tên thuốc kèm cụm "hoặc tương đương điều trị".
- Căn cứ là Thông tư 40/2025/TT-BYT. Trước khi viết mã, hãy kiểm tra xem đã có văn bản thay thế chưa, nếu có thì cho tôi biết điểm nào thay đổi.
- Không dùng chữ "nhóm thuốc" cho nhóm điều trị, vì trong hồ sơ thầu chữ này chỉ Nhóm 1 đến Nhóm 5.
- Đơn giá chỉ so trong cùng hoạt chất, cùng hàm lượng, cùng nhóm thầu.

GOOGLE SHEET CÓ CÁC TAB
- Kết quả: mỗi thuốc trúng thầu một dòng, gồm mã dòng, ngày nạp, nhóm điều trị, phân nhóm, hoạt chất, dạng bào chế, loại thuốc, nhóm thầu, tên thuốc, nồng độ và hàm lượng, đơn vị tính, số lượng, đơn giá trúng thầu, hãng, hãng theo tệp gốc, nước sản xuất, số đăng ký, nhà thầu trúng, mã nhà thầu, cơ sở y tế, tỉnh, mã gói thầu, hình thức, ngày có kết quả, số quyết định, thời gian hợp đồng, số nhà thầu dự, tệp nguồn.
- Gói thầu: mỗi thuốc trong một gói một dòng, gồm mã kế hoạch, mã gói thầu, tên gói, cơ sở y tế, tỉnh, ngày đăng, thời điểm đóng thầu, giá gói thầu, nhóm điều trị, phân nhóm, hoạt chất, dạng bào chế, loại thuốc, nhóm thầu, tên trong hồ sơ, hàm lượng, số lượng, đơn giá kế hoạch, nhà thầu tham dự, liên kết hồ sơ.
- Hoạt chất: danh mục cần theo dõi, mỗi dòng gồm nhóm điều trị, phân nhóm, thế hệ nếu có, hoạt chất, dạng bào chế, từ khóa nhận vào, từ khóa loại ra và hình vẽ.
- Hãng: tên chuẩn, các cách viết khác, vai trò là Của tôi, Đối thủ hoặc để trống, nước, liên kết logo.
- Cơ sở y tế: tên chuẩn, các cách viết khác, tỉnh, loại hình.
- Người dùng: email, họ tên, vai trò, đang dùng, cách nhận email, tỉnh quan tâm.
- Theo dõi, Đối thủ (ghi chép nghiên cứu), Tên cột (các tên cột có thể gặp trong tệp tải về), Tệp đã nạp, Cấu hình (trong đó có nhà phân phối của tôi và tỷ giá), Nhật ký.
Mọi quy tắc xếp hoạt chất và gộp tên hãng nằm trên Google Sheet để tôi tự sửa, không viết cứng trong mã.

CÁCH TÍNH
- Dung lượng của một hoạt chất tại một bệnh viện là giá trị hợp đồng mới nhất, quy ra một năm. Phần mua ở gói generic và phần mua ở gói biệt dược gốc tính riêng.
- Mỗi hoạt chất, mỗi loại thuốc tại mỗi bệnh viện chỉ thuộc một trong năm phần: hãng của tôi đang cung cấp, hãng khác cung cấp, nhà phân phối của tôi đang dự gói mới, có gói mới nhưng chưa thấy nhà phân phối của tôi dự, hợp đồng đã hết mà chưa có gói mới. Năm phần cộng lại đúng 100%.
- Hợp đồng hết quá hai năm mà không có gói mới thì không tính.
- Dòng chưa có đơn giá thì không cộng vào tổng, ghi riêng ở mục Chưa tính vào tổng.
- Thị phần của một hãng là giá trị trúng thầu của hãng đó chia cho tổng giá trị trúng thầu trong cùng khoảng thời gian, cùng phạm vi thuốc, cùng địa bàn.

MÁY CHỦ PHẢI LÀM
- Có hàm caiDat chạy một lần: tạo đủ các tab, tạo thư mục Google Drive chứa tệp tải về, tạo khóa bí mật trong Thuộc tính tập lệnh, thêm tôi làm quản trị, đặt lịch chạy.
- Mỗi giờ xem thư mục Drive và các thư mục con. Tệp mới thì đọc, tự tìm dòng tiêu đề, nhận cột theo tab Tên cột, tự biết là tệp kết quả hay tệp gói thầu, đổi tỉnh cũ sang 34 tỉnh thành hiện nay, thống nhất tên hãng và bệnh viện, xếp hoạt chất theo từ khóa, đọc loại thuốc và nhóm thầu từ cột Nhóm thuốc hoặc tên gói thầu, bỏ dòng trùng rồi ghi vào đúng tab. Tệp lỗi thì ghi lý do vào tab Tệp đã nạp và làm tiếp tệp khác.
- Đóng gói mọi dòng thành một tệp nén để ứng dụng tải nhanh. Ứng dụng hỏi phiên bản trước, có bản mới mới tải.
- Đăng nhập bằng email có trong tab Người dùng và mã 6 số gửi qua email, mã dùng được 10 phút, sai 5 lần thì khóa mã. Mỗi máy nhớ đăng nhập 60 ngày. Bỏ tên khỏi danh sách thì mất quyền ngay ở lần mở kế tiếp.
- Khi ghi dữ liệu thì khóa file để hai người cùng ghi không mất dòng, mỗi lệnh ghi có mã riêng để gửi lại không bị trùng.
- Có menu "Kết quả thầu" trên Google Sheet: Nạp tệp mới ngay, Xếp lại hoạt chất và tên hãng, Đóng gói cho ứng dụng, Gửi thử bản tin cho tôi, Kiểm tra cài đặt.

CÁC MÀN HÌNH
Ngay dưới thanh trên cùng, mọi màn hình có chung bộ lọc. Hàng đầu là các tab nhóm điều trị, có hình nhỏ. Hàng dưới gồm nút Tất cả, Generic, Biệt dược gốc, ô Dạng bào chế, rồi các phân nhóm của tab đang chọn. Chọn một phân nhóm thì hiện các hoạt chất.
1. Tổng quan. Trên cùng là dung lượng thị trường, phần hãng tôi đang cung cấp và phần còn lại, bên dưới là một thanh chia năm màu. Bấm vào màu nào thì mở danh sách bệnh viện của phần đó. Tiếp theo là thị phần của hãng tôi cạnh đối thủ lớn nhất ở từng nhóm điều trị, chọn sâu hơn thì so từng phân nhóm rồi từng hoạt chất. Sau đó là bảng xếp hạng các hãng, việc cần làm trong tuần, dung lượng theo tỉnh, thị phần theo generic Nhóm 1 đến 5 và biệt dược gốc.
2. Bản đồ thầu. Bên trái là khách hàng cần follow, việc gần hạn nhất nằm trên cùng, đổi được sang kết quả trúng thầu. Ở giữa là thẻ chi tiết. Bên phải là bản đồ 34 tỉnh thành có Hoàng Sa và Trường Sa, tô đậm nhạt theo số khách hàng cần follow, dung lượng hoặc thị phần. Bấm một tỉnh thì cả màn hình lọc theo tỉnh đó.
3. Gói thầu. Bốn ô trên cùng là bốn bước Kế hoạch, Đang mời thầu, Chờ kết quả, Có kết quả. Thẻ gói thầu có thời hạn, giá trị kế hoạch, thuốc trong hồ sơ xếp theo nhóm điều trị, nhà thầu tham dự, lịch sử mua của bệnh viện đó.
4. Đối thủ. Danh sách hãng xếp theo thị phần, thẻ của mỗi hãng so với hãng tôi qua các năm, từng nhóm điều trị, từng nhóm thầu, giá trúng bình quân, hợp đồng sắp hết hạn, nhà thầu đang bán, ghi chép nghiên cứu.
5. Theo dõi. Mọi bệnh viện, gói thầu, hãng, nhà thầu đã bấm ngôi sao. Có nút chép danh sách bệnh viện để thêm vào BOT tải hồ sơ thầu.
6. Thêm. Nhà thầu, địa bàn, hợp đồng của hãng tôi theo tháng hết hạn, tra cứu gõ không dấu kèm tải Excel, danh mục thuốc, cài đặt.
Thẻ bệnh viện xếp thuốc theo nhóm điều trị, cho biết từng hoạt chất đang dùng tên thuốc nào, của hãng nào, qua nhà thầu nào, số lượng, đơn giá, tháng hết hạn và có nút thêm ngày nhắc vào lịch. Thẻ hoạt chất có các mục Tổng quan, Tên thuốc xếp theo nhóm thầu, Thị phần, Nơi dùng, Kết quả, Gói thầu.
Thanh trên cùng có ô tìm kiếm, tỉnh, đổi giữa USD và VNĐ, tải Excel, chuông. Đổi ở đây thì mọi màn hình đổi theo.

GIAO DIỆN
- Màu chủ đạo ${g('mau', 'màu chủ đạo')}. Năm phần của thị trường dùng cùng năm màu ở mọi màn hình: vàng là hãng của tôi, xám là hãng khác, xanh dương là nhà phân phối đang dự, đỏ là chưa thấy nhà phân phối dự, xanh xám là hợp đồng đã hết.
- Mỗi hoạt chất có hình vẽ nhỏ theo dạng bào chế (lọ, ống, vỉ, nang, bút, bình xịt), mỗi hãng có logo, đặt cạnh tên ở mọi danh sách.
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
2. Làm bản dùng thử chạy bằng dữ liệu bịa trước, tên bệnh viện, công ty, hãng, tên thuốc đều không có thật. Mở bằng trình duyệt, chụp ảnh từng màn hình ở máy tính và điện thoại cho tôi xem.
3. Tôi đồng ý giao diện thì mới viết máy chủ. Tự kiểm thử máy chủ bằng bộ giả lập trước khi giao.
4. Tạo tệp Google Sheet mẫu có sẵn tab và tiêu đề cột để tôi nhập vào Google Sheet.
5. Hướng dẫn tôi từng bước: đưa bảng mẫu lên Google Sheet, dán mã Apps Script, triển khai, dán địa chỉ máy chủ, bật GitHub Pages, cài lên điện thoại.
6. Ghi lại cấu trúc và các quy tắc vào tệp CLAUDE.md để lần sau tôi quay lại, chỉ cần nói điều muốn sửa.`; };

/* PROMPT CẢI TIẾN: [nhóm, tên, prompt] */
const MAU_PROMPT = [
  ['Màn hình', 'Thêm một màn hình', 'Trong mục Thêm, thêm màn hình "So sánh hai bệnh viện". Tôi chọn hai bệnh viện, màn hình hiện song song từng hoạt chất đang dùng thuốc của hãng nào, qua nhà thầu nào, đơn giá bao nhiêu, còn bao nhiêu ngày hết hợp đồng. Dùng lại kiểu bảng và màu đang có. Xong thì chụp ảnh máy tính và điện thoại cho tôi xem trước khi gộp.'],
  ['Màn hình', 'Đổi cách hiển thị', 'Ở màn hình [tên màn hình], tôi thấy [điều chưa vừa ý, ví dụ chữ nhỏ, khó tìm nút lọc]. Hãy đề xuất hai cách sửa kèm ảnh, tôi chọn một cách rồi mới làm.'],
  ['Màn hình', 'Thêm biểu đồ giá', 'Trong thẻ hoạt chất, thêm khối cho biết đơn giá trúng thấp nhất, trung vị và cao nhất của từng hãng trong 12 tháng qua, tách theo hàm lượng và nhóm thầu. Không so hai hàm lượng khác nhau hoặc hai nhóm thầu khác nhau.'],
  ['Dữ liệu', 'Đọc thêm loại tệp mới', 'Tôi có một loại tệp mới, dòng tiêu đề gồm các cột [chép tên cột vào đây]. Hãy kiểm tra máy chủ đã đọc được chưa. Nếu chỉ thiếu tên cột thì chỉ tôi thêm gì vào tab Tên cột, không sửa mã khi chưa cần.'],
  ['Dữ liệu', 'Thêm thuốc cần theo dõi', 'Công ty tôi bán thêm các thuốc [tên hoạt chất, dạng bào chế]. Hãy đề xuất các dòng cần thêm vào tab Hoạt chất, đủ tám cột từ Nhóm điều trị đến Hình, trình bày thành bảng để tôi chép sang Google Sheet. Phân nhóm nào chưa chắc thì ghi rõ để tôi hỏi bộ phận chuyên môn.'],
  ['Dữ liệu', 'Đổi sang vật tư, thiết bị', 'Công ty tôi bán [loại hàng, ví dụ vật tư y tế], không bán thuốc. Hãy đọc mục Áp dụng cho loại hàng khác trong CLAUDE.md, đề xuất tên từng cấp phân loại, cách chia loại hàng và các cột cần đổi. Tôi đồng ý thì sửa cả giao diện, máy chủ, bảng mẫu và chụp ảnh cho tôi xem.'],
  ['Dữ liệu', 'Rà tên hãng và hoạt chất', 'Dưới đây là các dòng đang nằm ở mục Chưa xếp nhóm hoặc chưa rõ hãng [dán các dòng từ Google Sheet]. Hãy đề xuất từ khóa thêm vào tab Hoạt chất và cách viết thêm vào tab Hãng, trình bày thành bảng để tôi chép sang Google Sheet.'],
  ['Dữ liệu', 'Cho BOT đọc danh sách theo dõi', 'BOT Hồ sơ thầu của tôi đang chọn bệnh viện bằng tay. Hãy đọc mã BOT ở thư mục [tên thư mục] và thêm cách lấy danh sách bệnh viện từ tab Theo dõi của Google Sheet này, mỗi sáng tự cập nhật trước khi tra cứu.'],
  ['Thông báo', 'Đổi nội dung bản tin', 'Trong bản tin sáng thứ Hai, thêm mục "Đối thủ trúng trong tuần" gồm bệnh viện, tên thuốc, nhà thầu. Đặt ngay sau phần kết quả trong tuần. Tối đa 10 dòng, còn lại ghi số lượng và nút mở ứng dụng.'],
  ['Thông báo', 'Nhắc gói sắp đóng thầu', 'Mỗi sáng, nếu có gói thầu còn đúng 7, 3 hoặc 1 ngày là đóng thầu mà cột Nhà thầu tham dự chưa có nhà phân phối của tôi, thì gửi email cho người có tỉnh quan tâm trùng với tỉnh của bệnh viện. Ngày nào không có thì không gửi.'],
  ['Đối thủ', 'Tìm hiểu một đối thủ', 'Hãy tìm hiểu hãng [tên hãng] với hoạt chất [tên hoạt chất] từ các nguồn công khai là trang chính thức của hãng, danh mục thuốc được cấp số đăng ký và kết quả đấu thầu. Lập bảng gồm tên thuốc, hàm lượng, dạng bào chế, generic hay biệt dược gốc, nhóm thầu từng trúng, nhà phân phối. Mỗi dòng ghi rõ nguồn, không tìm thấy thì để trống, không suy đoán. Trình bày theo các cột của tab Đối thủ để tôi chép vào.'],
  ['Đối thủ', 'Phân tích trước một cuộc thầu', 'Dưới đây là lịch sử mua [tên hoạt chất] của [tên bệnh viện], tải từ màn hình Tra cứu [dán dữ liệu]. Hãy cho biết bệnh viện mua ở gói generic nhóm nào hay gói biệt dược gốc, hãng nào trúng nhiều, nhà thầu nào quen thuộc và tôi cần chuẩn bị gì trước lần thầu kế tiếp.'],
  ['Vận hành', 'Nối máy chủ tự động', 'Tôi không muốn dán lại mã Apps Script mỗi lần sửa. Hãy đọc mục Nối máy chủ tự động trong CLAUDE.md, hướng dẫn tôi từng bước tạo ba khóa trong GitHub Secrets, rồi bật GitHub Actions để mỗi lần gộp vào main thì mã máy chủ tự cập nhật. Không yêu cầu tôi dán khóa vào cuộc trò chuyện.'],
  ['Vận hành', 'Báo lỗi', 'Khi tôi [việc đã làm] thì thấy [điều xảy ra, dán nguyên câu báo lỗi hoặc gửi ảnh chụp]. Tôi mong đợi [điều đáng lẽ xảy ra]. Hãy tìm nguyên nhân, giải thích ngắn gọn rồi sửa, thử lại đúng tình huống đó trước khi báo xong.']
];
