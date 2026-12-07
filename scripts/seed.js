require('dotenv').config();
const bcrypt = require('bcryptjs');
const pool = require('../src/config/mysql');

(async () => {
    const hash = await bcrypt.hash('admin123', 10);
    await pool.query(
        `INSERT INTO users (name, email, password, role_id, status_id)
     VALUES (?, ?, ?,
             (SELECT id FROM roles  WHERE name = 'admin'),
             (SELECT id FROM status WHERE name = 'activo'))
     ON DUPLICATE KEY UPDATE password = VALUES(password)`,
        ['Administrador', 'admin@parcial.com', hash]
    );
    console.log('Listo -> admin@parcial.com / admin123');
    await pool.end();
})();