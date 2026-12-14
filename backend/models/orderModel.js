const db = require('../config/db');

const OrderModel = {
  create: (orderData, callback) => {
    const { customer_name, phone, address, payment_method, voucher_code, subtotal, discount_amount, total_amount, items } = orderData;
    const sql = `INSERT INTO orders (customer_name, phone, address, payment_method, voucher_code, subtotal, discount_amount, total_amount)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
    db.run(
      sql,
      [customer_name, phone, address, payment_method || 'COD', voucher_code || null, subtotal, discount_amount, total_amount],
      function (err) {
        if (err) return callback(err);
        const orderId = this.lastID;

        const stmt = db.prepare(
          'INSERT INTO order_items (order_id, product_id, product_name, size, quantity, unit_price) VALUES (?, ?, ?, ?, ?, ?)'
        );
        items.forEach((item) => {
          stmt.run(orderId, item.id, item.name, item.size, item.quantity, item.price);
          db.run('UPDATE product_variants SET stock = MAX(0, stock - ?) WHERE product_id = ? AND size = ?', [
            item.quantity,
            item.id,
            item.size
          ]);
        });
        stmt.finalize();

        callback(null, { order_id: orderId, total_amount });
      }
    );
  },

  getAll: (callback) => {
    db.all('SELECT * FROM orders ORDER BY created_at DESC', [], (err, orders) => {
      if (err) return callback(err);
      db.all('SELECT * FROM order_items', [], (itemErr, items) => {
        if (itemErr) return callback(itemErr);
        const enriched = orders.map((o) => ({
          ...o,
          items: items.filter((i) => i.order_id === o.id)
        }));
        callback(null, enriched);
      });
    });
  },

  updateStatus: (id, status, callback) => {
    db.run('UPDATE orders SET status = ? WHERE id = ?', [status, id], callback);
  }
};

module.exports = OrderModel;
