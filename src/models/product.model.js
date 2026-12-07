const db = require('../config/sqlite');

const findAll = () =>
    db.prepare('SELECT * FROM products ORDER BY id DESC').all();

const findById = (id) =>
    db.prepare('SELECT * FROM products WHERE id = ?').get(id);

const create = ({ name, description = null, price, stock = 0 }) => {
    const info = db
        .prepare('INSERT INTO products (name, description, price, stock) VALUES (?, ?, ?, ?)')
        .run(name, description, price, stock);
    return findById(info.lastInsertRowid);
};

const update = (id, { name, description, price, stock }) => {
    const info = db
        .prepare(
            `UPDATE products
          SET name = ?, description = ?, price = ?, stock = ?
        WHERE id = ?`
        )
        .run(name, description, price, stock, id);
    return info.changes ? findById(id) : null;
};

const remove = (id) =>
    db.prepare('DELETE FROM products WHERE id = ?').run(id).changes > 0;

module.exports = { findAll, findById, create, update, remove };