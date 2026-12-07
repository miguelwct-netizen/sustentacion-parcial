const router = require('express').Router();
const auth = require('./auth.routes');
const products = require('./product.routes');

router.use('/auth', auth);
router.use('/products', products);

module.exports = router;
