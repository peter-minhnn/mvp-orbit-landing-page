# MVP Orbit — Landing Page

Trang giới thiệu tĩnh (static HTML/CSS/JS) cho **MVP Orbit**, triển khai theo kế hoạch tại `docs/PUBLIC_LAUNCH.md` của repo `mvptech-coding-agents`.

## Xem cục bộ

Mở bằng máy chủ HTTP cục bộ (không mở trực tiếp bằng `file://` để ES modules, WebGL shader và icon tải đúng):

```bash
python3 -m http.server 8080
```

Sau đó truy cập `http://127.0.0.1:8080/`.

## Cấu trúc tệp chính

- `index.html` — Trang landing chính gồm Hero tình huống 2 kho Git độc lập (`orbit-api` & `orbit-web`), cửa sổ Workspace & Diff (`app-frame`), 4 bước kiểm soát phê duyệt/ngữ cảnh/terminal/mở lại Chat, video demo 60 giây, sơ đồ tích hợp 4 CLI (`Codex`, `Claude Code`, `Gemini CLI`, `Grok`), ranh giới dữ liệu & chế độ Privacy, form đăng ký beta kèm trạng thái macOS/Windows/Linux, FAQ + liên kết GitHub công khai + ủng hộ tự nguyện cuối trang.
- `privacy.html` — Trang chi tiết về dữ liệu gửi cho coding agent, cách tắt shared context, giới hạn Privacy khi chia sẻ màn hình và quy trình báo lỗi riêng tư.
- `terms.html` — Điều khoản giai đoạn beta, trách nhiệm CLI bên thứ ba và nguyên tắc ủng hộ tự nguyện.
- `favicon.svg`, `share.jpg` — Biểu trưng tab trình duyệt và ảnh chia sẻ Open Graph.
- `assets/` — Chỉ gồm các tệp trang đang dùng: hệ thống CSS/JS tĩnh, icon công cụ tải cục bộ (`assets/icons/`), ảnh thu nhỏ demo (`assets/demo-thumb.png`).
- `assets/client/` — Video demo (`orbit-demo-60s.mp4`, không tiếng, chữ tiếng Việt in sẵn) và ảnh bìa.
- `tools/demo-video/` — Mã nguồn video. Chỉ giữ trên máy (đã `.gitignore`) vì có tên lệnh nội bộ của repo app private.

## Dựng lại video demo

Video chạy giao diện thật của app (mã ở `HEAD` của repo `mvptech-coding-agents`) với backend giả lập trong `mock.js`. Chữ, mốc thời gian và camera nằm trong `render.mjs`; intro, logo và nền nằm trong `stage.html`.

```bash
tools/demo-video/build.sh ../mvptech-coding-agents
```

## Các mục cần thay thế trước khi công bố rộng rãi

1. **Việc cần làm: chuyển form đăng ký beta (`#beta`) sang Formspree.** Hiện form mở ứng dụng email của người dùng. Khi có địa chỉ Formspree: điền vào `data-endpoint` của form, đổi `action` sang cùng địa chỉ (bỏ `mailto:` và `enctype`), rồi xóa dòng hướng dẫn có địa chỉ email dưới nút để không còn email cá nhân trên trang.
2. **Liên kết ủng hộ tự nguyện (`#donate`)**: thay dòng "Kênh ủng hộ sẽ mở sau" bằng liên kết chính thức (GitHub Sponsors / Ko-fi / v.v.).
3. **Liên kết GitHub Releases / Issues**: cập nhật đường dẫn kho công khai nếu tách kho phát hành riêng cho người dùng cuối.
4. **Tên miền**: canonical và ảnh chia sẻ đã trỏ tới `https://mvporbit.dev/`. Cần đăng ký tên miền và trỏ về nơi lưu trữ trang.
