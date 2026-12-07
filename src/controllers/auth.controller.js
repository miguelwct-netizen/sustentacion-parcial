const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userModel = require('../models/user.model');

const EXPIRES_IN = process.env.JWT_EXPIRES || '60s';

async function register(req, res, next) {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ message: 'name, email y password son obligatorios' });
        }
        if (await userModel.findByEmail(email)) {
            return res.status(409).json({ message: 'El email ya está registrado' });
        }
        const hash = await bcrypt.hash(password, 10);
        const user = await userModel.create({ name, email, password: hash });
        res.status(201).json(user);
    } catch (err) {
        next(err);
    }
}

async function login(req, res, next) {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: 'email y password son obligatorios' });
        }

        const user = await userModel.findByEmail(email);
        if (!user) {
            return res.status(401).json({ message: 'Credenciales inválidas' });
        }
        if (!(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ message: 'Credenciales inválidas' });
        }
        if (user.status !== 'activo') {
            return res.status(403).json({ message: 'Usuario inactivo' });
        }

        // Token con vigencia de 60 segundos
        const token = jwt.sign(
            { sub: user.id, email: user.email, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: EXPIRES_IN }
        );

        res.json({
            token,
            token_type: 'Bearer',
            expires_in: 60,
            user: { id: user.id, name: user.name, email: user.email, role: user.role },
        });
    } catch (err) {
        next(err);
    }
}

async function me(req, res, next) {
    try {
        const user = await userModel.findById(req.user.sub);
        if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });
        res.json(user);
    } catch (err) {
        next(err);
    }
}

module.exports = { register, login, me };