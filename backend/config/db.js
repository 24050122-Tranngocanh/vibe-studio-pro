const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../../database/vibe_studio.db');
const schemaPath = path.join(__dirname, '../../database/schema.sql');
const seedPath = path.join(__dirname, '../../database/seed.sql');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Lỗi kết nối SQLite:', err.message);
  } else {
    console.log('Đã kết nối database tại:', dbPath);
    const schemaSql = fs.readFileSync(schemaPath, 'utf8');
    const seedSql = fs.readFileSync(seedPath, 'utf8');
    db.exec(schemaSql, (schemaErr) => {
      if (schemaErr) console.error('Lỗi tạo schema:', schemaErr.message);
      else {
        db.exec(seedSql, (seedErr) => {
          if (seedErr) console.error('Lỗi nạp seed:', seedErr.message);
          else console.log('Khởi tạo cấu trúc bảng & dữ liệu mẫu thành công.');
        });
      }
    });
  }
});

module.exports = db;
