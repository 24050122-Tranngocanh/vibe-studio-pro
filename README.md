# VIBE STUDIO PRO — Full-Stack Modular Architecture

## Cấu trúc thư mục đầy đủ (21 files)
- `database/`: `schema.sql` (8 bảng dữ liệu chuẩn) & `seed.sql` (dữ liệu mẫu).
- `backend/`:
  - `config/db.js`: Kết nối & tự động khởi tạo SQLite Database.
  - `models/`: `productModel.js`, `orderModel.js`.
  - `controllers/`: `productController.js`, `orderController.js`, `wishlistController.js`.
  - `routes/`: `productRoutes.js`, `orderRoutes.js`, `wishlistRoutes.js`.
  - `middleware/errorHandler.js`: Xử lý lỗi API tập trung.
  - `server.js`: Máy chủ Express.
- `frontend/`:
  - `index.html`: Trang chủ Mobile App (`390x844px`).
  - `shop.html`: Trang danh mục, tìm kiếm & sắp xếp giá.
  - `detail.html`: Trang chi tiết sản phẩm, chọn Size & xem tồn kho.
  - `wishlist.html`: Trang sản phẩm yêu thích (lưu xuống DB).
  - `cart.html`: Trang giỏ hàng, áp mã giảm giá (`VIBE20`, `DROP2026`) & đặt hàng.
  - `profile.html`: Trang tài khoản & theo dõi lịch sử đơn hàng.
  - `admin.html`: Trang quản trị thêm/xóa sản phẩm và duyệt trạng thái đơn.
  - `css/style.css`, `js/api.js`, `js/cart.js`, `components/layout.js`.

## Cách chạy
1. Giải nén và mở thư mục `vibe-studio-pro` trong VS Code.
2. Mở Terminal, chạy `npm install` rồi chạy `npm start`.
3. Truy cập `http://localhost:3000/index.html` (App) hoặc `http://localhost:3000/admin.html` (Trang quản trị).
