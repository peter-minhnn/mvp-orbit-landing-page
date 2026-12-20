# MVP Orbit

Website tĩnh tiếng Việt giới thiệu ứng dụng desktop MVP Orbit với hai kho Git độc lập. Trang chủ có ảnh giao diện theo từng bước, video 60 giây, thông tin về Codex, Claude Code, Antigravity CLI và Grok, đăng ký beta và hỏi đáp. Hai trang riêng trình bày quyền riêng tư và điều khoản thử nghiệm.

## Xem và kiểm tra

Chạy trong thư mục website, sau đó mở [trang cục bộ](http://127.0.0.1:8112/).

```sh
python3 -m http.server 8112 --bind 127.0.0.1
```

Website chạy trực tiếp bằng HTML, CSS và JavaScript. Các công cụ kiểm tra và dựng ảnh dùng Node.js với Playwright và Chromium đã cài sẵn. Chạy các lệnh sau trong cửa sổ terminal khác.

```sh
node tools/check.cjs http://127.0.0.1:8112/
python3 tools/package.py
```

Bản phát hành tĩnh nằm ở `shots/mvp-orbit-site.zip`. Gói này chỉ chứa ba trang, biểu tượng, CSS, JavaScript, ảnh, video, robots.txt và sitemap. Khi triển khai, dùng nội dung ZIP tại thư mục gốc của tên miền. Giữ riêng `tools/`, `shots/` và các tệp làm việc cục bộ.

## Theme và chuyển động

`assets/theme.css` chứa bảng màu, phông chữ, bán kính và đường cong chuyển động. Các biến màu dùng cùng tên với `frontend/src/styles/tokens.css` của app. Theme mặc định là Dark. Nút ở đầu trang đổi giữa hai theme và lưu lựa chọn vào khóa `orbit.theme` trên trình duyệt.

| Thành phần | Dark | Light |
| --- | --- | --- |
| Nền ứng dụng | `#141517` | `#f4f5f7` |
| Nền bảng | `#1a1c1f` | `#ffffff` |
| Chữ chính | `#ecedef` | `#1c1e22` |
| Điểm nhấn | `#78a8df` | `#2f6fab` |
| Git thêm mới | `#81b88b` | `#587c0c` |
| Git chỉnh sửa | `#e2c08d` | `#895503` |

Đối chiếu bảng màu với repo desktop bằng lệnh dưới đây. Thêm `--write` để cập nhật các giá trị màu hiện có trong CSS của website từ app. Có thể truyền đường dẫn tuyệt đối tới repo desktop.

```sh
node tools/theme.cjs ../mvptech-coding-agents
```

`assets/site.css` và `assets/site.js` quản lý bố cục, chuyển màn hình, ảnh phóng to, cuộn và các mốc video. Khi hệ điều hành bật giảm chuyển động, trang dùng cuộn gốc và tắt hoạt ảnh. Khi chọn Workspace, hai đường dẫn nối orbit-api và orbit-web với workspace. Chat gửi yêu cầu tới hai repo. Git diff tập hợp các tệp đã sửa. Tia sáng lặp theo chiều mũi tên khi phần này nằm trong khung nhìn. Nút cạnh Git diff tạm dừng hoặc phát tiếp cả tia sáng lẫn các đoạn minh họa. Có thể đổi tab Workspace, Chat và Git diff bằng chuột hoặc phím ← và → khi đang ở trong nhóm nút.

Chỉnh thời gian chuyển tab và thu mở nội dung ở `--panel-time` (420 ms), nhịp chuyển ở `--panel-ease` và chu kỳ của tia sáng ở `--flow-time` (2100 ms) trong `assets/theme.css`. Chỉnh tên kho và đường nối trong `.flow` ở trang chủ, mô tả từng tab ở `views` trong `assets/site.js`.

FAQ dùng `--answer-time` (320 ms). Khi nhấn lại giữa chừng, hoạt ảnh bắt đầu từ chiều cao hiện tại. Hai biến `--button-height` và `--bar-button-height` điều chỉnh chiều cao tối thiểu của nút chính và nút trên header.

Nút GitHub trên ba trang đọc số sao từ GitHub API theo liên kết `.github`. Trình duyệt lưu kết quả một giờ. Nếu API không khả dụng, trang giữ số sao gần nhất hoặc hiển thị dấu gạch khi chưa có dữ liệu. Khi đổi repo, cập nhật cả header, footer, phần Hỏi đáp và đường dẫn mô phỏng trong `tools/check.cjs`.

## Ảnh và video

- `assets/clips/` có 9 cặp MP4 không âm thanh, 24 fps. Tên clip tương ứng tên ảnh, riêng bước kiểm thử dùng `tests` qua thuộc tính `data-clip`. Chỉ những phần đang hiển thị mới phát. Ảnh PNG vẫn dùng khi phóng to, khi bật giảm chuyển động, tiết kiệm dữ liệu hoặc trình duyệt chặn tự phát.

- `assets/screens/` có 8 cặp ảnh chụp giao diện MVP Orbit với dữ liệu mẫu. Tệp `*.png` dùng cho Dark, `*-light.png` dùng cho Light. Ảnh Terminal và Privacy lấy từ bộ kiểm tra giao diện của ứng dụng.
- `tools/previews.cjs` dùng bảng màu chung, logo và ảnh app để xuất ba ảnh chia sẻ JPEG 1200 × 630 cùng bìa Full HD của video. Chạy `node tools/previews.cjs` sau khi đổi theme hoặc ảnh nguồn.
- `tools/stage.html` dựng phần mở đầu, bố cục, phụ đề, thanh thời gian và phần kết của video. Video MP4 1920 × 1080, 30 fps, nhạc nền stereo, chú thích tiếng Việt. `tools/score.py` tạo nhạc và âm thanh tương tác gốc, cần Python 3 với NumPy. Nên bật hỗ trợ HTTP byte ranges trên host để chuyển mốc mà không cần tải cả tệp.
- Phần điều khiển app và dữ liệu mẫu nằm ở `tools/demo-video/` trên máy dựng. Thư mục này nằm trong `.gitignore` vì chứa tên lệnh nội bộ. Giao diện dùng mã frontend trong thư mục làm việc của app, với backend giả lập. Video không ghi lại một phiên agent trực tiếp.

Máy dựng cần repo app có sẵn phụ thuộc frontend, bộ kiểm tra giao diện cục bộ, ảnh `tools/demo-video/economy.png`, Node.js, Playwright, Chromium, FFmpeg và zsh. Từ thư mục website chạy các lệnh sau.

```sh
zsh tools/demo-video/orbit.sh ../mvptech-coding-agents screens
zsh tools/demo-video/orbit.sh ../mvptech-coding-agents video
node tools/demo-video/clips.mjs dark
node tools/demo-video/clips.mjs light
node tools/demo-video/audit-clips.cjs ../mvptech-coding-agents
```

Ba lệnh cuối ghi các đoạn minh họa vào `assets/clips/` từ bản mẫu cục bộ. Kiểm tra ảnh trong `shots/orbit/screens/` và video `shots/orbit/final.mp4` trước khi thay bản công khai tương ứng trong `assets/screens/` và `assets/client/orbit-demo-60s.mp4`. Sau đó dựng lại ảnh chia sẻ, kiểm tra và đóng gói.

## Số liệu trong video

Đoạn 00:44 dùng số liệu mục “Kiểm tra khi có nhiều lệnh” trong `docs/REVIEWS/2026-12-20-chat-toolbar.md` ở repo desktop. Trên 4 cấu hình WKWebView macOS với nhóm 1.000 lệnh đóng, tổng xử lý đồng bộ 50 lần nhập là 23–36 ms trước tối ưu và 10–15 ms sau tối ưu. Số liệu chỉ mô tả khung thử dùng dữ liệu mẫu, chưa đo độ trễ hiển thị, thời gian phản hồi AI hay toàn bộ app trên Windows. Đoạn 00:52 dùng tùy chọn Resource usage ở Settings → General. Khi đổi kịch bản, cập nhật mốc thời gian trong `index.html`, `tools/check.cjs` và nhạc nền.

## Trước khi công bố

1. Xác nhận tên miền `https://mvporbit.dev/` và HTTPS. Nếu đổi tên miền, cập nhật canonical, JSON-LD, Open Graph, Twitter Card, robots.txt, sitemap.xml và tên miền trong công cụ dựng ảnh và kiểm tra. Sau khi triển khai, kiểm tra URL thật của từng ảnh và gửi sitemap qua Google Search Console.
2. Form beta hiện mở ứng dụng email. Khi chuyển sang Formspree, đặt cùng URL trong `action` và `data-endpoint`, bỏ `enctype` hiện tại, cập nhật nhãn nút và bỏ hướng dẫn gửi email thủ công.
3. Xác nhận liên kết GitHub, địa chỉ liên hệ và kênh ủng hộ trước khi mở rộng thử nghiệm. Chỉ thêm liên kết tải khi bản cài đã được kiểm tra.
