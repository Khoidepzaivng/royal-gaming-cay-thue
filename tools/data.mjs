// Nội dung video — nguyên văn từ danh sách shop gửi. Không sửa giá/tên nếu không có yêu cầu mới.
export const SHOP = {
  channel: 'ROYAL GAMING',
  shopName: 'Tờ Nhân Gear 5 Shop',
  tagline: 'Cày nhanh – Uy tín – Bảo mật',
  cta: 'Inbox ngay cho Tờ Nhân Gear 5 Shop',
};

export const GROUPS = [
  {
    id: 'kiem',
    no: '01',
    billTitle: 'KIẾM &\nVẬT PHẨM',
    sub: 'Full Vỏ, CDK, Tam Bảo Kiếm, Yama…',
    tone: 'coral',
    billCap: 'Mục 1: Kiếm & vật phẩm — 9 lựa chọn!',
    items: [
      { name: 'Full Vỏ', price: '150.000₫', tag: 'HOT', icon: 'sword', tone: 'coral', desc: '', cap: 'Full Vỏ 150.000₫ — HOT nhất mục Kiếm!' },
      { name: 'Lấy Good', price: '20.000₫', tag: '', icon: 'dagger', tone: 'leaf', desc: '', cap: 'Lấy Good chỉ 20.000₫ — gọn nhẹ!' },
      { name: 'Huyết Quỷ Thuật', price: '10.000₫', tag: '', icon: 'flame', tone: 'berry', desc: 'Chưa gồm tim', cap: 'Huyết Quỷ Thuật 10.000₫ (chưa gồm tim)' },
      { name: 'Combat V2', price: '30.000₫', tag: '', icon: 'fist', tone: 'lavender', desc: '', cap: 'Combat V2 30.000₫ — chiến tới nào!' },
      { name: 'Song Kiếm CDK', price: '30.000₫', tag: 'BEST', icon: 'crossed', tone: 'sky', desc: '', cap: 'Song Kiếm CDK 30.000₫ — BEST bán chạy!' },
      { name: 'Tam Bảo Kiếm Full', price: '40.000₫', tag: '', icon: 'trident', tone: 'butter', desc: '', cap: 'Tam Bảo Kiếm Full 40.000₫ — đủ bộ!' },
      { name: 'Yama/Tusita', price: '10.000₫', tag: '', icon: 'katana', tone: 'mint', desc: '', cap: 'Yama hoặc Tusita chỉ 10.000₫!' },
      { name: 'Lưỡi Hái/Gitar', price: '15.000₫', tag: '', icon: 'guitar', tone: 'pink', desc: '', cap: 'Lưỡi Hái hay Gitar — 15.000₫!' },
      { name: 'Mỏ Neo/Dragon Stom/Dragon Huts', price: '30.000₫', tag: '', icon: 'anchor', tone: 'coral', desc: 'Chọn 1 món, ghi chú khi đặt', cap: 'Chọn 1 món trong 3 — chỉ 30.000₫!' },
    ],
  },
  {
    id: 'beli',
    no: '02',
    billTitle: 'CÀY TIỀN\n& BELI',
    sub: 'Beli 10M, 20M, 30M, 40M — nhận là giàu',
    tone: 'butter',
    billCap: 'Mục 2: Cày tiền & Beli — 4 gói!',
    items: [
      { name: 'Beli 10M', price: '5.000₫', tag: '', icon: 'coins', tone: 'butter', desc: '', cap: 'Beli 10M chỉ 5.000₫ — rẻ hết nấc!' },
      { name: 'Beli 20M', price: '10.000₫', tag: '', icon: 'coins', tone: 'mint', desc: '', cap: 'Beli 20M 10.000₫ — tiền về đầy túi!' },
      { name: 'Beli 30M', price: '15.000₫', tag: 'HOT', icon: 'coins', tone: 'coral', desc: '', cap: 'Beli 30M 15.000₫ — HOT nhất mục Beli!' },
      { name: 'Beli 40M', price: '20.000₫', tag: '', icon: 'coins', tone: 'sky', desc: '', cap: 'Beli 40M 20.000₫ — giàu sụ!' },
    ],
  },
  {
    id: 'raid',
    no: '03',
    billTitle: 'SEA EVENT\n& RAID',
    sub: 'Raid Thường, Raid Mochi, Lôi V2, Control V2…',
    tone: 'lavender',
    billCap: 'Mục 3: Sea Event & Raid — 5 dịch vụ!',
    items: [
      { name: 'Raid Thường', price: '10.000₫', tag: '', icon: 'raid', tone: 'coral', desc: '', cap: 'Raid Thường 10.000₫ — chiến raid liền!' },
      { name: 'Raid Mochi', price: '20.000₫', tag: '', icon: 'fruit', tone: 'pink', desc: '', cap: 'Raid Mochi 20.000₫ — săn trái Mochi!' },
      { name: 'Lôi V2', price: '40.000₫', tag: '', icon: 'bolt', tone: 'butter', desc: '', cap: 'Lôi V2 40.000₫ — sét đánh cực cháy!' },
      { name: 'Control V2', price: '150.000₫', tag: 'BEST', icon: 'hat', tone: 'lavender', desc: '', cap: 'Control V2 150.000₫ — BEST của mục Raid!' },
      { name: 'Kéo Tym về Tiki/Hidra', price: '20.000₫', tag: '', icon: 'heart', tone: 'berry', desc: '', cap: 'Kéo Tym về Tiki/Hidra chỉ 20.000₫!' },
    ],
  },
  {
    id: 'cap',
    no: '04',
    billTitle: 'CÀY CẤP\n& TỘC V4',
    sub: 'Gạt Cần, Gear, Tộc Cá, Người Máy, Level…',
    tone: 'mint',
    billCap: 'Mục 4: Cày cấp & Tộc V4 — 9 dịch vụ!',
    items: [
      { name: 'Gạt Cần', price: '25.000₫', tag: '', icon: 'lever', tone: 'mint', desc: '', cap: 'Gạt Cần 25.000₫ — chốt liền tay!' },
      { name: 'Gear 1/2/3', price: '15.000₫', tag: '', icon: 'gear', tone: 'sky', desc: 'Mỗi Gear', cap: 'Gear 1/2/3 — 15.000₫ mỗi Gear!' },
      { name: 'Full Gear', price: '100.000₫', tag: 'HOT', icon: 'gear', tone: 'coral', desc: '', cap: 'Full Gear 100.000₫ — HOT, chơi tới bến!' },
      { name: 'Tộc Cá', price: '50.000₫', tag: '', icon: 'fish', tone: 'sky', desc: '', cap: 'Tộc Cá 50.000₫ — lặn sâu bứt phá!' },
      { name: 'Người Máy', price: '200.000₫', tag: '', icon: 'robot', tone: 'lavender', desc: '', cap: 'Người Máy 200.000₫ — hàng khủng đây rồi!' },
      { name: 'Lv 1–Max', price: '90.000₫', tag: '', icon: 'levelup', tone: 'leaf', desc: '', cap: 'Lv 1–Max 90.000₫ — cày thẳng tới Max!' },
      { name: 'Lv 700–Max', price: '50.000₫', tag: '', icon: 'levelup', tone: 'mint', desc: '', cap: 'Lv 700–Max 50.000₫ — lên Max gọn lẹ!' },
      { name: 'Lv 1500–Max', price: '30.000₫', tag: '', icon: 'levelup', tone: 'sky', desc: '', cap: 'Lv 1500–Max 30.000₫ — chạm đỉnh Max!' },
      { name: 'Lv 1800–3000', price: '75.000₫', tag: '', icon: 'levelup', tone: 'lavender', desc: '', cap: 'Lv 1800–3000 75.000₫ — leo top liền!' },
    ],
  },
];

export const COMBO = {
  tag: 'COMBO',
  title: 'COMBO TIẾT KIỆM',
  items: ['Lv Max', 'Sougutar', 'CDK', 'Gạt Cần', '1 Tộc V4'],
  price: '250.000₫',
  ribbon: 'TIẾT KIỆM NHẤT',
  caps: [
    { at: 0.35, until: 2.3, text: 'Combo Lv Max + Sougutar + CDK + Gạt Cần + 1 Tộc V4' },
    { at: 2.5, until: 5.6, text: 'Trọn gói chỉ 250.000₫ — quá hời!' },
    { at: 5.8, text: 'Chi tiết inbox Tờ Nhân Gear 5 Shop!' },
  ],
};

export const ADVICE = {
  kicker: 'LỜI KHUYÊN',
  title: 'NGƯỜI MỚI?\nNGÂN SÁCH HẠN CHẾ?',
  picks: [
    { name: 'Lấy Good', price: '20.000₫', icon: 'dagger', tone: 'leaf', note: ['Gợi ý cho người mới'] },
    { name: 'Beli 10M', price: '5.000₫', icon: 'coins', tone: 'butter', note: ['Gói Beli nhỏ nhất'] },
    { name: 'Combo', price: '250.000₫', icon: 'crown', tone: 'coral', note: ['Lv Max + Sougutar + CDK', '+ Gạt Cần + 1 Tộc V4'] },
  ],
  caps: [
    { at: 0.35, until: 2.2, text: 'Người mới, ngân sách hạn chế?' },
    { at: 2.4, until: 5.2, text: 'Lấy Good 20k, Beli 10M 5k hoặc Combo 250k!' },
    { at: 5.4, text: 'Chọn gói hợp túi — inbox shop ngay!' },
  ],
};

export const CTA = {
  caps: [
    { at: 0.4, until: 2.2, text: 'Còn chần chờ gì nữa?' },
    { at: 2.4, until: 5.2, text: 'Inbox ngay cho Tờ Nhân Gear 5 Shop!' },
    { at: 5.4, text: 'Cày nhanh – Uy tín – Bảo mật!' },
  ],
};

export const INTRO = {
  caps: [
    { at: 0.35, until: 3.2, text: 'Cày thuê Blox Fruits giá rẻ, nhanh gọn!' },
    { at: 3.45, until: 5.3, text: 'Tờ Nhân Gear 5 Shop — Royal Gaming!' },
    { at: 5.45, text: 'Xem bảng giá ngay nào!' },
  ],
  chips: ['KIẾM', 'BELI', 'RAID', 'TỘC V4', 'COMBO'],
};

export const TIMING = {
  intro: 6.5,
  billboard: 3.5,
  card: 2.8,
  combo: 8.5,
  advice: 7.5,
  cta: 7.9,
};
