# HMT Automation

Website một trang giới thiệu dịch vụ và công trình thực tế. Trang quản trị nằm tại `/admin`.

## Quản lý công trình

Đăng nhập trên Site bằng tài khoản ChatGPT của chủ website. Chọn **Thêm công trình** hoặc **Chỉnh sửa** để thay nội dung, ảnh và thứ tự. Bỏ chọn **Hiển thị trên website** để chuyển công trình về bản nháp. Các bản lưu dùng cơ sở dữ liệu và kho ảnh của Site, nên thay đổi được hiển thị trên các thiết bị khác mà không cần sửa mã nguồn.

## Chạy thử trên máy

Cài Node.js 22.13 trở lên rồi chạy `npm run dev` tại thư mục này. Mở **http://127.0.0.1:4173/admin** để đặt mật khẩu thử và đăng nhập. Bản chạy thử chỉ lắng nghe trên máy này và mô phỏng quyền chủ website khi đặt mật khẩu lần đầu. Dữ liệu thử lưu trong `.data/`.

Chạy `npm test` để kiểm tra trang công khai, quyền quản trị, đăng ảnh, tạo và chỉnh sửa công trình.

## GitHub

Thư mục này là một kho Git có thể đưa lên **repository GitHub riêng tư** do HMT sở hữu. Tạo kho trống trên GitHub rồi dùng các lệnh dưới đây với URL thật của kho.

    git remote add github <URL-kho-GitHub>
    git push -u github main

Giữ remote của Sites để triển khai qua Sites. GitHub lưu mã nguồn và ảnh mẫu trong `public/media`. Công trình chỉnh trong Admin sử dụng dữ liệu của Site, độc lập với GitHub. Chạy `npm run build` để tạo gói Worker. Website dùng D1 (`DB`), kho ảnh R2 (`MEDIA`) và xác thực do Sites cung cấp. Giá trị `ADMIN_EMAIL` được cấu hình trong môi trường triển khai.

## Quản lý truy cập

Trang giới thiệu trên GitHub Pages có tại https://dangkhanh720.github.io/HMTAutomation/. Sau mỗi lần đẩy lên nhánh `main` của kho HMTAutomation, GitHub Actions dựng và đưa trang khách hàng lên Pages. Có thể dựng bản tĩnh để kiểm tra bằng `npm run build:pages`.

Trang khách hàng tải danh sách công trình đang hiển thị từ Sites. Trang Admin và ảnh đã tải qua Admin vẫn dùng Sites. Trong lần thiết lập đầu tiên, chủ website xác nhận tài khoản có email khớp với `ADMIN_EMAIL` để tự đặt mật khẩu. Các lần tiếp theo dùng tên đăng nhập `Admin` và mật khẩu đã đặt. Máy chủ kiểm tra phiên đăng nhập cho từng thao tác quản trị.
