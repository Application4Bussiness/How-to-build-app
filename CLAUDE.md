# AFB (how-to-build-app) — quy tắc cho Claude
Trang GitHub Pages tĩnh, kho CÔNG KHAI. Trả lời người dùng bằng tiếng Việt.
- Đọc `HANDOFF.md` trước khi làm: việc còn dở, cách dựng intro, cách thử.
- Không dữ liệu thật / tên người thật / số liệu nội bộ trong kho, kể cả ảnh chụp app.
- Không dùng CDN; font tự chứa. Thử bằng `node _src/test/srv.cjs . 8765` + Playwright (1440 px và 390 px, không lỗi console).
- Đổi CSS/JS ⇒ tăng `?v=` ở thẻ link/script.
