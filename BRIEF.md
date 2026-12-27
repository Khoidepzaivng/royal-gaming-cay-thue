---
workflow: general-video
flow: automation
storyboard: no
message: "Cày thuê Blox Fruits giá rẻ, nhanh gọn, làm tận tay — inbox Tờ Nhân Gear 5 Shop (Royal Gaming)"
destination: tiktok-reels-shorts
aspect: 1080x1920
language: vi
length: 120s
angle: price-menu showcase
---

## Intent

Video quảng cáo 120 giây cho dịch vụ cày thuê Blox Fruits của **Tờ Nhân Gear 5 Shop** (kênh **Royal Gaming**), phong cách Roblox Night Town lấy cảm hứng từ video mẫu người dùng gửi: thị trấn đồ chơi khối hộp 3D về đêm, trời navy đầy sao, dây đèn bokeh, cờ tam giác, bảng hiệu đen chữ trắng, phụ đề vàng viền đen, nhịp nhanh vui nhộn. Người xem: người chơi Blox Fruits trẻ, xem trên TikTok/Reels/Shorts dạng dọc, cần thấy đủ tên dịch vụ + giá để nhắn tin đặt.

## Assets

- assets/logo.jpg — logo kênh Royal Gaming (Cày Thuê), ảnh vuông 1600×1600 do người dùng gửi; dùng trong badge góc trên trái, intro và CTA.
- frame.md — design spec (Roblox Night Town) adopt từ thư viện Motion Studio.

## Customizations

- Toàn bộ tên dịch vụ, mô tả, tag HOT/BEST/COMBO và giá lấy nguyên văn từ danh sách shop gửi (27 dịch vụ + 1 combo).
- Combo spotlight: Lv Max + Sougutar + CDK + Gạt Cần + 1 Tộc V4 = 250.000₫.
- Lời khuyên cho người mới / ngân sách hạn chế: Lấy Good 20.000₫, Beli 10M 5.000₫, hoặc Combo 250.000₫.
- Nhạc nền không lời tạo local bằng Motion Studio `music.mjs` (mood vibes, `assets/music.wav`).
- Voiceover tiếng Việt (giọng nữ, Google Translate TTS `tl=vi`, `assets/voice.wav`) được thêm theo yêu cầu người dùng — 39 câu bám từng scene, căn tốc độ ≤ 1.33× để khớp thẻ 2,8 giây; nhạc nền tự duck còn 36% khi có giọng đọc (lane `data-automation` trên `#bgm`), fade-out 1,6 giây cuối. Kịch bản: `VO-SCRIPT.md`, script tạo: `tools/vo.mjs`.

## Notes

- Không dùng logo/nhân vật/hình ảnh có bản quyền của Roblox hay Blox Fruits; nhân vật khối hộp và icon được vẽ lại bằng CSS/SVG.
- Người dùng không cung cấp link Facebook/Zalo/hotline → CTA dùng "Inbox ngay cho Tờ Nhân Gear 5 Shop".
- Chữ trên hình tiếng Việt, giữ thuật ngữ game (Beli, Raid, Gear, CDK, V4…).
- Thời lượng chốt 120 giây (người dùng xin dài hơn 90 giây).
- Người dùng nhắn "OK bạn làm video đi nhé mình đi học bài" → chạy automation, tự quyết các gate và xuất MP4 luôn.
