# Bản đồ số Cao Bằng — MVP 2.0 Online

Bản thử nghiệm kế thừa cấu trúc MVP 1.1 Mobile: 56 đơn vị, ảnh bản đồ với điểm nhãn ước lượng, tra cứu địa bàn/lãnh đạo, màu chỉ tiêu, CSV và kéo/thu phóng cảm ứng. Không phải bản đồ GIS và không xác nhận địa giới hiện hành.

Toàn bộ diện tích, dân số, thông tin sáp nhập và hồ sơ lãnh đạo trong cơ sở dữ liệu thử nghiệm là **giả lập**, không phục vụ quyết định hành chính. Không đưa dữ liệu cán bộ nội bộ vào repository hoặc Firebase. Ảnh nền là bản đồ phương án tham chiếu năm 2025 từ MVP 1.1.

## Sử dụng

- `index.html`: tra cứu và nhận cập nhật Firestore theo thời gian thực.
- `admin.html`: đăng nhập Google, sửa địa bàn và tối đa 3 hồ sơ giả lập/đơn vị, nhập Excel/JSON có xem trước, xuất bản sao JSON, nhật ký và phân quyền.
- `index.html?demo=1`: xem mẫu cục bộ, có nhãn rõ ràng, không đồng bộ.
- Người xem: đọc dữ liệu giả lập. Người nhập liệu: cập nhật dữ liệu, không cấp quyền. Quản trị: cập nhật, cấp/thu hồi quyền và đọc nhật ký. Người mới đăng nhập không tự có quyền ghi.
- Quản trị nhập UID của tài khoản đã đăng nhập để cấp quyền. Không tự thay đổi quyền của mình.
- Mẫu Excel dùng các cột: id, name, area, pop, merge, x, y, leader1, role1, leader2, role2, leader3, role3. Tên hồ sơ phải bắt đầu bằng `Cán bộ giả lập `. Nhập theo mã thay thế toàn bộ đơn vị; luôn xem trước và sao lưu trước khi nhập.
- Xóa một hồ sơ lãnh đạo bằng cách bỏ dòng tương ứng trong trường danh sách. Xóa toàn bộ đơn vị không được hỗ trợ nhằm bảo vệ cấu trúc 56 đơn vị.

## Triển khai và chi phí

GitHub Pages phục vụ các tệp tĩnh từ nhánh main, thư mục gốc. Firebase project riêng: `caobang-digital-map`; Firestore Standard `(default)` tại `asia-southeast1`; Authentication Google; Spark. Không dùng Cloud Functions, Cloud Storage, SMS hoặc sao lưu tự động tính phí. Không bật thanh toán. Spark miễn phí trong hạn mức, dịch vụ có thể bị giới hạn khi hết hạn mức; không cam kết hoạt động không giới hạn.

`firebase-config.js` là cấu hình công khai của ứng dụng web, không phải mật khẩu quản trị. Bảo vệ dữ liệu bằng `firestore.rules`: kiểm tra kiểu/giới hạn trường, vai trò, người sửa, thời gian máy chủ và nhật ký nguyên tử. Nhật ký cập nhật không thể sửa/xóa bằng ứng dụng. Cấp quản trị đầu tiên bằng Firebase Console cho đúng UID đã xác thực, không thêm cơ chế tự nâng quyền trong mã nguồn.

Đây là ứng dụng **chỉ dành cho dữ liệu thử nghiệm**. Kiểm tra tiền tố tên và cờ synthetic không thể nhận diện mọi dữ liệu cá nhân nhập nhầm vào văn bản tự do. Muốn chuyển sang dữ liệu thật phải có phê duyệt nguồn, thiết kế lại quyền đọc và kiểm thử riêng trước khi nhập.

## Kiểm thử

22 tình huống Firestore Emulator đã đạt, gồm vai trò, chặn tự nâng quyền, trường ngoài cấu trúc, người sửa giả mạo, dữ liệu không hợp lệ, ghi không có nhật ký, quyền đọc nhật ký, cấm xóa và nhận thay đổi qua listener. Kiểm tra nhập Excel đạt với mẫu hợp lệ, từ chối công thức và tiêu đề sai. Kiểm tra bố cục 390 px, tìm không dấu, hồ sơ dạng bảng trượt và nút thu phóng. Kiểm thử này không thay thế kiểm tra kéo/chụm hai ngón trên thiết bị iPhone/iPad/Android thực.

Thư viện ExcelJS 4.4.0 dùng theo giấy phép MIT kèm tệp EXCELJS-LICENSE.txt. Firebase SDK được nạp từ CDN chính thức của Google.


## Bản demo công khai cập nhật 17/12/2026

Đường dẫn `?demo=1` dùng `public-demo-data.json`: 168 hồ sơ thuộc 56 xã/phường, họ tên và chức vụ từ Excel của chủ sở hữu; 149 số điện thoại và 19 ô trống. Chủ sở hữu đã xác nhận công khai các trường này trên GitHub Pages. Số điện thoại giữ theo nguồn và hỗ trợ liên kết gọi. Không xuất bản tệp Excel gốc. Thông tin hình thành chưa đối chiếu nguồn; diện tích và dân số vẫn giả lập. Nội dung mô tả dữ liệu giả lập ở các phần trên áp dụng cho dữ liệu thử nghiệm Firebase, không áp dụng cho hồ sơ công khai này.

`demo-data.json` vẫn chỉ chứa dữ liệu giả lập để kiểm thử quản trị; bản công khai không được nhập vào Firebase.
