# Hướng dẫn render video trên server miễn phí (laptop không lag)

Video 120 giây hiện render trên laptop mất ~13 phút (máy 4 nhân / 8 GB RAM nên HyperFrames chỉ chạy 1 luồng).
Cách nhẹ nhất là đẩy dự án lên **GitHub** và để **GitHub Actions** render hộ trên máy chủ của GitHub — laptop chỉ mở trình duyệt bấm nút và tải MP4 về.

---

## Cách 1 (khuyên dùng): GitHub Actions — miễn phí

| | Repo **Public** | Repo **Private** |
|---|---|---|
| Phút render | **Miễn phí, không giới hạn** | 2.000 phút/tháng (mỗi lần ~10–15 phút → ~130–200 lần) |
| Máy chủ | Máy GitHub (nhanh hơn laptop) | Máy GitHub (2 nhân, 7 GB) |

Dự án chỉ có bảng giá + logo nên để **Public** là ổn nhất (nhanh + free vô hạn).
Mình đã chuẩn bị sẵn 2 thứ trong `videos\royal-gaming-cay-thue\`:

- Thư mục **`github-upload\`** — bản rút gọn chỉ gồm file cần để render (38 file, ~47 MB)
- File **`.github\workflows\render.yml`** (đã nằm trong `github-upload`) — quy trình: cài Node + ffmpeg → tải Chrome → kiểm tra nội dung → render MP4 1080×1920 30fps → đăng MP4 vào mục **Artifacts** để tải về
- File **`royal-gaming-cay-thue-github-upload.zip`** (31,9 MB) — cùng nội dung đó dạng zip (để dành cho Google Colab ở Cách 2)

### Các bước làm (một lần duy nhất)

1. **Tạo tài khoản GitHub** (nếu chưa có): vào https://github.com/signup → đăng ký bằng email → xác minh.
2. **Tạo repo mới**: https://github.com/new → Repository name: `royal-gaming-cay-thue` → chọn **Public** → bấm **Create repository**.
3. **Đưa file lên repo** — chọn 1 trong 2 cách:
   - **Cách A — GitHub Desktop (dễ nhất, khuyên dùng):**
     1. Tải & cài **GitHub Desktop**: https://desktop.github.com → mở lên → đăng nhập tài khoản GitHub.
     2. `File → Add local repository…` → chọn thư mục `C:\Users\ytbkh\Documents\Dự án mặc định\videos\royal-gaming-cay-thue\github-upload`.
     3. Đặt tên repo `royal-gaming-cay-thue`, bỏ tick "Keep this code private", bấm **Publish repository**.
   - **Cách B — tải trực tiếp trên web (không cần cài gì):**
     1. Trong repo vừa tạo, bấm **uploading an existing file** (hoặc `Add file → Upload files`).
     2. Mở thư mục `github-upload` trong File Explorer, **bôi đen toàn bộ nội dung bên trong** (`.github`, `assets`, `tools`, `.gitignore`, `index.html`, `hyperframes.json`, `meta.json`, `package.json`, các file .md) rồi **kéo-thả** vào trang GitHub (kéo cả thư mục `.github`, `assets`, `tools` — trình duyệt sẽ tự giữ cấu trúc thư mục).
     3. Bấm **Commit changes**.
     > Giới hạn của web: tối đa 100 file / lần, mỗi file < 25 MB. Dự án có 38 file, file to nhất là `music.wav` 23 MB → vừa đủ. Nếu web báo lỗi file quá lớn thì dùng Cách A.
4. **Chờ server render**: vào tab **Actions** của repo → thấy job **“Render video tren server (mien phi)”** đang chạy (vòng tròn vàng) → khoảng 5–15 phút chuyển dấu tích xanh.
5. **Tải video**: bấm vào lần chạy mới nhất → kéo xuống mục **Artifacts** → bấm **`royal-gaming-cay-thue-120s`** → giải nén file zip vừa tải → bên trong là `royal-gaming-cay-thue-120s.mp4` (67 MB, 120 giây, có giọng đọc).

### Các lần sau
- Muốn render lại: tab **Actions** → chọn **“Render video tren server (mien phi)”** → nút **Run workflow** → **Run workflow**. Laptop không phải làm gì thêm.
- Nếu `index.html` hoặc thư mục `assets` thay đổi (sau khi mình build lại trên máy) và bạn đưa file mới lên repo → workflow **tự chạy** luôn.
- Artifacts được giữ **14 ngày** → nhớ tải MP4 về máy.

### Lưu ý
- Workflow đã ghim đúng phiên bản `hyperframes@0.8.181` và bật sẵn `HYPERFRAMES_SKIP_SKILLS=1`, `HYPERFRAMES_NO_UPDATE_CHECK=1` giống lúc render trên laptop → kết quả giống hệt.
- Trước khi render, workflow chạy `node tools/verify.mjs` để chắc chắn đủ 27 dịch vụ + combo + voiceover; nếu thiếu file, job báo đỏ ngay.
- Sửa nội dung về sau: sửa `tools/data.mjs` → `node tools/build.mjs` (đổi lời đọc thì `node tools/vo.mjs`) → copy `index.html` / `assets` mới vào `github-upload` (hoặc sửa thẳng trên repo) → push → server tự render.

---

## Cách 2: Google Colab (miễn phí, không cần GitHub)

Nếu không muốn tạo GitHub, có thể dùng Google Colab (cần tài khoản Google):

1. Vào https://colab.research.google.com → **New notebook**.
2. Bấm biểu tượng thư mục (Files) → kéo-thả file `royal-gaming-cay-thue-github-upload.zip` vào.
3. Dán vào 1 ô lệnh rồi bấm Run:

```bash
!unzip -q -o royal-gaming-cay-thue-github-upload.zip -d proj && cd proj && \
 curl -fsSL https://deb.nodesource.com/setup_22.x | bash - && apt-get install -y -qq nodejs ffmpeg && \
 npx --yes hyperframes@0.8.181 render -o renders/out.mp4 --fps 30 --quality looks
```

4. Tải `proj/renders/out.mp4` ở thanh Files bên trái.

Nhược điểm: Colab có thể ngắt phiên nếu để lâu, tốc độ tùy máy được cấp phát — dùng khi bạn không muốn dùng GitHub.

## Cách 3: HyperFrames Cloud / Cloud Run / AWS Lambda

- `npx hyperframes@0.8.181 cloud render --fps 30` — render trên cloud của HeyGen (không cần Chrome/ffmpeg trên máy), nhưng cần đăng nhập tài khoản HeyGen và có thể tốn credits → **không chắc miễn phí**.
- `hyperframes cloudrun` (Google Cloud Run) / `hyperframes lambda` (AWS Lambda) — cần tài khoản + thẻ thanh toán và cấu hình kỹ thuật; free tier có giới hạn. Không tiện bằng GitHub Actions.

## Cách 4: VPS miễn phí vĩnh viễn (Oracle Cloud Always Free…)

Có thể đăng ký máy ảo miễn phí của Oracle Cloud rồi cài Node + ffmpeg + Chrome để render; mạnh và chủ động nhưng cần thẻ xác minh và cấu hình server — chỉ nên làm nếu bạn định render nhiều video.

---

## Nếu vẫn render trên laptop thì làm sao đỡ lag?

- Đóng Chrome / app nặng trước khi render; không dùng máy trong ~13 phút render.
- Giảm chất lượng tạm: `npx hyperframes@0.8.181 render -o renders/out.mp4 --fps 30 --quality standard` (nhẹ hơn chút, vẫn đẹp).
- Hoặc chuyển hẳn sang GitHub Actions (Cách 1) — laptop không nóng, không lag, tắt máy vẫn render xong.
