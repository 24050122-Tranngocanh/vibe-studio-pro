const db = require('../config/db');

exports.getWishlist = (req, res, next) => {
  const sql = `SELECT p.* FROM products p
               INNER JOIN wishlist w ON p.id = w.product_id
               WHERE w.user_id = 1 ORDER BY w.created_at DESC`;
  db.all(sql, [], (err, rows) => {
    if (err) return next(err);
    res.json(rows);
  });
};

exports.toggleWishlist = (req, res, next) => {
  const { product_id } = req.body;
  db.get('SELECT id FROM wishlist WHERE user_id = 1 AND product_id = ?', [product_id], (err, row) => {
    if (err) return next(err);
    if (row) {
      db.run('DELETE FROM wishlist WHERE id = ?', [row.id], (delErr) => {
        if (delErr) return next(delErr);
        res.json({ wished: false });
      });
    } else {
      db.run('INSERT INTO wishlist (user_id, product_id) VALUES (1, ?)', [product_id], (insErr) => {
        if (insErr) return next(insErr);
        res.json({ wished: true });
      });
    }
  });
};
