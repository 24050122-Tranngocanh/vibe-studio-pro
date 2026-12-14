-- Dữ liệu Users mẫu
INSERT OR IGNORE INTO users (id, full_name, email, password_hash, phone, address, role)
VALUES (1, 'Alex Nguyen', 'alex@vibestudio.vn', 'hashed_123456', '0901234567', '128 Nguyễn Huệ, Quận 1, TP.HCM', 'customer');

INSERT OR IGNORE INTO users (id, full_name, email, password_hash, phone, address, role)
VALUES (2, 'Admin VIBE', 'admin@vibestudio.vn', 'hashed_admin', '0909999999', 'VIBE Flagship Store, Q1', 'admin');

-- Dữ liệu Categories
INSERT OR IGNORE INTO categories (id, name, slug) VALUES (1, 'Sneakers', 'sneakers');
INSERT OR IGNORE INTO categories (id, name, slug) VALUES (2, 'Hoodies', 'hoodies');
INSERT OR IGNORE INTO categories (id, name, slug) VALUES (3, 'Outerwear', 'outerwear');
INSERT OR IGNORE INTO categories (id, name, slug) VALUES (4, 'Accessories', 'accessories');

-- Dữ liệu Products
INSERT OR IGNORE INTO products (id, category_id, name, category_name, price, discount_percent, image_url, description)
VALUES 
(1, 1, 'Nike Dunk Low "Obsidian"', 'Sneakers', 140.00, 20, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80', 'Giày sneaker cổ thấp phối màu trắng xanh Obsidian kinh điển, chất liệu da cao cấp, đế cao su bám đường tốt.'),
(2, 2, 'VIBE Heavyweight Hoodie', 'Hoodies', 85.00, 0, 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80', 'Áo hoodie nỉ bông định lượng 450gsm form boxy rộng rãi, thêu nổi logo VIBE trước ngực.'),
(3, 1, 'Air Jordan 1 Retro High', 'Sneakers', 190.00, 0, 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=600&q=80', 'Phiên bản cổ cao da thật phối màu Mocha/Black sang trọng, đệm khí Air êm ái suốt ngày dài.'),
(4, 3, 'Multi-pocket Utility Cargo', 'Outerwear', 95.00, 0, 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80', 'Quần cargo kaki nhiều túi hộp phong cách street-utility, có dây rút điều chỉnh ống quần.'),
(5, 3, 'VIBE Studio Varsity Jacket', 'Outerwear', 165.00, 15, 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80', 'Áo khoác bóng chày phối tay da tổng hợp cao cấp, lót chần bông giữ ấm chuẩn streetwear.'),
(6, 4, 'Urban Crossbody Sling Bag', 'Accessories', 45.00, 0, 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80', 'Túi đeo chéo vải Cordura chống thấm nước nhẹ, khóa kéo YKK bền bỉ.');

-- Dữ liệu Variants (Size cho từng sản phẩm)
INSERT OR IGNORE INTO product_variants (id, product_id, size, stock) VALUES
(1, 1, '40', 10), (2, 1, '41', 12), (3, 1, '42', 8), (4, 1, '43', 5),
(5, 2, 'S', 15), (6, 2, 'M', 20), (7, 2, 'L', 18), (8, 2, 'XL', 10),
(9, 3, '40', 6), (10, 3, '41', 9), (11, 3, '42', 7),
(12, 4, 'M', 14), (13, 4, 'L', 16), (14, 4, 'XL', 11),
(15, 5, 'M', 8), (16, 5, 'L', 10), (17, 5, 'XL', 6),
(18, 6, 'Free Size', 25);

-- Dữ liệu Vouchers mẫu
INSERT OR IGNORE INTO vouchers (id, code, discount_percent, min_order) VALUES
(1, 'VIBE20', 20, 50),
(2, 'DROP2026', 15, 100);
