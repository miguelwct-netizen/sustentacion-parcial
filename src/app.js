require('dotenv').config();
const express = require('express');
const cors = require('cors');
const routes = require('./routes');
const pool = require('./config/mysql');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.json({ ok: true, service: 'parcial-api' }));
app.use('/api', routes);

// 404
app.use((req, res) => res.status(404).json({ message: 'Ruta no encontrada' }));

// Errores centralizados
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ message: 'Error interno del servidor' });
});

const PORT = process.env.PORT || 3000;

(async () => {
    try {
        await pool.query('SELECT 1');           // valida conexión MySQL
        console.log('MySQL conectado');
        require('./config/sqlite');             // crea products.db y su tabla
        app.listen(PORT, () => console.log(`API en http://localhost:${PORT}`));
    } catch (err) {
        console.error('No se pudo iniciar:', err.message);
        process.exit(1);
    }
})();