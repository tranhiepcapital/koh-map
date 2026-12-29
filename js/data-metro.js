// Dữ liệu mạng lưới đường sắt đô thị (Metro) và vùng phát triển đô thị gắn với giao thông công cộng (TOD)
// Tham chiếu Quy hoạch TP.HCM thời kỳ 2021–2030, tầm nhìn đến 2050 (QĐ 1711/QĐ-TTg).
// Chỉ mang tính chất tham khảo định hướng, ranh giới chi tiết theo đồ án từng thời kỳ.

window.KOH_METRO_LINES = [
  {
    id: "metro-1",
    code: "1",
    name: "Tuyến Metro số 1 (Bến Thành – Suối Tiên)",
    shortName: "Tuyến 1 · Bến Thành – Suối Tiên",
    status: "Đã vận hành",
    color: "#14b8a6",
    dashed: false,
    stations: [
      { name: "Ga Bến Thành", lng: 106.6980, lat: 10.7712, line: "1" },
      { name: "Ga Nhà hát Thành phố", lng: 106.7034, lat: 10.7768, line: "1" },
      { name: "Ga Ba Son", lng: 106.7073, lat: 10.7815, line: "1" },
      { name: "Ga Công viên Văn Thánh", lng: 106.7166, lat: 10.7962, line: "1" },
      { name: "Ga Tân Cảng", lng: 106.7236, lat: 10.7987, line: "1" },
      { name: "Ga Thảo Điền", lng: 106.7336, lat: 10.8005, line: "1" },
      { name: "Ga An Phú", lng: 106.7422, lat: 10.8022, line: "1" },
      { name: "Ga Rạch Chiếc", lng: 106.7556, lat: 10.8087, line: "1" },
      { name: "Ga Phước Long", lng: 106.7628, lat: 10.8214, line: "1" },
      { name: "Ga Bình Thái", lng: 106.7676, lat: 10.8327, line: "1" },
      { name: "Ga Thủ Đức", lng: 106.7745, lat: 10.8464, line: "1" },
      { name: "Ga Khu Công nghệ cao", lng: 106.7888, lat: 10.8592, line: "1" },
      { name: "Ga Đại học Quốc gia", lng: 106.8025, lat: 10.8664, line: "1" },
      { name: "Ga Bến xe Suối Tiên", lng: 106.8142, lat: 10.8794, line: "1" }
    ]
  },
  {
    id: "metro-2",
    code: "2",
    name: "Tuyến Metro số 2 (Bến Thành – Tham Lương)",
    shortName: "Tuyến 2 · Bến Thành – Tham Lương",
    status: "Đang triển khai",
    color: "#3b82f6",
    dashed: false,
    stations: [
      { name: "Ga Bến Thành", lng: 106.6980, lat: 10.7712, line: "2" },
      { name: "Ga Tao Đàn", lng: 106.6922, lat: 10.7742, line: "2" },
      { name: "Ga Dân Chủ", lng: 106.6820, lat: 10.7779, line: "2" },
      { name: "Ga Hòa Hưng", lng: 106.6758, lat: 10.7834, line: "2" },
      { name: "Ga Lê Thị Riêng", lng: 106.6660, lat: 10.7876, line: "2" },
      { name: "Ga Phạm Văn Hai", lng: 106.6602, lat: 10.7915, line: "2" },
      { name: "Ga Bảy Hiền", lng: 106.6534, lat: 10.7938, line: "2" },
      { name: "Ga Nguyễn Hồng Đào", lng: 106.6442, lat: 10.7975, line: "2" },
      { name: "Ga Bà Quẹo", lng: 106.6352, lat: 10.8045, line: "2" },
      { name: "Ga Phạm Văn Bạch", lng: 106.6308, lat: 10.8152, line: "2" },
      { name: "Ga Tân Bình", lng: 106.6275, lat: 10.8240, line: "2" }
    ]
  },
  {
    id: "metro-2-ext",
    code: "2B",
    name: "Tuyến Metro số 2 nhánh Thủ Thiêm",
    shortName: "Tuyến 2 · Bến Thành – Thủ Thiêm",
    status: "Định hướng quy hoạch",
    color: "#60a5fa",
    dashed: true,
    stations: [
      { name: "Ga Bến Thành", lng: 106.6980, lat: 10.7712, line: "2" },
      { name: "Ga Cung Thiếu nhi", lng: 106.7165, lat: 10.7720, line: "2" },
      { name: "Ga Bình Khánh", lng: 106.7315, lat: 10.7794, line: "2" },
      { name: "Ga Thủ Thiêm", lng: 106.7438, lat: 10.7862, line: "2" }
    ]
  },
  {
    id: "metro-6",
    code: "6",
    name: "Tuyến Metro số 6 (Bà Quẹo – Sân bay T3 – Bình Triệu – Phú Hữu)",
    shortName: "Tuyến 6 · Vành đai Sân bay – Phú Hữu",
    status: "Định hướng quy hoạch",
    color: "#f97316",
    dashed: true,
    stations: [
      { name: "Ga Bà Quẹo", lng: 106.6352, lat: 10.8045, line: "6" },
      { name: "Ga Nhà ga T3", lng: 106.6520, lat: 10.8126, line: "6" },
      { name: "Ga Công viên Gia Định", lng: 106.6762, lat: 10.8148, line: "6" },
      { name: "Ga Nguyễn Xí", lng: 106.7042, lat: 10.8184, line: "6" },
      { name: "Ga Bình Triệu", lng: 106.7176, lat: 10.8266, line: "6" },
      { name: "Ga Linh Đông", lng: 106.7445, lat: 10.8380, line: "6" },
      { name: "Ga Bình Thái", lng: 106.7676, lat: 10.8327, line: "6" },
      { name: "Ga Khu Công nghệ cao (nhánh 6)", lng: 106.7885, lat: 10.8225, line: "6" },
      { name: "Ga Phú Hữu", lng: 106.7924, lat: 10.7935, line: "6" }
    ]
  },
  {
    id: "metro-4",
    code: "4",
    name: "Tuyến Metro số 4 (Thạnh Xuân – Công viên Lê Văn Tám – Quận 7)",
    shortName: "Tuyến 4 · Bắc – Nam trung tâm",
    status: "Định hướng quy hoạch",
    color: "#a855f7",
    dashed: true,
    stations: [
      { name: "Ga Ngã tư Ga", lng: 106.6805, lat: 10.8610, line: "4" },
      { name: "Ga Công viên Gia Định", lng: 106.6762, lat: 10.8148, line: "4" },
      { name: "Ga Phú Nhuận", lng: 106.6860, lat: 10.7988, line: "4" },
      { name: "Ga Công viên Lê Văn Tám", lng: 106.6938, lat: 10.7885, line: "4" },
      { name: "Ga Bến Thành", lng: 106.6980, lat: 10.7712, line: "4" },
      { name: "Ga Khánh Hội", lng: 106.7012, lat: 10.7582, line: "4" },
      { name: "Ga Tân Hưng", lng: 106.7008, lat: 10.7422, line: "4" },
      { name: "Ga Nguyễn Văn Linh", lng: 106.7025, lat: 10.7285, line: "4" }
    ]
  },
  {
    id: "metro-3",
    code: "3",
    name: "Tuyến Metro số 3 (Bến Thành – Chợ Lớn – Bến xe Miền Tây)",
    shortName: "Tuyến 3 · Bến Thành – Chợ Lớn",
    status: "Định hướng quy hoạch",
    color: "#ec4899",
    dashed: true,
    stations: [
      { name: "Ga Bến Thành", lng: 106.6980, lat: 10.7712, line: "3" },
      { name: "Ga Ngã 6 Cộng Hòa", lng: 106.6822, lat: 10.7640, line: "3" },
      { name: "Ga Chợ Lớn", lng: 106.6552, lat: 10.7505, line: "3" },
      { name: "Ga Bến xe Miền Tây", lng: 106.6184, lat: 10.7412, line: "3" }
    ]
  }
];

window.KOH_TOD_ZONES = [
  {
    id: "tod-ben-thanh",
    name: "TOD Bến Thành",
    status: "Trọng điểm trung tâm",
    center: [106.6980, 10.7712],
    areaHa: 45,
    polygon: [
      [106.6928, 10.7745], [106.7024, 10.7748], [106.7038, 10.7676],
      [106.6942, 10.7672], [106.6928, 10.7745]
    ]
  },
  {
    id: "tod-thu-thiem",
    name: "TOD Thủ Thiêm",
    status: "Đang lập đồ án",
    center: [106.7438, 10.7862],
    areaHa: 120,
    polygon: [
      [106.7365, 10.7918], [106.7495, 10.7914], [106.7512, 10.7812],
      [106.7380, 10.7808], [106.7365, 10.7918]
    ]
  },
  {
    id: "tod-rach-chiec",
    name: "TOD Rạch Chiếc (đang trình)",
    status: "Ưu tiên giai đoạn 1",
    center: [106.7556, 10.8087],
    areaHa: 160,
    polygon: [
      [106.7485, 10.8145], [106.7625, 10.8148], [106.7632, 10.8025],
      [106.7490, 10.8022], [106.7485, 10.8145]
    ]
  },
  {
    id: "tod-phuoc-long",
    name: "TOD Phước Long (đang trình)",
    status: "Ưu tiên giai đoạn 1",
    center: [106.7628, 10.8214],
    areaHa: 145,
    polygon: [
      [106.7560, 10.8268], [106.7695, 10.8265], [106.7698, 10.8162],
      [106.7565, 10.8165], [106.7560, 10.8268]
    ]
  },
  {
    id: "tod-suoi-tien",
    name: "TOD Suối Tiên (đang trình)",
    status: "Cửa ngõ phía Đông",
    center: [106.8142, 10.8794],
    areaHa: 110,
    polygon: [
      [106.8075, 10.8842], [106.8205, 10.8840], [106.8210, 10.8745],
      [106.8080, 10.8748], [106.8075, 10.8842]
    ]
  },
  {
    id: "tod-tan-binh",
    name: "TOD Tân Bình · Tây Bắc",
    status: "Gắn tuyến Metro 2",
    center: [106.6275, 10.8240],
    areaHa: 95,
    polygon: [
      [106.6202, 10.8295], [106.6335, 10.8290], [106.6340, 10.8185],
      [106.6210, 10.8190], [106.6202, 10.8295]
    ]
  }
];
