const ProductModel = require('../models/productModel');

exports.getProducts = (req, res, next) => {
  ProductModel.getAll(req.query, (err, products) => {
    if (err) return next(err);
    res.json(products);
  });
};

exports.getProductDetail = (req, res, next) => {
  ProductModel.getById(req.params.id, (err, product) => {
    if (err) return next(err);
    if (!product) return res.status(404).json({ message: 'Không tìm thấy sản phẩm' });
    res.json(product);
  });
};

exports.createProduct = (req, res, next) => {
  const { name, category_name, price } = req.body;
  if (!name || !category_name || !price) {
    return res.status(400).json({ message: 'Thiếu thông tin tên, danh mục hoặc giá sản phẩm' });
  }
  ProductModel.create(req.body, (err, newProduct) => {
    if (err) return next(err);
    res.status(201).json(newProduct);
  });
};

exports.deleteProduct = (req, res, next) => {
  ProductModel.delete(req.params.id, (err) => {
    if (err) return next(err);
    res.json({ message: 'Đã xóa sản phẩm' });
  });
};
