// Dữ liệu ranh giới quận/phường, phân khu quy hoạch sử dụng đất, mô hình 3D & điểm đến TP.HCM
// Phục vụ ứng dụng mã nguồn mở Koh Map.

window.KOH_DISTRICTS = [
  {
    id: "quan-1", name: "Quận 1", core: true, center: [106.6990, 10.7756], zoom: 14.3,
    wards: ["Bến Nghé", "Bến Thành", "Đa Kao", "Tân Định", "Phạm Ngũ Lão", "Nguyễn Thái Bình", "Cầu Ông Lãnh", "Cô Giang", "Nguyễn Cư Trinh"],
    polygon: [[106.6852, 10.7935], [106.7062, 10.7918], [106.7095, 10.7785], [106.7066, 10.7695], [106.6952, 10.7618], [106.6838, 10.7640], [106.6885, 10.7742], [106.6920, 10.7852], [106.6852, 10.7935]]
  },
  {
    id: "quan-3", name: "Quận 3", core: true, center: [106.6845, 10.7825], zoom: 14.5,
    wards: ["Võ Thị Sáu", "Phường 1", "Phường 2", "Phường 4", "Phường 5", "Phường 9", "Phường 10", "Phường 11", "Phường 14"],
    polygon: [[106.6745, 10.7928], [106.6882, 10.7942], [106.6955, 10.7862], [106.6922, 10.7755], [106.6815, 10.7695], [106.6755, 10.7768], [106.6728, 10.7852], [106.6745, 10.7928]]
  },
  {
    id: "quan-4", name: "Quận 4", core: true, center: [106.7025, 10.7580], zoom: 14.4,
    wards: ["Phường 1", "Phường 2", "Phường 4", "Phường 6", "Phường 12", "Phường 13", "Phường 18"],
    polygon: [[106.6880, 10.7575], [106.7055, 10.7685], [106.7160, 10.7605], [106.7145, 10.7495], [106.6960, 10.7505], [106.6880, 10.7575]]
  },
  {
    id: "quan-5", name: "Quận 5", core: true, center: [106.6695, 10.7555], zoom: 14.4,
    wards: ["Phường 1", "Phường 2", "Phường 4", "Phường 5", "Phường 7", "Phường 9", "Phường 11", "Phường 14"],
    polygon: [[106.6545, 10.7585], [106.6820, 10.7645], [106.6845, 10.7545], [106.6660, 10.7468], [106.6525, 10.7498], [106.6545, 10.7585]]
  },
  {
    id: "quan-10", name: "Quận 10", core: true, center: [106.6695, 10.7725], zoom: 14.4,
    wards: ["Phường 1", "Phường 4", "Phường 8", "Phường 10", "Phường 12", "Phường 13", "Phường 14", "Phường 15"],
    polygon: [[106.6555, 10.7805], [106.6752, 10.7825], [106.6815, 10.7725], [106.6765, 10.7625], [106.6565, 10.7640], [106.6555, 10.7805]]
  },
  {
    id: "binh-thanh", name: "Bình Thạnh", core: true, center: [106.7095, 10.8055], zoom: 13.6,
    wards: ["Phường 1", "Phường 2", "Phường 11", "Phường 14", "Phường 17", "Phường 19", "Phường 22", "Phường 25", "Phường 26", "Phường 28"],
    polygon: [[106.6895, 10.8185], [106.7185, 10.8245], [106.7315, 10.8065], [106.7235, 10.7905], [106.7055, 10.7875], [106.6910, 10.8015], [106.6895, 10.8185]]
  },
  {
    id: "phu-nhuan", name: "Phú Nhuận", core: true, center: [106.6805, 10.7995], zoom: 14.4,
    wards: ["Phường 1", "Phường 2", "Phường 5", "Phường 7", "Phường 8", "Phường 9", "Phường 11", "Phường 15"],
    polygon: [[106.6685, 10.8065], [106.6915, 10.8068], [106.6928, 10.7932], [106.6735, 10.7918], [106.6685, 10.8065]]
  },
  {
    id: "tan-binh", name: "Tân Bình", core: false, center: [106.6525, 10.8015], zoom: 13.4,
    wards: ["Phường 1", "Phường 2", "Phường 4", "Phường 12", "Phường 13", "Phường 14", "Phường 15"],
    polygon: [[106.6265, 10.8265], [106.6685, 10.8235], [106.6695, 10.7925], [106.6445, 10.7845], [106.6285, 10.7985], [106.6265, 10.8265]]
  },
  {
    id: "quan-7", name: "Quận 7", core: false, center: [106.7215, 10.7340], zoom: 13.3,
    wards: ["Tân Hưng", "Tân Phong", "Tân Phú", "Tân Quy", "Phú Mỹ", "Phú Thuận", "Tân Thuận Đông"],
    polygon: [[106.6925, 10.7485], [106.7425, 10.7525], [106.7520, 10.7225], [106.7225, 10.7085], [106.6935, 10.7255], [106.6925, 10.7485]]
  },
  {
    id: "thu-duc", name: "TP. Thủ Đức", core: false, center: [106.7620, 10.8220], zoom: 12.2,
    wards: ["Thủ Thiêm", "An Lợi Đông", "An Phú", "Thảo Điền", "Bình Trưng Đông", "Phước Long B", "Bình Thọ", "Linh Chiểu", "Hiệp Bình Chánh", "Long Thạnh Mỹ"],
    polygon: [[106.7095, 10.7725], [106.7455, 10.8585], [106.8245, 10.8845], [106.8355, 10.8025], [106.7855, 10.7585], [106.7225, 10.7565], [106.7095, 10.7725]]
  },
  {
    id: "go-vap", name: "Gò Vấp", core: false, center: [106.6650, 10.8380], zoom: 13.4,
    wards: ["Phường 1", "Phường 3", "Phường 5", "Phường 7", "Phường 10", "Phường 11", "Phường 14", "Phường 16"],
    polygon: [[106.6345, 10.8545], [106.6885, 10.8515], [106.6925, 10.8225], [106.6455, 10.8245], [106.6345, 10.8545]]
  },
  {
    id: "tan-phu", name: "Tân Phú", core: false, center: [106.6250, 10.7905], zoom: 13.5,
    wards: ["Tây Thạnh", "Sơn Kỳ", "Tân Sơn Nhì", "Tân Quý", "Hòa Thạnh", "Phú Thạnh"],
    polygon: [[106.6045, 10.8125], [106.6385, 10.8065], [106.6425, 10.7725], [106.6125, 10.7715], [106.6045, 10.8125]]
  }
];

// 8 nhóm quy hoạch sử dụng đất chuẩn trực quan
window.KOH_ZONING_CATEGORIES = [
  { key: "dat-o", label: "Đất ở hiện hữu", color: "#ca8a04" },
  { key: "hon-hop", label: "Đất hỗn hợp, phức hợp", color: "#f97316" },
  { key: "thuong-mai", label: "Thương mại, công trình công cộng", color: "#ef4444" },
  { key: "giao-duc", label: "Giáo dục", color: "#9f1239" },
  { key: "co-quan", label: "Cơ quan hành chính", color: "#78350f" },
  { key: "cay-xanh", label: "Cây xanh, công viên", color: "#16a34a" },
  { key: "mat-nuoc", label: "Sông, kênh, mặt nước", color: "#0ea5e9" },
  { key: "giao-thong", label: "Đường giao thông (theo lộ giới)", color: "#94a3b8" }
];

// Các ô phố quy hoạch tiêu biểu tại khu vực trung tâm & Thủ Thiêm (dữ liệu tham khảo đồ án 930ha & Thủ Thiêm)
window.KOH_ZONING_BLOCKS = [
  {
    id: "qh-1", code: "TT-1", name: "Ô phố thương mại Đồng Khởi – Nguyễn Huệ",
    category: "thuong-mai", district: "Quận 1", far: "HS 8,0", density: "MĐ 65%", maxFloors: "25–40 tầng",
    areaM2: 42500, edges: "215 m · 198 m · 212 m · 200 m",
    polygon: [[106.7002, 10.7778], [106.7042, 10.7758], [106.7060, 10.7728], [106.7022, 10.7745], [106.7002, 10.7778]]
  },
  {
    id: "qh-2", code: "HH-2", name: "Khu phức hợp Bến Thành – Hàm Nghi",
    category: "hon-hop", district: "Quận 1", far: "HS 7,5", density: "MĐ 60%", maxFloors: "20–35 tầng",
    areaM2: 36800, edges: "190 m · 185 m · 195 m · 188 m",
    polygon: [[106.6974, 10.7725], [106.7032, 10.7724], [106.7034, 10.7692], [106.6976, 10.7694], [106.6974, 10.7725]]
  },
  {
    id: "qh-3", code: "YA-1", name: "Ô phố biệt thự – nhà phố Phạm Ngọc Thạch",
    category: "dat-o", district: "Quận 3", far: "HS 5,0", density: "MĐ 80%", maxFloors: "6–9 tầng",
    areaM2: 28400, edges: "165 m · 172 m · 160 m · 175 m",
    polygon: [[106.6922, 10.7858], [106.6962, 10.7852], [106.6968, 10.7815], [106.6925, 10.7820], [106.6922, 10.7858]]
  },
  {
    id: "qh-4", code: "YA-2", name: "Khu dân cư hiện hữu Võ Văn Tần – Lý Chính Thắng",
    category: "dat-o", district: "Quận 3", far: "HS 4,0", density: "MĐ 80%", maxFloors: "5–7 tầng",
    areaM2: 48200, edges: "240 m · 205 m · 235 m · 200 m",
    polygon: [[106.6845, 10.7875], [106.6905, 10.7872], [106.6902, 10.7812], [106.6842, 10.7815], [106.6845, 10.7875]]
  },
  {
    id: "qh-5", code: "CX-1", name: "Công viên Lê Văn Tám",
    category: "cay-xanh", district: "Quận 1", far: "HS 0,2", density: "MĐ 10%", maxFloors: "Công viên",
    areaM2: 56000, edges: "260 m · 215 m · 258 m · 212 m",
    polygon: [[106.6918, 10.7900], [106.6952, 10.7905], [106.6964, 10.7872], [106.6930, 10.7866], [106.6918, 10.7900]]
  },
  {
    id: "qh-6", code: "CX-2", name: "Công viên Tao Đàn",
    category: "cay-xanh", district: "Quận 1", far: "HS 0,15", density: "MĐ 8%", maxFloors: "Công viên",
    areaM2: 98000, edges: "350 m · 280 m · 345 m · 275 m",
    polygon: [[106.6902, 10.7766], [106.6946, 10.7768], [106.6948, 10.7728], [106.6904, 10.7726], [106.6902, 10.7766]]
  },
  {
    id: "qh-7", code: "GD-1", name: "Cụm cơ sở giáo dục Đại học Kinh tế – Kiến trúc",
    category: "giao-duc", district: "Quận 3", far: "HS 3,5", density: "MĐ 45%", maxFloors: "6–12 tầng",
    areaM2: 24600, edges: "160 m · 152 m · 158 m · 155 m",
    polygon: [[106.6934, 10.7814], [106.6962, 10.7812], [106.6960, 10.7785], [106.6932, 10.7787], [106.6934, 10.7814]]
  },
  {
    id: "qh-8", code: "CQ-1", name: "Khu trung tâm hành chính Lê Thánh Tôn – Pasteur",
    category: "co-quan", district: "Quận 1", far: "HS 4,5", density: "MĐ 50%", maxFloors: "Bảo tồn",
    areaM2: 31200, edges: "180 m · 172 m · 178 m · 175 m",
    polygon: [[106.6988, 10.7782], [106.7018, 10.7780], [106.7016, 10.7754], [106.6986, 10.7756], [106.6988, 10.7782]]
  },
  {
    id: "qh-9", code: "TT-HH1", name: "Khu lõi tài chính Quốc tế Thủ Thiêm",
    category: "hon-hop", district: "TP. Thủ Đức", far: "HS 10,0", density: "MĐ 55%", maxFloors: "30–88 tầng",
    areaM2: 185000, edges: "460 m · 400 m · 455 m · 405 m",
    polygon: [[106.7125, 10.7788], [106.7215, 10.7785], [106.7222, 10.7712], [106.7130, 10.7715], [106.7125, 10.7788]]
  },
  {
    id: "qh-10", code: "PMH-1", name: "Khu đô thị thương mại – tài chính Phú Mỹ Hưng",
    category: "thuong-mai", district: "Quận 7", far: "HS 6,0", density: "MĐ 50%", maxFloors: "18–30 tầng",
    areaM2: 142000, edges: "420 m · 340 m · 415 m · 335 m",
    polygon: [[106.7175, 10.7335], [106.7265, 10.7332], [106.7262, 10.7258], [106.7172, 10.7260], [106.7175, 10.7335]]
  }
];

// Các mô hình Dự án 3D & Nhà phố 3D (dựng bằng khối 3D chuẩn MapLibre fill-extrusion)
window.KOH_3D_PROJECTS = [
  {
    id: "p3d-thuthiem-core",
    type: "project",
    region: "Thủ Thiêm",
    name: "Cụm Tháp Tài chính Thủ Thiêm",
    address: "Đại lộ Vòng Cung · TP. Thủ Đức",
    summary: "Tổ hợp thương mại – văn phòng – căn hộ ven sông Sài Gòn",
    height: 220,
    baseHeight: 0,
    color: "#38bdf8",
    center: [106.7168, 10.7752],
    polygon: [[106.7152, 10.7764], [106.7184, 10.7762], [106.7182, 10.7738], [106.7150, 10.7740], [106.7152, 10.7764]]
  },
  {
    id: "p3d-landmark",
    type: "project",
    region: "Bình Thạnh",
    name: "Tổ hợp Tháp Tân Cảng (81 tầng)",
    address: "Nguyễn Hữu Cảnh · Bình Thạnh",
    summary: "Tháp biểu tượng cao 461 m cùng công viên ven sông",
    height: 360,
    baseHeight: 0,
    color: "#818cf8",
    center: [106.7218, 10.7950],
    polygon: [[106.7208, 10.7958], [106.7228, 10.7957], [106.7227, 10.7941], [106.7207, 10.7942], [106.7208, 10.7958]]
  },
  {
    id: "p3d-bason",
    type: "project",
    region: "Quận 1 · Quận 3",
    name: "Cụm Tháp Ba Son · Bến Nghé",
    address: "Số 2 Tôn Đức Thắng · Quận 1",
    summary: "Khu phức hợp mặt tiền sông Sài Gòn kết nối trực tiếp Ga Ba Son",
    height: 195,
    baseHeight: 0,
    color: "#2dd4bf",
    center: [106.7082, 10.7832],
    polygon: [[106.7068, 10.7844], [106.7096, 10.7842], [106.7094, 10.7820], [106.7066, 10.7822], [106.7068, 10.7844]]
  },
  {
    id: "p3d-thao-dien",
    type: "project",
    region: "TP. Thủ Đức",
    name: "Cụm Căn hộ TOD Thảo Điền",
    address: "Võ Nguyên Giáp · Thảo Điền",
    summary: "Tổ hợp cao tầng sát Ga Metro Thảo Điền",
    height: 145,
    baseHeight: 0,
    color: "#34d399",
    center: [106.7365, 10.8030],
    polygon: [[106.7350, 10.8040], [106.7380, 10.8038], [106.7378, 10.8018], [106.7348, 10.8020], [106.7350, 10.8040]]
  },
  {
    id: "p3d-q10-svh",
    type: "project",
    region: "Quận 10",
    name: "Khu Phức hợp Sư Vạn Hạnh",
    address: "Sư Vạn Hạnh · Quận 10",
    summary: "Trung tâm thương mại và khối căn hộ trung tâm Quận 10",
    height: 115,
    baseHeight: 0,
    color: "#fb923c",
    center: [106.6698, 10.7708],
    polygon: [[106.6686, 10.7718], [106.6710, 10.7717], [106.6708, 10.7698], [106.6684, 10.7699], [106.6686, 10.7718]]
  },
  {
    id: "p3d-pmh",
    type: "project",
    region: "Quận 7 · Nhà Bè",
    name: "Cụm Thương mại Phú Mỹ Hưng",
    address: "Nguyễn Lương Bằng · Quận 7",
    summary: "Khu phức hợp tài chính – thương mại Nam Sài Gòn",
    height: 125,
    baseHeight: 0,
    color: "#f472b6",
    center: [106.7218, 10.7292],
    polygon: [[106.7204, 10.7302], [106.7232, 10.7300], [106.7230, 10.7280], [106.7202, 10.7282], [106.7204, 10.7302]]
  },
  // Nhà phố 3D mẫu
  {
    id: "h3d-hbt-245",
    type: "house",
    region: "Quận 1 · Quận 3",
    name: "Nhà phố 245 Hai Bà Trưng",
    address: "245 Hai Bà Trưng · Quận 3",
    summary: "5 tầng · Mặt tiền 6,2 m · Diện tích đất ~142 m²",
    height: 24,
    baseHeight: 0,
    color: "#f59e0b",
    center: [106.6938, 10.7888],
    polygon: [[106.6935, 10.7891], [106.6941, 10.7890], [106.6940, 10.7885], [106.6934, 10.7886], [106.6935, 10.7891]]
  },
  {
    id: "h3d-pnt-39",
    type: "house",
    region: "Quận 1 · Quận 3",
    name: "Biệt thự phố 39 Phạm Ngọc Thạch",
    address: "39 Phạm Ngọc Thạch · Quận 3",
    summary: "4 tầng · 2 mặt thoáng · Diện tích đất ~265 m²",
    height: 20,
    baseHeight: 0,
    color: "#fbbf24",
    center: [106.6934, 10.7844],
    polygon: [[106.6930, 10.7847], [106.6938, 10.7846], [106.6937, 10.7840], [106.6929, 10.7841], [106.6930, 10.7847]]
  },
  {
    id: "h3d-dk-112",
    type: "house",
    region: "Quận 1 · Quận 3",
    name: "Nhà phố thương mại 112 Đồng Khởi",
    address: "112 Đồng Khởi · Quận 1",
    summary: "6 tầng · Mặt tiền 8 m · Trục bán lẻ hạng sang",
    height: 28,
    baseHeight: 0,
    color: "#f43f5e",
    center: [106.7028, 10.7761],
    polygon: [[106.7024, 10.7764], [106.7032, 10.7763], [106.7031, 10.7758], [106.7023, 10.7759], [106.7024, 10.7764]]
  },
  {
    id: "h3d-pxl-180",
    type: "house",
    region: "Bình Thạnh",
    name: "Nhà phố 180 Phan Xích Long",
    address: "180 Phan Xích Long · Phú Nhuận",
    summary: "5 tầng · Mặt tiền 8 m · Trục ẩm thực kinh doanh sầm uất",
    height: 24,
    baseHeight: 0,
    color: "#f59e0b",
    center: [106.6889, 10.7985],
    polygon: [[106.6885, 10.7988], [106.6893, 10.7987], [106.6892, 10.7982], [106.6884, 10.7983], [106.6885, 10.7988]]
  }
];

// Danh sách 14 điểm đến di sản & biểu tượng TP.HCM
window.KOH_LANDMARKS = [
  { id: "lm-benthanh", name: "Chợ Bến Thành", district: "Quận 1", category: "Di sản", lng: 106.6980, lat: 10.7725, desc: "Biểu tượng thương mại hơn 110 năm tuổi, nút giao trung tâm của nhiều tuyến Metro." },
  { id: "lm-dinhdoclap", name: "Dinh Độc Lập", district: "Quận 1", category: "Di tích", lng: 106.6953, lat: 10.7770, desc: "Di tích quốc gia đặc biệt nằm giữa khuôn viên xanh 12 ha ngay trung tâm Quận 1." },
  { id: "lm-nhathoducba", name: "Nhà thờ Đức Bà Sài Gòn", district: "Quận 1", category: "Kiến trúc", lng: 106.6990, lat: 10.7798, desc: "Công trình kiến trúc gạch đỏ mang tính biểu tượng tại Quảng trường Công xã Paris." },
  { id: "lm-buudien", name: "Bưu điện Trung tâm TP.HCM", district: "Quận 1", category: "Kiến trúc", lng: 106.6999, lat: 10.7800, desc: "Công trình kiến trúc cổ điển giao thoa Á – Âu xây dựng cuối thế kỷ 19." },
  { id: "lm-nhahat", name: "Nhà hát Thành phố", district: "Quận 1", category: "Văn hóa", lng: 106.7032, lat: 10.7766, desc: "Trung tâm biểu diễn nghệ thuật cổ điển kết nối trực tiếp Ga Metro Nhà hát TP." },
  { id: "lm-nguyenhue", name: "Phố đi bộ Nguyễn Huệ", district: "Quận 1", category: "Không gian công cộng", lng: 106.7036, lat: 10.7740, desc: "Quảng trường đi bộ trung tâm nối trụ sở UBND TP.HCM ra công viên Bến Bạch Đằng." },
  { id: "lm-hoconrua", name: "Hồ Con Rùa (Công trường Quốc tế)", district: "Quận 3", category: "Điểm hẹn", lng: 106.6957, lat: 10.7827, desc: "Giao lộ kiến trúc độc đáo nối Phạm Ngọc Thạch, Võ Văn Tần và Trần Cao Vân." },
  { id: "lm-thaocamvien", name: "Thảo Cầm Viên Sài Gòn", district: "Quận 1", category: "Công viên", lng: 106.7053, lat: 10.7875, desc: "Một trong những thảo cầm viên lâu đời nhất thế giới, lá phổi xanh trung tâm thành phố." },
  { id: "lm-bason", name: "Cầu Ba Son", district: "Quận 1 · Thủ Đức", category: "Hạ tầng", lng: 106.7095, lat: 10.7795, desc: "Cầu dây văng biểu tượng mới nối trục Tôn Đức Thắng sang Khu đô thị Thủ Thiêm." },
  { id: "lm-bennharong", name: "Bến Nhà Rồng", district: "Quận 4", category: "Lịch sử", lng: 106.7068, lat: 10.7683, desc: "Di tích lịch sử bên ngã ba sông Sài Gòn – kênh Bến Nghé." },
  { id: "lm-landmark81", name: "Công viên & Tháp Tân Cảng", district: "Bình Thạnh", category: "Đô thị mới", lng: 106.7218, lat: 10.7950, desc: "Tòa nhà cao nhất Việt Nam nằm cạnh công viên ven sông và Ga Tân Cảng." },
  { id: "lm-chuangochoang", name: "Chùa Ngọc Hoàng (Phước Hải Tự)", district: "Quận 1", category: "Di sản", lng: 106.6982, lat: 10.7921, desc: "Ngôi chùa cổ nổi tiếng kiến trúc truyền thống tại đường Mai Thị Lựu, Đa Kao." },
  { id: "lm-bachdang", name: "Công viên Bến Bạch Đằng", district: "Quận 1", category: "Không gian công cộng", lng: 106.7066, lat: 10.7736, desc: "Bến buýt sông và công viên ngắm toàn cảnh bờ Đông Thủ Thiêm." },
  { id: "lm-cauanhsao", name: "Hồ Bán Nguyệt · Cầu Ánh Sao", district: "Quận 7", category: "Đô thị mới", lng: 106.7186, lat: 10.7258, desc: "Không gian đi bộ cảnh quan nổi bật nhất khu đô thị Phú Mỹ Hưng." }
];
