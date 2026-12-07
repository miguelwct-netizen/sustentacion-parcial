const pool = require('../config/mysql');

async function findByEmail(email) {
    const [rows] = await pool.query(
        `SELECT u.id, u.name, u.email, u.password,
            r.name AS role, s.name AS status
       FROM users u
       JOIN roles  r ON r.id = u.role_id
       JOIN status s ON s.id = u.status_id
      WHERE u.email = ?
      LIMIT 1`,
        [email]
    );
    return rows[0] || null;
}

async function findById(id) {
    const [rows] = await pool.query(
        `SELECT u.id, u.name, u.email, r.name AS role, s.name AS status
       FROM users u
       JOIN roles  r ON r.id = u.role_id
       JOIN status s ON s.id = u.status_id
      WHERE u.id = ?`,
        [id]
    );
    return rows[0] || null;
}

async function create({ name, email, password }) {
    const [result] = await pool.query(
        `INSERT INTO users (name, email, password, role_id, status_id)
     VALUES (?, ?, ?,
             (SELECT id FROM roles  WHERE name = 'user'),
             (SELECT id FROM status WHERE name = 'activo'))`,
        [name, email, password]
    );
    return findById(result.insertId);
}

module.exports = { findByEmail, findById, create };