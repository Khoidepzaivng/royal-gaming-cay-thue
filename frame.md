---
version: alpha
name: Roblox Night Town — Frame (video / frame layer)
description: >
  Thế giới game 3D blocky kiểu Roblox về đêm: trời navy đầy sao, dây đèn bokeh màu pastel,
  cờ tam giác nhiều màu, bảng đen chữ trắng to đậm và phụ đề vàng viền đen. Năng lượng game
  trailer vui, bouncy, rực rỡ.
unit: the frame — 1080×1920 primary (9:16 vertical); 16:9 and 1:1 documented
principle: blocky 3D toy world · night sky + warm lights · bold rounded type · yellow outlined captions

colors:
  night-top: "#020F31"
  night-mid: "#0F1746"
  night-glow: "#1E2C6B"
  billboard: "#101216"
  board-ink: "#F5F6F8"
  butter: "#FFD21F"
  outline: "#06080E"
  street: "#544B4C"
  asphalt: "#6E6662"
  leaf: "#1FAA4B"
  coral: "#FF7A45"
  berry: "#D9364F"
  mint: "#6FE0C2"
  pink: "#FF8FB3"
  lavender: "#A98BFF"
  sky: "#7CC6F2"
  skin: "#C98B5E"
  white: "#FFFFFF"
  muted: "#9AA3C7"

borders: { primary: "4px solid outline", subtle: "2px solid rgba(255,255,255,0.14)", none: "none" }
shadows:
  board: "0 22px 60px rgba(0,0,0,0.55)"
  block: "inset 0 10px 0 rgba(255,255,255,0.18), inset 0 -14px 0 rgba(0,0,0,0.28), 0 14px 28px rgba(0,0,0,0.45)"
  pill: "0 6px 0 outline"
  lamp: "0 0 28px 10px var(--lamp-color, #FFE9A6)"

typography:
  # — reading ramp (Be Vietnam Pro) —
  body:        { fontFamily: "Be Vietnam Pro", cqw: 2.5, weight: 500, lineHeight: 1.45 }
  body-strong: { fontFamily: "Be Vietnam Pro", cqw: 2.7, weight: 700, lineHeight: 1.35 }
  meta:        { fontFamily: "Be Vietnam Pro", cqw: 2.2, weight: 600, lineHeight: 1.4 }
  # — display ramp (Baloo 2, chunky rounded, uppercase for boards) —
  badge:       { fontFamily: "Baloo 2", cqw: 3.2, weight: 700, lineHeight: 1.2, tracking: "0.01em" }
  label:       { fontFamily: "Baloo 2", cqw: 3.4, weight: 700, lineHeight: 1.2 }
  card-title:  { fontFamily: "Baloo 2", cqw: 4.6, weight: 800, lineHeight: 1.15 }
  price:       { fontFamily: "Baloo 2", cqw: 5.6, weight: 800, lineHeight: 1.05 }
  subtitle:    { fontFamily: "Baloo 2", cqw: 6.2, weight: 800, lineHeight: 1.15 }
  billboard:   { fontFamily: "Baloo 2", cqw: 7.6, weight: 800, lineHeight: 1.08, tracking: "0.01em" }
  headline:    { fontFamily: "Baloo 2", cqw: 9.5, weight: 800, lineHeight: 1.05 }
  display:     { fontFamily: "Baloo 2", cqw: 12.5, weight: 800, lineHeight: 1.0 }

spacing:
  pad-slide: "4.5cqw"
  radius: "22px"
  radius-lg: "34px"
  radius-pill: "999px"

components:
  billboard:
    backgroundColor: "{colors.billboard}"
    border: "2px solid rgba(255,255,255,0.10)"
    rounded: "{spacing.radius-lg}"
    shadow: "{shadows.board}"
    typography: "{typography.billboard} / {typography.headline} / {typography.display}"
    description: "Bảng đen khổng lồ giữa quảng trường, chữ trắng đậm viết hoa, căn giữa; điểm nhấn vàng cho 1 từ khoá."
  subtitle-caption:
    fontFamily: "Baloo 2"
    weight: 800
    size: "{typography.subtitle}"
    color: "{colors.butter}"
    stroke: "0.9cqw {colors.outline}"
    shadow: "0 0.6cqw 0 {colors.outline}"
    placement: "1/3 dưới khung hình, căn giữa, tối đa 2 dòng"
    description: "Phụ đề vàng viền đen kiểu video ngắn, bật từng cụm từ, không che mặt nhân vật."
  badge-pill:
    backgroundColor: "rgba(255,255,255,0.92)"
    textColor: "{colors.billboard}"
    rounded: "{spacing.radius-pill}"
    padding: "1.4cqw 3cqw"
    typography: "{typography.badge}"
    description: "Nhãn tên shop ở góc trên bên trái (thay cho watermark kênh của video gốc)."
  price-tag:
    backgroundColor: "{colors.butter}"
    textColor: "{colors.outline}"
    border: "3px solid {colors.outline}"
    rounded: "{spacing.radius-pill}"
    shadow: "{shadows.pill}"
    typography: "{typography.price}"
    description: "Tem giá vàng chunky, chữ đen, bóng đổ cứng — điểm nhấn số tiền."
  sign-card:
    backgroundColor: "{colors.board-ink}"
    textColor: "{colors.billboard}"
    rounded: "{spacing.radius}"
    shadow: "{shadows.board}"
    description: "Thẻ dịch vụ nền trắng giống biển hiệu trong video gốc: icon khối màu, tên dịch vụ Baloo 2 đậm, mô tả ngắn Be Vietnam Pro, tem giá vàng."
  block-panel:
    backgroundColor: "{colors.night-mid}"
    textColor: "{colors.white}"
    rounded: "{spacing.radius}"
    description: "Panel nền xanh đêm cho bảng liệt kê nhiều dòng, chữ trắng, dòng giá vàng."
  block-character:
    description: "Nhân vật khối hộp kiểu Roblox (đầu vuông, thân và tay chân hình hộp chữ nhật) dựng bằng CSS/SVG, bevel sáng trên + tối dưới, mắt chấm đen, miệng cong; không dùng nhân vật hay logo có bản quyền."
  ornament-layer:
    items: "sao trời nhấp nháy, dây đèn bokeh pastel (pink/mint/butter/lavender), cờ tam giác nhiều màu, bóng bay, confetti"
    placement: "trời đêm phía trên, dây đèn vắt chéo, cờ ngang tầm mái nhà, bóng bay cạnh nhân vật"
    description: "Lớp trang trí tạo không khí lễ hội; đèn có quầng sáng mềm, sao nhỏ li ti."
---

# Roblox Night Town — Frame (video / frame layer)

## Overview

Một **thị trấn đồ chơi 3D blocky kiểu Roblox về đêm** — mọi thứ được ghép từ các khối hộp bo góc nhẹ với bevel sáng ở mặt trên và tối ở mặt dưới. Bầu trời navy chuyển sắc từ `{colors.night-top}` lên `{colors.night-mid}`, rải sao trắng nhỏ và dây đèn bokeh pastel phát sáng mềm. Cờ tam giác nhiều màu giăng ngang, bóng bay và confetti tạo cảm giác lễ hội.

Chữ là nhân vật chính: **Baloo 2** đậm, tròn, chunky cho mọi tiêu đề, bảng hiệu và phụ đề; **Be Vietnam Pro** cho thân bài và mô tả. Bảng hiệu đen `{colors.billboard}` chữ trắng in hoa như màn hình quảng trường; phụ đề **vàng `{colors.butter}` viền đen dày** nằm ở 1/3 dưới khung hình. Điểm nhấn nóng: tem giá vàng, nút kêu gọi màu cam san hô.

Cảm giác: game trailer vui nhộn, bouncy, dễ thương nhưng vẫn rõ ràng như một bảng giá dịch vụ.

## The Frame

- **Chính:** 1080×1920 (9:16 dọc) — giống video tham chiếu, dùng cho TikTok/Reels/Shorts.
- **Khác:** 1920×1080 (16:9) và 1080×1080 (1:1) khi cần.
- **Safe area:** `pad-slide` ~4.5cqw hai bên; chừa 14cqw trên cùng (badge shop) và 16cqw dưới cùng (UI nền tảng).
- Container gốc đặt `container-type: size`; mọi đơn vị theo khung dùng `cqw`/`cqh`. Viền và bo góc giữ px cố định.

## Colors

- **Nền trời:** gradient dọc `{colors.night-top}` → `{colors.night-mid}`, quầng sáng tím xanh `{colors.night-glow}` quanh đường chân trời.
- **Mặt đất / đường:** `{colors.street}` và `{colors.asphalt}` với vệt sáng ấm hắt từ đèn.
- **Bảng hiệu:** nền `{colors.billboard}`, chữ `{colors.board-ink}` trắng ngà; từ khoá nhấn bằng `{colors.butter}`.
- **Phụ đề:** vàng `{colors.butter}`, viền + bóng đổ cứng `{colors.outline}`.
- **Màu vui (đèn, cờ, bóng bay, icon, nhân vật):** `{colors.leaf}`, `{colors.coral}`, `{colors.berry}`, `{colors.mint}`, `{colors.pink}`, `{colors.lavender}`, `{colors.sky}`, `{colors.skin}` — dùng thoải mái cho đồ vật và nhân vật, không dùng làm nền toàn khung.
- **Nền thẻ/thông tin:** `{colors.board-ink}` (biển trắng) hoặc `{colors.night-mid}` (panel tối); chữ tương ứng đen hoặc trắng.

## Typography

- **Display (Baloo 2 700–800):** badge, label, card-title, price, subtitle, billboard, headline, display. Chữ tròn, dày, thân thiện; tiêu đề bảng hiệu viết HOA; phụ đề viết thường hoặc hoa nhẹ theo nhịp.
- **Reading (Be Vietnam Pro 500–700):** body, body-strong, meta — mô tả dịch vụ, ghi chú, lưu ý.
- **Sàn legibility:** chữ đọc ≥ 2.4cqw (≈26px trên khung 1080); giá và tiêu đề ≥ 4.6cqw; phụ đề ≥ 6.2cqw.
- **Fit-to-measure:** tiêu đề bảng hiệu tối đa 2–3 dòng, không tràn lề; từ dài như "CONTROL V2" giảm còn 8–9cqw nếu cần.
- Không dùng font thứ ba; không in nghiêng Baloo 2.

## Depth & Surface

- **Khối 3D giả bằng bevel:** mặt trên sáng hơn 18%, mặt dưới tối hơn 28%, đổ bóng mềm xuống dưới — mọi bảng, thẻ, nhân vật đều có cảm giác khối hộp.
- **Bảng hiệu / thẻ:** bóng đổ mềm lớn `{shadows.board}`, viền sáng mảnh phía trên.
- **Đèn:** quầng sáng mềm (blur) là ngoại lệ duy nhất được phép; không blur cho chữ hay thẻ.
- **Tem giá:** bóng đổ cứng 6px màu `{colors.outline}` để bật khỏi nền.
- Không gradient kim loại, không bóng kính phức tạp; tối đa 2 lớp chiều sâu mỗi vật.

## Shapes

- Bo góc thẻ 22px, bảng hiệu 34px, tem/badge pill tròn 999px.
- Nhân vật: đầu hộp vuông bo nhẹ, thân hộp chữ nhật, tay chân hộp dài, tóc/đạo cụ là các khối hộp nhỏ xếp lớp.
- Biểu tượng dịch vụ: khối màu đơn giản (kiếm, đồng xu, ngọn lửa, khiên, mũ) ghép từ hình chữ nhật bo góc — không dùng logo hay nhân vật có bản quyền.

## Frame Treatments

### 1 · Cover (mở đầu · 0–4s · bảng hiệu giữa trời đêm)
Bầu trời sao + dây đèn + cờ; bảng đen khổng lồ giữa khung với chữ trắng "CÀY THUÊ BLOX FRUITS" (hoặc tiêu đề tương đương), badge shop góc trên trái, phụ đề vàng phía dưới, nhân vật khối hai bên pop vào.

### 2 · Category billboard (chuyển mục · 2–3s mỗi mục)
Bảng hiệu đen mới trượt/zoom vào giữa khung: số thứ tự + tên nhóm dịch vụ (KIẾM, BELI, RAID, TỘC V4, LEVEL, COMBO) + 1 dòng mô tả ngắn; nền là cảnh thị trấn parallax nhẹ.

### 3 · Service cards (danh sách dịch vụ · 2–6 thẻ mỗi cảnh)
Biển trắng `sign-card` xếp dọc (hoặc 2 cột) trong khung: icon khối màu, tên dịch vụ Baloo 2, mô tả ngắn Be Vietnam Pro, tem giá vàng bên phải. Thẻ lần lượt trượt-bật vào, thẻ HOT/BEST/COMBO có ribbon màu.

### 4 · Price spotlight (nhấn giá · 1–2s)
Một tem giá vàng phóng to giữa khung kèm tên dịch vụ phía trên, bảng đen phía sau, phụ đề vàng bên dưới; con số đếm nhảy hoặc scale bouncy.

### 5 · Character beat (nhân vật · chèn giữa các mục)
Nhân vật khối Roblox-style cận cảnh (mặt biểu cảm: mắt tròn, mày nhướng, miệng cười/há), bảng hiệu nhỏ cạnh đầu, phụ đề vàng; dùng để phá nhịp danh sách dài.

### 6 · Combo spotlight (combo · 4–5s)
Bảng đen + thẻ combo lớn: tên combo, danh sách quà kèm dấu ✓, tem giá 250.000₫ cực to, ribbon "TIẾT KIỆM NHẤT".

### 7 · Closing CTA (kết · 4–5s)
Bảng hiệu đen "INBOX NGAY" / "TỜ NHÂN GEAR 5 SHOP", dàn nhân vật vẫy tay, bóng bay, confetti, phụ đề vàng kêu gọi; badge shop sáng lên.

## Motion notes

- **Camera:** mỗi cảnh là một mặt phẳng 3D (perspective) trôi chậm — push-in, pan ngang, parallax nhiều lớp (trời sao xa chậm, đèn giữa, thẻ gần nhanh).
- **Vào cảnh:** thẻ/bảng hiệu pop-in bằng spring overshoot (scale 0.85 → 1.04 → 1.0, 380–520ms), so le nhau 60–90ms.
- **Phụ đề vàng:** từng cụm từ bật lên (scale 0.7 → 1.08 → 1, 180ms) rồi giữ; không fade mờ dần.
- **Chuyển cảnh:** cắt nhanh theo nhịp nhạc; giữa các mục dùng zoom-punch hoặc whip pan 250–350ms, không dùng crossfade chậm.
- **Đèn & sao:** nhấp nháy nhẹ so le (opacity 0.55–1, chu kỳ 1.2–2.4s); bóng bay trôi lên chậm 8–20px/s; confetti rơi xoay nhẹ ở cảnh kết.
- **Nhân vật:** idle bounce nhẹ (translateY ±1.5%, 1.2s), thỉnh thoảng nghiêng đầu; không cử động phức tạp.
- **Tempo:** nhịp nhanh, vui; mỗi 2–3 giây có một thay đổi thị giác (thẻ mới, tem giá, nhân vật, chuyển mục).

## Composition Rules

### Do
- Luôn đặt chữ quan trọng trên bảng đen hoặc thẻ trắng để tương phản mạnh.
- Dùng Baloo 2 cho tiêu đề/giá/phụ đề, Be Vietnam Pro cho mô tả.
- Giữ phụ đề vàng viền đen ở 1/3 dưới, tối đa 2 dòng, mỗi cảnh 1 phụ đề chính.
- Cho mọi giá tiền một tem vàng; giá luôn đúng định dạng `150.000₫`.
- Mỗi cảnh chỉ 1 tiêu điểm lớn (bảng hiệu, tem giá, hoặc nhân vật) + tối đa 4–6 thẻ dịch vụ.
- Lấp khung bằng trời sao, đèn, cờ, bóng bay — không để mảng đen trống.

### Don't
- Không dùng logo, nhân vật, hình ảnh chụp từ Blox Fruits/Roblox thật; chỉ vẽ khối nguyên bản lấy cảm hứng.
- Không nhồi quá 6 thẻ dịch vụ một cảnh; không để chữ mô tả dưới 2.4cqw.
- Không dùng nền trắng phẳng toàn khung kiểu slide công ty; không dùng font mảnh, không italic.
- Không dùng chuyển cảnh fade chậm, không blur chữ.
- Không bịa giá, không đổi số tiền so với danh sách shop đưa.
- Không sao chép watermark "ViralExplainers.com" hay bố cục chính xác của video gốc.

## Aspect-Ratio Behavior

| Treatment | 9:16 (chính) | 16:9 | 1:1 |
| --- | --- | --- | --- |
| Cover | bảng hiệu giữa, nhân vật 2 bên | bảng hiệu giữa, nhân vật 2 bên rộng hơn | bảng hiệu giữa, 1–2 nhân vật |
| Category billboard | 1 cột, chữ 2–3 dòng | bảng hiệu ngang | bảng hiệu vuông |
| Service cards | 1 cột (hoặc 2 cột thẻ gọn) | lưới 2–3 cột | lưới 2 cột |
| Price spotlight | tem giá giữa | tem giá giữa | tem giá giữa |
| Closing CTA | dàn nhân vật dưới bảng hiệu | dàn nhân vật ngang | 2–3 nhân vật |

## Approved Real Entities

Shop: **Tờ Nhân Gear 5 Shop**. Không có logo file: dùng badge chữ trong pill, không tự bịa logo. Không dùng IP hình ảnh của Roblox hay Blox Fruits.

## Numerals & Claims (hard rule)

Mọi tên dịch vụ, mô tả và giá phải lấy **nguyên văn** từ danh sách shop cung cấp; không tự bịa thêm giá, không làm tròn, không thêm dịch vụ không có trong danh sách. Ghi chú "giá mỗi Gear" giữ đúng. Tag HOT/BEST/COMBO dùng đúng như shop ghi.

## Pre-Render Self-Audit

- **Squint** — mỗi cảnh có 1 tiêu điểm lớn rõ ràng (bảng hiệu / tem giá / nhân vật).
- **Contrast** — chữ trắng trên bảng đen, chữ đen trên thẻ trắng, phụ đề vàng viền đen; không chữ tối trên nền tối.
- **Color** — bầu trời navy + đèn pastel + tem vàng; màu vui chỉ nằm ở đồ vật/nhân vật/icon.
- **Type** — Baloo 2 cho display, Be Vietnam Pro cho body; đủ dấu tiếng Việt, không lỗi font.
- **Depth** — bevel khối + bóng mềm; chỉ đèn được blur.
- **Fabrication** — mọi giá và tên dịch vụ khớp 100% danh sách shop.

## Known Gaps

- Đây là phong cách **lấy cảm hứng** từ video tham chiếu (màu sắc, bố cục, chuyển động, không khí), không sao chép cảnh quay hay tài sản 3D thật; nhân vật được vẽ lại bằng khối CSS/SVG.
- Font Baloo 2 và Be Vietnam Pro tải từ Google Fonts, cần mạng khi render lần đầu.
- Chưa có logo và thông tin liên hệ của shop; dùng badge tên shop, CTA "Inbox" chung.

Made from: video tham chiếu "How To Make In This Town Videos (Roblox Animation).mp4" (26.6s, 720×1280, 30fps). What the user likes: "phong cách này" — thế giới Roblox 3D về đêm, đèn dây, bảng đen chữ trắng, phụ đề vàng viền đen, nhịp bouncy (sẽ chỉnh theo xác nhận của người dùng).
