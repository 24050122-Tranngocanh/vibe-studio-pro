const OrderModel = require('../models/orderModel');
const db = require('../config/db');

exports.checkout = (req, res, next) => {
  const { customer_name, phone, address, payment_method, voucher_code, items } = req.body;
  if (!customer_name || !phone || !address || !items || items.length === 0) {
    return res.status(400).json({ message: 'Vui lòng nhập đầy đủ thông tin nhận hàng và giỏ hàng.' });
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const finalizeOrder = (discountPercent = 0) => {
    const discount_amount = (subtotal * discountPercent) / 100;
    const total_amount = Math.max(0, subtotal - discount_amount);

    OrderModel.create(
      { customer_name, phone, address, payment_method, voucher_code, subtotal, discount_amount, total_amount, items },
      (err, result) => {
        if (err) return next(err);
        res.status(201).json({
          message: 'Đặt hàng thành công!',
          ...result
        });
      }
    );
  };

  if (voucher_code) {
    db.get('SELECT * FROM vouchers WHERE code = ? AND is_active = 1', [voucher_code.toUpperCase()], (err, v) => {
      if (v && subtotal >= v.min_order) {
        finalizeOrder(v.discount_percent);
      } else {
        finalizeOrder(0);
      }
    });
  } else {
    finalizeOrder(0);
  }
};

exports.getOrders = (req, res, next) => {
  OrderModel.getAll((err, orders) => {
    if (err) return next(err);
    res.json(orders);
  });
};

exports.updateOrderStatus = (req, res, next) => {
  const { status } = req.body;
  OrderModel.updateStatus(req.params.id, status, (err) => {
    if (err) return next(err);
    res.json({ message: 'Cập nhật trạng thái đơn hàng thành công' });
  });
};

exports.validateVoucher = (req, res, next) => {
  const { code, subtotal } = req.body;
  db.get('SELECT * FROM vouchers WHERE code = ? AND is_active = 1', [code.toUpperCase()], (err, voucher) => {
    if (err) return next(err);
    if (!voucher) return res.status(404).json({ valid: false, message: 'Mã giảm giá không tồn tại' });
    if (subtotal < voucher.min_order) {
      return res.status(400).json({ valid: false, message: `Đơn tối thiểu $${voucher.min_order} để áp dụng mã này` });
    }
    res.json({ valid: true, discount_percent: voucher.discount_percent });
  });
};
