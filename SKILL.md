---
name: mfg-incoming-inprocess-final-qc
description: >-
  Kích hoạt khi: Nhà máy cần chuẩn hóa quy trình kiểm tra chất lượng để giảm tỷ lệ hàng lỗi lọt ra khách hàng hoặc phát hiện muộn ở công đoạn cuối. Xây dựng hệ thống kiểm soát chất lượng 3 lớp từ đầu vào (IQC), trên chuyền (PQC) đến thành phẩm xuất xưởng (OQC) dựa trên tiêu chuẩn lấy mẫu thống kê AQL (ISO 2859-1) và bảng tiêu chí lỗi. Đầu ra: Quy trình kiểm soát chất lượng IQC - PQC - OQC kèm lưu đồ xử lý hàng không phù hợp (NCR).
---

# Thiết lập quy trình kiểm tra chất lượng IQC, PQC và OQC theo chuẩn AQL

> **Nhóm chuyên môn:** Sản xuất, Chất lượng, ISO & An toàn | **Repository:** `vbc-official/mfg-incoming-inprocess-final-qc`

## 1. Khi nào kích hoạt
- Nhà máy cần chuẩn hóa quy trình kiểm tra chất lượng để giảm tỷ lệ hàng lỗi lọt ra khách hàng hoặc phát hiện muộn ở công đoạn cuối.
- Bộ phận QC cần hướng dẫn lấy mẫu khoa học theo kích thước lô hàng (Lot Size) và mức độ nghiêm trọng của lỗi (Critical, Major, Minor).
- Doanh nghiệp chuẩn bị tiếp nhận đánh giá chất lượng từ khách hàng OEM/ODM hoặc đối tác xuất khẩu.

## 2. Căn cứ pháp lý & Chuẩn nghiệp vụ
- Tiêu chuẩn quốc tế ISO 2859-1 (hoặc ANSI/ASQ Z1.4 / TCVN 7790-1) về Quy trình lấy mẫu kiểm tra định tính theo giới hạn chất lượng chấp nhận (AQL).
- Tiêu chuẩn ISO 9001:2015 điều khoản 8.5 (Kiểm soát sản xuất) và 8.6 (Thông qua sản phẩm và dịch vụ).
- Nguyên tắc phân loại lỗi 3 cấp: Lỗi nghiêm trọng (Critical), Lỗi nặng (Major) và Lỗi nhẹ (Minor).

## 3. Dữ liệu đầu vào cần thu thập
| Thông tin cần có | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Thông số kỹ thuật và tiêu chuẩn sản phẩm** | Bản vẽ kỹ thuật, dung sai kích thước, yêu cầu ngoại quan, độ bền cơ lý, màu sắc và mẫu chuẩn (Golden Sample). |
| **Kích thước lô hàng (Lot Size)** | Số lượng đơn vị trong mỗi lô nguyên vật liệu nhập về hoặc mỗi lô thành phẩm sản xuất. |
| **Mức kiểm tra và chỉ số AQL cam kết** | Mức kiểm tra (Level I, II, III) và ngưỡng AQL thỏa thuận với khách hàng (ví dụ: Critical 0, Major 1.0 hoặc 2.5, Minor 4.0). |
| **Sơ đồ công đoạn sản xuất (Process Flow)** | Các điểm kiểm tra trọng yếu trên chuyền (Control Points) nơi dễ phát sinh lỗi hoặc trước công đoạn giá trị cao. |

## 4. Quy trình thực hiện từng bước
### Bước 1: Phân loại chỉ tiêu kiểm tra và thiết lập danh mục lỗi (Defect Classification)
  - Lập bảng định nghĩa rõ thế nào là lỗi Critical (mất an toàn, vi phạm pháp luật), Major (mất chức năng, khách hàng từ chối) và Minor (lỗi thẩm mỹ nhỏ).
  - Xác định phương pháp kiểm tra (đo bằng thước/dưỡng, kiểm ngoại quan dưới ánh sáng chuẩn, test chức năng) cho từng chỉ tiêu.

### Bước 2: Thiết lập quy trình IQC (Kiểm tra nguyên vật liệu đầu vào)
  - Quy định kiểm tra chứng chỉ chất lượng (COA/COC) của nhà cung cấp và lấy mẫu ngẫu nhiên theo bảng AQL dựa trên Lot Size nhập kho.
  - Thiết lập khu vực cách ly hàng chờ kiểm và quy trình dán nhãn trạng thái (Đạt - Xanh, Chờ xử lý - Vàng, Không đạt - Đỏ).

### Bước 3: Thiết lập quy trình PQC (Kiểm tra trên chuyền sản xuất)
  - Bắt buộc kiểm tra sản phẩm đầu chuyền (First Article Inspection - FAI) mỗi đầu ca hoặc sau khi đổi mã hàng trước khi cho chạy hàng loạt.
  - Quy định tần suất tuần tra chuyền (ví dụ mỗi 1-2 giờ lấy 5 mẫu/chuyền) để phát hiện sớm xu hướng trôi sai số và dừng chuyền kịp thời.

### Bước 4: Thiết lập quy trình OQC (Kiểm tra thành phẩm trước xuất xưởng)
  - Lấy mẫu ngẫu nhiên đại diện từ tất cả các thùng hàng trong lô đã đóng gói hoàn chỉnh theo cỡ mẫu AQL quy định.
  - Kiểm tra đồng thời cả sản phẩm bên trong lẫn thông tin bao bì, mã vạch, tem nhãn và quy cách đóng thùng (Drop Test nếu cần).

### Bước 5: Xử lý lô hàng không đạt và thiết lập quy tắc chuyển đổi mức kiểm
  - Khi số lỗi vượt ngưỡng từ chối (Re), thực hiện cách ly toàn lô, yêu cầu sàng lọc 100% (Sorting) hoặc trả về nhà cung cấp.
  - Áp dụng quy tắc chuyển đổi giữa kiểm tra Thường (Normal), Ngặt (Tightened) và Giảm nhẹ (Reduced) theo lịch sử chất lượng lô hàng.

## 5. Công thức & Quy tắc kiểm soát
- Tra bảng ISO 2859-1: Từ Lot Size và Inspection Level (thường dùng Level II) -> tìm Mã chữ cái cỡ mẫu (Sample Size Code Letter) -> tra Cỡ mẫu (n) và cặp số Chấp nhận/Từ chối (Ac/Re) theo AQL.
- Quy tắc AQL chuẩn: Nếu số mẫu lỗi <= Ac thì Chấp nhận lô (Accept); nếu >= Re thì Từ chối lô (Reject).
- Quy tắc chuyển kiểm Ngặt (Tightened): Khi có 2 trong 5 lô liên tiếp bị từ chối ở mức kiểm Thường, bắt buộc chuyển sang kiểm Ngặt cho đến khi 5 lô liên tiếp đạt.

## 6. Lỗi thường gặp & Checklist nghiệm thu
### Lỗi thực tế cần tránh
- [!] Lấy mẫu tiện tay ở ngay đầu thùng trên cùng thay vì lấy mẫu ngẫu nhiên phân tầng từ nhiều thùng khác nhau trong lô.
- [!] Không có mẫu giới hạn (Limit Sample) trực quan dẫn đến nhân viên QC và quản đốc tranh cãi cảm tính về lỗi ngoại quan.
- [!] Bỏ qua bước kiểm sản phẩm đầu tiên (FAI) đầu ca, dẫn đến cả chuyền chạy sai kích thước hàng giờ mới phát hiện.

### Checklist đầu ra bắt buộc
- [ ] Quy trình kiểm soát chất lượng IQC - PQC - OQC kèm lưu đồ xử lý hàng không phù hợp (NCR).
- [ ] Bảng tiêu chuẩn kiểm tra (QC Inspection Standard / SIP) và Danh mục phân loại lỗi (Critical/Major/Minor) có hình ảnh minh họa.
- [ ] Bảng tra cỡ mẫu AQL áp dụng riêng cho nhà máy theo các dải Lot Size phổ biến.
- [ ] Biểu mẫu phiếu kiểm tra IQC, nhật ký tuần tra PQC và báo cáo xuất xưởng OQC.
