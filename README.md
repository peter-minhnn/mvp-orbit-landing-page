# MVP Orbit

Website tĩnh tiếng Việt và tiếng Anh giới thiệu ứng dụng desktop MVP Orbit với hai kho Git độc lập. Trang chủ có ảnh giao diện theo từng bước, lưới Tính năng, video 60 giây, thông tin về Codex, Claude Code, Antigravity CLI và Grok, đăng ký beta và hỏi đáp. Hai trang riêng trình bày quyền riêng tư và điều khoản thử nghiệm.

## Xem và kiểm tra

Chạy trong thư mục website, sau đó mở [trang cục bộ](http://127.0.0.1:8112/).

```sh
python3 -m http.server 8112 --bind 127.0.0.1
```

Website chạy trực tiếp bằng HTML, CSS và JavaScript. Các công cụ kiểm tra và dựng ảnh dùng Node.js với Playwright, Chromium và WebKit đã cài sẵn. Chạy các lệnh sau trong cửa sổ terminal khác.

```sh
node tools/version.cjs
node tools/check.cjs http://127.0.0.1:8112/
node tools/check.cjs http://127.0.0.1:8112/ webkit
python3 tools/package.py
```

`version.cjs` gắn mã `?v=` theo nội dung vào đường dẫn CSS, JavaScript, ảnh và clip trong ba trang HTML, để trình duyệt không dùng lại bản cũ đã lưu. Chạy lại lệnh này mỗi khi sửa một trong các tệp đó. `check.cjs` và `package.py` sẽ báo lỗi nếu mã chưa cập nhật. Lượt `webkit` kiểm tra trên engine mà Safari và Orbit browser dùng.

Bản phát hành tĩnh nằm ở `shots/mvp-orbit-site.zip`. Gói này chỉ chứa ba trang, biểu tượng, CSS, JavaScript, phông chữ kèm giấy phép, ảnh, video, phụ đề, robots.txt và sitemap. Khi triển khai, dùng nội dung ZIP tại thư mục gốc của tên miền. Giữ riêng `tools/`, `shots/` và các tệp làm việc cục bộ.

## Ngôn ngữ và phông chữ

Nút VI/EN trên cả ba trang lưu lựa chọn vào `orbit.lang`. Tiếng Việt là mặc định và có sẵn trong HTML khi không có JavaScript. Bản tiếng Anh trong `assets/i18n.js` dùng các khóa `data-i18n`, `data-label` và `data-alt`. Các nhãn động và mô tả tab nằm trong `assets/site.js`. Phụ đề tiếng Anh ở `assets/client/orbit-demo-en.vtt` theo các mốc của `tools/stage.html` và tự bật khi chọn EN.

Plus Jakarta Sans được phục vụ từ `assets/fonts/` với hai bộ ký tự Latin và tiếng Việt. Các tệp WOFF2 biến thiên lấy từ [Fontsource](https://fontsource.org/fonts/plus-jakarta-sans), theo giấy phép SIL OFL 1.1 đi kèm.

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

`assets/site.css` và `assets/site.js` quản lý bố cục, chuyển màn hình, ảnh phóng to và các mốc video. Khi hệ điều hành bật giảm chuyển động, trang tắt hoạt ảnh và dùng cuộn gốc của trình duyệt.

- `assets/scroll.js` dùng GSAP và ScrollTrigger 3.15.1 trên trang chủ. Khi bật hiệu ứng, `smoothWheel` giảm quãng cuộn dọc bằng chuột và trackpad xuống 68%, chia chuyển động theo khung hình và bỏ đà khi đổi hướng. Vuốt cảm ứng, phím điều hướng, phóng to và cuộn bên trong ảnh vẫn do trình duyệt xử lý.
- Các hiệu ứng chuyển phần dùng `scrub: true` để bám sát vị trí trang. ResizeObserver cập nhật mốc cuộn sau khi nội dung đổi chiều cao.
- `assets/site.js` dùng Motion Mini 15.0.3 cho nền tab, chú thích và ảnh phóng to. Chỉ trang chủ tải các thư viện trong `assets/vendor/`. Hai tệp GSAP lấy từ `gsap/dist`. Bản Motion Mini chỉ đóng gói hàm `animate` từ `motion/mini` dưới tên `OrbitMotion` (esbuild, IIFE). Giữ các ghi chú giấy phép và `motion-LICENSE.txt` khi cập nhật.

Trang mở bằng tab Hai Chat. Hai Chat và Chat gửi việc tới hai repo. Khi chọn Workspace, hai đường dẫn nối orbit-api và orbit-web với workspace. Git diff tập hợp các tệp đã sửa. Tia sáng lặp theo chiều mũi tên khi phần này nằm trong khung nhìn. Nút cuối nhóm tab bật hoặc tắt hiệu ứng cuộn, tương tác Motion Mini, tia sáng và các đoạn minh họa. Có thể đổi tab bằng chuột hoặc phím ← và → khi đang ở trong nhóm nút.

Chỉnh thời gian chuyển ảnh và thu mở nội dung ở `--panel-time` (420 ms), nhịp chuyển ở `--panel-ease` và chu kỳ của tia sáng ở `--flow-time` (2100 ms) trong `assets/theme.css`. Chỉnh tên kho và đường nối trong `.flow` ở trang chủ, mô tả từng tab ở `views` trong `assets/site.js`.

FAQ dùng `--answer-time` (320 ms). Khi nhấn lại giữa chừng, hoạt ảnh bắt đầu từ chiều cao hiện tại. Hai biến `--button-height` và `--bar-button-height` điều chỉnh chiều cao tối thiểu của nút chính và nút trên header.

Nút GitHub trên ba trang đọc số sao từ GitHub API theo liên kết `.github`. Trình duyệt lưu kết quả một giờ. Nếu API không khả dụng, trang giữ số sao gần nhất hoặc hiển thị dấu gạch khi chưa có dữ liệu. Khi đổi repo, cập nhật cả header, footer, phần Hỏi đáp và đường dẫn mô phỏng trong `tools/check.cjs`.

## Ảnh và video

- `assets/clips/` có 8 cặp MP4 không âm thanh, 2040 × 1212, 24 fps. Tên clip tương ứng tên ảnh, riêng bước kiểm thử dùng `tests` qua thuộc tính `data-clip`. Ảnh có thuộc tính `data-still` không có clip. Chỉ những phần đang hiển thị mới phát. Ảnh PNG vẫn dùng khi phóng to, khi bật giảm chuyển động, tiết kiệm dữ liệu hoặc trình duyệt chặn tự phát.
- Ảnh cận cảnh dùng lớp `.crop` trên ảnh đầy đủ, nên khi bấm vào vẫn mở toàn màn hình. Trong `style`, `--zoom` là độ phóng, `--x` và `--y` là góc trên bên trái của vùng cắt theo phần trăm ảnh, `--shape` là tỷ lệ khung. Clip trong khung cận cảnh dùng cùng vùng cắt. Trên màn hình hẹp, ảnh đầu trang cũng phóng vào khung chính của app.

- `assets/screens/` có 16 cặp ảnh chụp giao diện MVP Orbit với dữ liệu mẫu, chụp từ app `a28b5a5`. App vẽ trang web bằng khung nhìn riêng của hệ điều hành, nên ảnh `browser` đặt một trang mẫu vào đúng vị trí đó. Tệp `*.png` dùng cho Dark, `*-light.png` dùng cho Light.
- `tools/previews.cjs` dùng bảng màu chung, logo và ảnh app để xuất ba ảnh chia sẻ JPEG 1200 × 630 cùng hai bìa Dark và Light của video. Bìa không có chữ vì trang tự đặt nút phát lên trên. Chạy `node tools/previews.cjs` sau khi đổi theme hoặc ảnh nguồn.
- `tools/stage.html` dựng phần mở đầu, bố cục, phụ đề, thanh thời gian và phần kết của video. Video MP4 1920 × 1080, 30 fps, nhạc nền stereo, chú thích tiếng Việt. `tools/score.py` tạo nhạc và âm thanh tương tác gốc, cần Python 3 với NumPy. Nên bật hỗ trợ HTTP byte ranges trên host để chuyển mốc mà không cần tải cả tệp.
- Phần điều khiển app và dữ liệu mẫu nằm ở `tools/demo-video/` trên máy dựng. Thư mục này nằm trong `.gitignore` vì chứa tên lệnh nội bộ. Giao diện dùng mã frontend trong thư mục làm việc của app, với backend giả lập. Video không ghi lại một phiên agent trực tiếp.

Máy dựng cần repo app có sẵn phụ thuộc frontend, bộ kiểm tra giao diện cục bộ, ảnh `tools/demo-video/economy.png`, Node.js, Playwright, Chromium, FFmpeg và zsh. Từ thư mục website chạy các lệnh sau.

```sh
zsh tools/demo-video/orbit.sh ../mvptech-coding-agents screens
node tools/demo-video/features.mjs shots/orbit/features
CLIP=1 node tools/demo-video/features.mjs shots/orbit/features split
zsh tools/demo-video/orbit.sh ../mvptech-coding-agents video
node tools/demo-video/clips.mjs dark
node tools/demo-video/clips.mjs light
node tools/demo-video/audit-clips.cjs ../mvptech-coding-agents
```

Lệnh có `CLIP=1` quay clip Hai Chat, chép kết quả vào `assets/clips/`. Ba lệnh cuối ghi các đoạn minh họa vào `assets/clips/` từ bản mẫu cục bộ. Lệnh `features.mjs` dùng bản dựng frontend của lệnh `screens` ngay trước đó. Kiểm tra ảnh trong `shots/orbit/screens/`, `shots/orbit/features/` và video `shots/orbit/final.mp4` trước khi thay bản công khai tương ứng trong `assets/screens/` và `assets/client/orbit-demo-60s.mp4`. Sau đó dựng lại ảnh chia sẻ, kiểm tra và đóng gói.

## Nội dung phần Tính năng

Trước khi thêm hoặc đổi mô tả, đối chiếu `docs/HANDOFF.md` và `docs/PROGRESS.md` ở repo desktop. Ngày 23/12/2026, SSH/SFTP, Google Drive và S3 chưa được thử với máy chủ thật nên trang ghi là đang hoàn thiện. Cửa sổ đăng nhập và tải tệp trong Orbit browser chỉ có trên macOS. Secrets và truy vấn database của agent chưa được thử với agent thật, Touch ID hay Windows Hello, nên trang ghi nhãn Đang thử nghiệm. Video 60 giây vẫn là bản ngày 20/12.

## Số liệu trong video

Đoạn 00:44 dùng số liệu mục “Kiểm tra khi có nhiều lệnh” trong `docs/REVIEWS/2026-12-20-chat-toolbar.md` ở repo desktop. Trên 4 cấu hình WKWebView macOS với nhóm 1.000 lệnh đóng, tổng xử lý đồng bộ 50 lần nhập là 23–36 ms trước tối ưu và 10–15 ms sau tối ưu. Số liệu chỉ mô tả khung thử dùng dữ liệu mẫu, chưa đo độ trễ hiển thị, thời gian phản hồi AI hay toàn bộ app trên Windows. Đoạn 00:52 dùng tùy chọn Resource usage ở Settings → General. Khi đổi kịch bản, cập nhật mốc thời gian trong `index.html`, `tools/check.cjs` và nhạc nền.

## Trước khi công bố

1. Xác nhận tên miền `https://mvporbit.dev/` và HTTPS. Nếu đổi tên miền, cập nhật canonical, JSON-LD, Open Graph, Twitter Card, robots.txt, sitemap.xml và tên miền trong công cụ dựng ảnh và kiểm tra. Sau khi triển khai, kiểm tra URL thật của từng ảnh và gửi sitemap qua Google Search Console.
2. Form beta hiện mở ứng dụng email. Hệ điều hành và số repo chọn một mục, CLI chọn được nhiều mục nên email có thể có nhiều dòng `cli=`. Khi chuyển sang Formspree, đặt cùng URL trong `action` và `data-endpoint`, bỏ `enctype` hiện tại, cập nhật nhãn nút và bỏ hướng dẫn gửi email thủ công.
3. Xác nhận liên kết GitHub, địa chỉ liên hệ và kênh ủng hộ trước khi mở rộng thử nghiệm. Chỉ thêm liên kết tải khi bản cài đã được kiểm tra.
