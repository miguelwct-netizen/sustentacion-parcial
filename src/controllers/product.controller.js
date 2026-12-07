const productModel = require('../models/product.model');

const list = (req, res) => res.json(productModel.findAll());

const getById = (req, res) => {
    const product = productModel.findById(Number(req.params.id));
    if (!product) return res.status(404).json({ message: 'Producto no encontrado' });
    res.json(product);
};

const create = (req, res) => {
    const { name, description, price, stock } = req.body;
    if (!name || price === undefined) {
        return res.status(400).json({ message: 'name y price son obligatorios' });
    }
    if (Number.isNaN(Number(price)) || Number(price) < 0) {
        return res.status(400).json({ message: 'price debe ser un número positivo' });
    }
    const product = productModel.create({
        name,
        description,
        price: Number(price),
        stock: Number(stock) || 0,
    });
    res.status(201).json(product);
};

const update = (req, res) => {
    const id = Number(req.params.id);
    const current = productModel.findById(id);
    if (!current) return res.status(404).json({ message: 'Producto no encontrado' });

    const { name, description, price, stock } = req.body;
    const product = productModel.update(id, {
        name: name ?? current.name,
        description: description ?? current.description,
        price: price !== undefined ? Number(price) : current.price,
        stock: stock !== undefined ? Number(stock) : current.stock,
    });
    res.json(product);
};

const remove = (req, res) => {
    if (!productModel.remove(Number(req.params.id))) {
        return res.status(404).json({ message: 'Producto no encontrado' });
    }
    res.status(204).send();
};

module.exports = { list, getById, create, update, remove };