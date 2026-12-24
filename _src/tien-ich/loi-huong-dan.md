# Tải hồ sơ thầu bệnh viện công
Tiện ích Chrome tự động tra cứu, tải, lưu hồ sơ và gửi báo cáo email mỗi ngày

## Phần 1. Công dụng
Tiện ích dành cho đơn vị kinh doanh thiết bị, vật tư y tế tham gia đấu thầu tại cơ sở y tế công lập

- Theo dõi gói thầu mới
  Tra cứu hằng ngày các bệnh viện đã chọn, thông báo trên máy tính và gửi báo cáo qua email khi có gói thầu mới.
- Chuẩn bị hồ sơ dự thầu
  Tập hợp thông báo mời thầu, hồ sơ mời thầu và nội dung làm rõ vào một thư mục.
- Theo dõi kết quả mở thầu
  Tải biên bản mở thầu và danh sách nhà thầu tham dự khi được công bố.
- Tra cứu hàng hóa trúng thầu
  Tổng hợp tên hàng, hãng sản xuất, nhà thầu trúng và bệnh viện trong tệp Excel.

## Phần 2. Nguyên lý hoạt động
Người dùng thiết lập một lần, tiện ích tự động thực hiện các bước còn lại mỗi ngày

### Bước 2.1. Người dùng thiết lập một lần
1. Chọn bệnh viện, nhập từ khóa mặt hàng và đặt giờ chạy hằng ngày.

### Bước 2.2. Tiện ích tự tra cứu
1. Đến giờ đã đặt, tiện ích tự khởi động, không cần người dùng thao tác.
2. Tiện ích tự mở một cửa sổ Chrome riêng, vào muasamcong, nhập tên từng bệnh viện và tìm gói thầu.

### Bước 2.3. Tiện ích tự tải tài liệu
1. Tiện ích mở từng gói thầu, lần lượt vào các thẻ và tải tài liệu đã công bố.

### Bước 2.4. Tiện ích tự xử lý dữ liệu
1. Tiện ích đặt lại tên tệp, đối chiếu gói thầu với mặt hàng đã khai báo và cập nhật giai đoạn của gói thầu.

### Bước 2.5. Tiện ích tự lưu trữ và báo cáo
1. Tệp được xếp theo bệnh viện và gói thầu, lưu trên máy tính và chuyển lên Google Drive.
2. Khi có thông tin mới, tiện ích hiển thị thông báo trên máy tính và gửi báo cáo qua email.
3. Người dùng mở AFB để xem danh sách gói thầu và hồ sơ đã tải.
4. Quy trình lặp lại vào ngày hôm sau.

## Phần 3. Tài liệu tải được
Theo từng giai đoạn của gói thầu, từ kế hoạch đến kết quả

- Kế hoạch lựa chọn nhà thầu
  Kế hoạch (PDF); Quyết định phê duyệt kế hoạch (cần VNeGP Agent)
- Thông báo mời thầu
  Thông báo (PDF hoặc dạng chữ); Quyết định phê duyệt HSMT (cần VNeGP Agent)
- Hồ sơ mời thầu
  Các chương, yêu cầu kỹ thuật (cần VNeGP Agent); Biểu mẫu dự thầu (cần VNeGP Agent)
- Làm rõ hồ sơ mời thầu
  Nội dung hỏi và trả lời; Tệp trả lời đính kèm (cần VNeGP Agent)
- Mở thầu
  Biên bản mở thầu (PDF); Nhà thầu tham dự (Excel)
- Kết quả lựa chọn nhà thầu
  Hàng hóa trúng thầu (Excel); Báo cáo đánh giá, quyết định (cần VNeGP Agent)

## Phần 4. Cài đặt tiện ích
Thực hiện một lần trên mỗi máy tính, khoảng 3 phút

### Bước 4.1. Tải bộ cài đặt
1. Mở trang hướng dẫn AFB và nhấp Tải bộ cài đặt.
2. Khi trình duyệt báo tải xong, nhấp biểu tượng thư mục để mở nơi lưu tệp.

### Bước 4.2. Giải nén bộ cài đặt
1. Nhấp chuột phải vào tệp afb-tai-ho-so-thau.zip.
2. Chọn Giải nén tất cả (Extract All).
3. Nhập nơi lưu cố định, ví dụ thư mục Documents, sau đó nhấp Giải nén (Extract).
4. Mở thư mục vừa giải nén và kiểm tra có thư mục con tien-ich.
Lưu ý. Không xóa hoặc di chuyển thư mục này sau khi cài đặt. Chrome đọc tiện ích trực tiếp từ đây.

### Bước 4.3. Mở trang quản lý tiện ích
1. Mở thẻ mới, nhập chrome://extensions vào thanh địa chỉ và nhấn Enter.
2. Bật Chế độ dành cho nhà phát triển ở góc trên bên phải.
Lưu ý. Với Microsoft Edge, nhập edge://extensions.

### Bước 4.4. Nạp tiện ích vào Chrome
1. Nhấp Tải tiện ích đã giải nén.
2. Trong cửa sổ chọn thư mục, mở thư mục afb-tai-ho-so-thau.
3. Nhấp một lần vào thư mục tien-ich, sau đó nhấp Chọn thư mục (Select Folder).
4. Xác nhận thẻ AFB Tải hồ sơ thầu đã xuất hiện và đang bật.
Lưu ý. Chọn thư mục tien-ich, không chọn tệp zip.

### Bước 4.5. Ghim và mở ứng dụng
1. Nhấp biểu tượng mảnh ghép trên thanh công cụ của Chrome.
2. Nhấp biểu tượng ghim bên cạnh AFB Tải hồ sơ thầu.
3. Nhấp biểu tượng AFB để mở ứng dụng.

## Phần 5. Thiết lập theo dõi
Khai báo bệnh viện, mặt hàng và lịch tra cứu

### Bước 5.1. Chọn bệnh viện
1. Tại mục Bệnh viện, chọn vùng, sau đó chọn tỉnh hoặc thành phố.
2. Nhập tên bệnh viện, có thể nhập không dấu.
3. Nhấp Thêm tại bệnh viện cần theo dõi.
4. Kiểm tra bệnh viện trong danh sách Đang theo dõi. Thực hiện tương tự với các bệnh viện khác.
Lưu ý. Danh sách được lưu lại và cộng dồn. Trường hợp danh mục chưa có đơn vị cần tìm, nhấp Tìm tên này trên muasamcong.

### Bước 5.2. Khai báo mặt hàng
1. Mở mục Mặt hàng.
2. Nhấp nhóm hàng phù hợp để nạp sẵn từ khóa.
3. Chỉnh sửa từ khóa theo mặt hàng công ty kinh doanh, mỗi dòng một từ khóa.
4. Nếu địa bàn có nhiều gói thầu, đánh dấu Chỉ tự tải gói có tên khớp mặt hàng.
Lưu ý. Nên dùng cách gọi thường gặp trong tên gói thầu, không dùng tên thương mại.

### Bước 5.3. Đặt lịch và chọn tài liệu
1. Mở mục Cài đặt, Google Drive.
2. Đánh dấu Tự rà mỗi ngày khi Chrome đang mở và chọn giờ bắt đầu.
3. Đánh dấu các loại tài liệu cần tải.
Lưu ý. Máy tính cần bật và Chrome cần mở. Nếu mở máy sau giờ đã hẹn, tiện ích chạy bù.

## Phần 6. Tra cứu và tải hồ sơ
Chạy ngay khi cần hoặc tự động theo lịch hằng ngày

### Bước 6.1. Thực hiện tra cứu
1. Mở mục Gói thầu và nhấp Rà soát và tải ngay.
2. Tiện ích tự mở một cửa sổ Chrome riêng và tra cứu lần lượt từng bệnh viện trên muasamcong.
3. Với mỗi gói thầu, tiện ích tự mở từng thẻ và tải tài liệu đã được công bố.
4. Theo dõi tiến độ trên bảng gói thầu.
Lưu ý. Cửa sổ này mặc định thu nhỏ trên thanh tác vụ. Để xem tiện ích thao tác, đánh dấu Hiện cửa sổ khi đang tải trong mục Cài đặt. Không đóng cửa sổ, tiện ích tự đóng khi hoàn tất.

### Bước 6.2. Xem danh sách gói thầu
1. Cột Bước thể hiện giai đoạn hiện tại và thời điểm đóng thầu.
2. Cột Hồ sơ thể hiện số tệp đã tải.
3. Lọc danh sách theo bước, bệnh viện, tình trạng hoặc mặt hàng.

### Bước 6.3. Mở hồ sơ trên máy tính
1. Mở thư mục Tải xuống, sau đó mở thư mục Ho so thau.
2. Mở thư mục mang tên bệnh viện.
3. Mở thư mục mang số và tên gói thầu.
4. Mở tài liệu cần xem.

### Bước 6.4. Cập nhật hằng ngày
1. Đến giờ đã hẹn, tiện ích tự tra cứu toàn bộ danh sách bệnh viện.
2. Khi có gói thầu mới hoặc bước mới, thông báo hiển thị ở góc màn hình. Nhấp thông báo để mở danh sách gói thầu.
3. Khi gói thầu chuyển giai đoạn, trạng thái trên bảng được cập nhật.
4. Tài liệu mới được bổ sung vào đúng thư mục của gói thầu.
Lưu ý. Nếu không thấy thông báo, kiểm tra Windows đã cho phép Google Chrome gửi thông báo.

## Phần 7. Tải danh mục hàng hóa trúng thầu
Tra cứu trên phạm vi cả nước theo từ khóa mặt hàng

### Bước 7.1. Đăng nhập muasamcong
1. Tại mục Mặt hàng, nhấp Đăng nhập muasamcong.
2. Đăng nhập bằng tài khoản nhà thầu trên trang vừa mở.
Lưu ý. Tiện ích không đọc và không lưu mật khẩu.

### Bước 7.2. Tải kết quả
1. Đánh dấu từ khóa cần tra cứu.
2. Chọn khoảng thời gian, nên bắt đầu với ba tháng gần nhất.
3. Nhấp Tải kết quả trúng thầu và chờ thông báo hoàn tất.

### Bước 7.3. Mở tệp Excel
1. Trong thư mục Ho so thau, mở thư mục Ket qua trung thau.
2. Mở tệp Excel theo từ khóa đã chọn.
3. Lọc theo tên hàng, hãng sản xuất, nhà thầu hoặc bệnh viện.

## Phần 8. Kết nối Google Drive
Dùng để lưu hồ sơ và gửi báo cáo email, thực hiện một lần, khoảng 5 phút

### Bước 8.1. Sao chép mã kết nối
1. Tại mục Cài đặt, Google Drive, nhấp Sao chép mã.
2. Nhấp liên kết script.google.com và đăng nhập tài khoản Google.
Lưu ý. Mã chứa khóa riêng của máy tính này, không gửi cho người khác.

### Bước 8.2. Dán mã vào Apps Script
1. Nhấp vào vùng soạn thảo, nhấn Ctrl + A rồi nhấn Delete để xóa mã có sẵn.
2. Nhấn Ctrl + V để dán mã vừa sao chép.
3. Nhấp biểu tượng Lưu.

### Bước 8.3. Triển khai ứng dụng web
1. Nhấp Triển khai (Deploy), chọn Tùy chọn triển khai mới (New deployment).
2. Nhấp biểu tượng bánh răng, chọn Ứng dụng web (Web app).
3. Tại Người có quyền truy cập (Who has access), chọn Bất kỳ ai (Anyone).
4. Nhấp Triển khai (Deploy).
Lưu ý. Mã chỉ nhận tệp có đúng khóa riêng của máy tính đã sao chép mã.

### Bước 8.4. Cấp quyền truy cập
1. Nhấp Ủy quyền truy cập (Authorize access) và chọn tài khoản Google.
2. Tại màn hình cảnh báo, nhấp Nâng cao (Advanced), sau đó nhấp Chuyển tới dự án.
3. Nhấp Cho phép (Allow).
Lưu ý. Google hiển thị cảnh báo vì mã do chính người dùng tạo. Hai quyền này dùng để lưu tệp vào Google Drive và gửi báo cáo email của chính người dùng.

### Bước 8.5. Hoàn tất kết nối
1. Sao chép URL ứng dụng web, địa chỉ kết thúc bằng /exec.
2. Quay lại ứng dụng, dán URL vào ô bên dưới mục Nối Google Drive.
3. Nhấp Kiểm tra và nối, chờ thông báo Đã nối.
4. Chọn nơi lưu hồ sơ là Máy tính và Google Drive, hoặc Chỉ Google Drive.
5. Mở Google Drive và kiểm tra thư mục Ho so thau.

## Phần 9. Nhận báo cáo qua email
Tiện ích lập báo cáo sau mỗi lượt rà soát và gửi bằng tài khoản Google của người dùng

### Bước 9.1. Khai báo người nhận
1. Mở mục Báo cáo email.
2. Nhập email người nhận và người nhận đồng gửi (CC). Nhiều địa chỉ cách nhau bằng dấu phẩy.
3. Chọn tần suất hằng ngày hoặc hằng tuần.
Lưu ý. Cần hoàn tất Phần 8 trước. Nếu đã nối Google Drive từ phiên bản cũ, sao chép lại mã, dán đè, sau đó chọn Triển khai, Quản lý các lần triển khai, Chỉnh sửa, Phiên bản mới.

### Bước 9.2. Chọn thông tin và địa bàn
1. Đánh dấu loại thông tin cần nhận.
2. Chọn vùng hoặc tỉnh, thành phố cần báo cáo. Có thể chọn nhiều địa bàn.
3. Nếu chỉ quan tâm mặt hàng đã khai báo, đánh dấu Chỉ gồm gói khớp mặt hàng của tôi.
Lưu ý. Báo cáo gồm các bệnh viện đang theo dõi trong địa bàn. Để bao quát hơn, nhấp Theo dõi thêm bệnh viện trong địa bàn.

### Bước 9.3. Gửi thử và bật tự động
1. Nhấp Gửi thử báo cáo và chờ dòng xác nhận.
2. Đánh dấu Tự gửi báo cáo sau lượt rà soát hằng ngày.

### Bước 9.4. Đọc báo cáo
1. Sau lượt rà soát, tiện ích tự lập và gửi báo cáo tới hộp thư.
2. Mở email để xem số lượng gói thầu theo từng loại thông tin.
3. Mỗi gói thầu có giá, thời điểm đóng thầu hoặc nhà thầu trúng. Nhấp tên gói để mở trang muasamcong, nhấp số tệp để mở hồ sơ trên Google Drive.
Lưu ý. Báo cáo lập theo quy tắc cố định từ thông tin công khai, không dùng dịch vụ AI và không phát sinh chi phí API.

## Phần 10. Cài đặt VNeGP Agent
Áp dụng khi cần tải hồ sơ mời thầu và các quyết định, chỉ dùng trên Windows

### Bước 10.1. Cài đặt phần mềm
1. Truy cập muasamcong.mof.gov.vn, tìm và tải bộ cài VNeGP Agent do Hệ thống mạng đấu thầu quốc gia cung cấp.
2. Mở bộ cài trong thư mục Tải xuống và làm theo hướng dẫn trên màn hình.

### Bước 10.2. Kiểm tra và tải tài liệu còn thiếu
1. Tại mục Cài đặt, xác nhận dòng VNeGP Agent đang chạy.
2. Nhấp Rà soát và tải ngay để tải các tệp còn thiếu.
Lưu ý. Có thể cài đặt sau. Tiện ích ghi nhận các tệp chưa tải được và tải bổ sung khi VNeGP Agent hoạt động.

## Phần 11. Xử lý sự cố
Các tình huống thường gặp và cách khắc phục

- Ứng dụng yêu cầu chọn lại tên bệnh viện
  Tên trên muasamcong khác với danh mục, thường do đơn vị đổi tên hoặc sáp nhập. Chọn đúng tên trong các gợi ý, chỉ thực hiện một lần.
- Không tìm thấy bệnh viện
  Nhập tên, nhấp Tìm tên này trên muasamcong, sau đó nhấp Thêm.
- Gói thầu báo còn thiếu tệp
  Mở VNeGP Agent, sau đó nhấp Rà soát và tải ngay.
- Tiện ích chưa chạy theo lịch
  Kiểm tra Chrome đang mở, mục Tự rà mỗi ngày đã được đánh dấu và đã qua giờ hẹn.
- Google Drive không nhận tệp
  Kiểm tra quyền truy cập đã chọn là Bất kỳ ai. Nếu tài khoản công ty bị giới hạn, sử dụng Gmail cá nhân.
- Chưa nhận được báo cáo email
  Mở mục Báo cáo email và xem dòng trạng thái, sau đó nhấp Gửi thử báo cáo. Kiểm tra cả thư mục Thư rác.
- Cập nhật phiên bản tiện ích
  Giải nén bộ mới đè lên thư mục cũ, mở chrome://extensions và nhấp biểu tượng tải lại. Danh sách theo dõi được giữ nguyên.
- muasamcong phản hồi chậm hoặc bảo trì
  Tiện ích tự thử lại ba lần. Nhấp Rà soát và tải ngay khi trang hoạt động trở lại.

## Phần 12. Bảo mật và phạm vi sử dụng
Dữ liệu do người dùng quản lý

- Không truyền dữ liệu về AFB
  Dữ liệu chỉ lưu trên máy tính và Google Drive của người dùng. Báo cáo gửi từ tài khoản Google của người dùng.
- Không yêu cầu tài khoản AFB
  Người dùng chỉ đăng nhập muasamcong khi tải danh mục hàng hóa trúng thầu.
- Giới hạn dung lượng Google Drive
  Tệp lớn hơn 34 MB được lưu trên máy tính do giới hạn của Google.
- Nguồn dữ liệu
  Tiện ích độc lập, không thuộc Hệ thống mạng đấu thầu quốc gia. Danh mục cơ sở y tế từ OpenStreetMap, giấy phép ODbL.
