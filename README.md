# Koh Map

**Koh Map** là ứng dụng bản đồ tương tác mã nguồn mở dùng để tra cứu trực quan giá đất tham khảo theo tuyến đường, phân khu quy hoạch sử dụng đất, mạng lưới đường sắt đô thị (Metro & TOD) và mô hình khối 3D tại TP.HCM.

## Tính năng chính
- **Bản đồ nhiệt giá đất (`Giá đất`):** Hiển thị 40 tuyến đường trục chính TP.HCM theo thang màu giá tham khảo kèm đối chiếu bảng giá đất nhà nước (tham chiếu QĐ 79/2024/QĐ-UBND) và biểu đồ biến động.
- **Quy hoạch sử dụng đất (`Quy hoạch`):** Bật/tắt 8 nhóm màu quy hoạch cùng nhãn chỉ tiêu tầng cao, hệ số sử dụng đất và mật độ xây dựng.
- **Đo khoảng cách tới ga Metro (`Đo tới ga Metro`):** Bấm bất kỳ vị trí nào để vẽ 3 vòng bán kính 300 m, 500 m, 1 km và tính khoảng cách chim bay tới 4 ga Metro gần nhất.
- **Mô hình 3D (`Dự án 3D` & `Nhà phố 3D`):** Nghiêng góc nhìn 3D dựng khối tòa nhà, hỗ trợ xoay trái/phải và tự động xoay 360°.
- **Khung thông tin 5 thẻ:** `Khu vực` (Quận cũ · Phường · Metro · TOD), `Giá cao` (Top 5 trong khung nhìn), `Thấp hơn` (hệ số chênh lệch thấp nhất), `Đã xem` (lịch sử cục bộ), `Điểm đến` (14 địa danh biểu tượng TP.HCM).
- **Tìm kiếm không dấu thông minh:** Hỗ trợ gõ tiếng Việt có dấu hoặc không dấu (chuẩn hóa `Đ/đ` sang `d`).
- **Ước tính giá nhà phố nhanh & Chia sẻ góc nhìn qua liên kết.**
- **Hỗ trợ nền tối / sáng** và hiển thị đáp ứng trên điện thoại, máy tính bảng và máy tính.

## Cách chạy cục bộ
Mở máy chủ tĩnh bất kỳ ngay trong thư mục dự án:

```bash
python3 -m http.server 8080
```

Sau đó truy cập `http://localhost:8080`.

## Cảnh báo độ chính xác
Mọi số liệu trên **Koh Map** chỉ phục vụ mục đích tham khảo và nghiên cứu trực quan, không thay thế chứng thư thẩm định giá hoặc hồ sơ pháp lý của cơ quan có thẩm quyền.
