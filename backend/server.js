const express = require('express');
const cors = require('cors');
const path = require('path');
require('./config/db'); // Khởi chạy SQLite DB

const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');
const wishlistRoutes = require('./routes/wishlistRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Phục vụ toàn bộ file tĩnh Frontend
app.use(express.static(path.join(__dirname, '../frontend')));

// Đăng ký các nhóm API
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/wishlist', wishlistRoutes);

// Middleware xử lý lỗi tập trung
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`=================================================`);
  console.log(`VIBE STUDIO PRO Server đang chạy!`);
  console.log(`- Mobile App Frontend : http://localhost:${PORT}/index.html`);
  console.log(`- Admin Dashboard     : http://localhost:${PORT}/admin.html`);
  console.log(`=================================================`);
});
