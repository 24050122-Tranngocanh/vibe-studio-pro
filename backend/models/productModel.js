const db = require('../config/db');

const ProductModel = {
  getAll: ({ category, search }, callback) => {
    let sql = 'SELECT * FROM products WHERE 1=1';
    const params = [];
    if (category && category !== 'All') {
      sql += ' AND category_name = ?';
      params.push(category);
    }
    if (search) {
      sql += ' AND name LIKE ?';
      params.push(`%${search}%`);
    }
    sql += ' ORDER BY id ASC';
    db.all(sql, params, callback);
  },

  getById: (id, callback) => {
    db.get('SELECT * FROM products WHERE id = ?', [id], (err, product) => {
      if (err || !product) return callback(err, null);
      db.all('SELECT * FROM product_variants WHERE product_id = ?', [id], (vErr, variants) => {
        if (vErr) return callback(vErr, null);
        product.variants = variants;
        callback(null, product);
      });
    });
  },

  create: (data, callback) => {
    const { name, category_name, price, discount_percent, image_url, description } = data;
    const sql = `INSERT INTO products (name, category_name, price, discount_percent, image_url, description)
                 VALUES (?, ?, ?, ?, ?, ?)`;
    db.run(sql, [name, category_name, price, discount_percent || 0, image_url, description], function (err) {
      if (err) return callback(err);
      const productId = this.lastID;
      const defaultSizes = category_name === 'Sneakers' ? ['40', '41', '42'] : ['S', 'M', 'L', 'XL'];
      const stmt = db.prepare('INSERT INTO product_variants (product_id, size, stock) VALUES (?, ?, 15)');
      defaultSizes.forEach((sz) => stmt.run(productId, sz));
      stmt.finalize();
      callback(null, { id: productId, ...data });
    });
  },

  delete: (id, callback) => {
    db.run('DELETE FROM products WHERE id = ?', [id], callback);
  }
};

module.exports = ProductModel;
