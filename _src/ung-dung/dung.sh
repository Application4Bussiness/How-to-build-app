#!/bin/bash
# Dựng lại toàn bộ bài "Xây ứng dụng phân tích kết quả thầu", đúng thứ tự, hỏng bước nào dừng ở bước đó.
#   node _src/test/srv.cjs . 8765 &        (từ gốc kho, bước chụp ảnh cần máy chủ tĩnh này)
#   bash _src/ung-dung/dung.sh
set -eo pipefail; cd "$(dirname "$0")"; export NODE_PATH="${NODE_PATH:-$(npm root -g)}"
python3 -I du-lieu.py            # dữ liệu bịa ⇒ tam/tho.json
python3 -I tep-tho.py >/dev/null # tệp Excel thô ⇒ tam/cu, tam/moi
KQ=$(node chay-mau.cjs); echo "$KQ" | tail -1; echo "$KQ" | grep -q " 0 lỗi" || { echo "$KQ" | grep LỖI; exit 1; }   # chạy Ma.gs thật ⇒ dữ liệu bản dùng thử
node giao-dien-mau.cjs           # tệp giao diện mẫu, một tệp HTML kèm dữ liệu mẫu
python3 -I dong-goi.py           # tai-ve/ung-dung-thau/
node thu-tep.cjs | tail -1
node chup.cjs | tail -1          # 34 ảnh ứng dụng
node dung-hd.cjs                 # trang hướng dẫn
python3 -I anh-the.py            # ảnh thẻ trang chủ
