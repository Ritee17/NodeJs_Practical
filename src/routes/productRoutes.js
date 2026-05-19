const router = require('express').Router();
const { body } = require('express-validator');
const { getAll, getOne, create, update, remove } = require('../controllers/productController');
const authenticate = require('../middleware/auth');
const validate = require('../middleware/validate');

const productRules = [
  body('name').trim().notEmpty().withMessage('Product name is required'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('stock').isInt({ min: 0 }).withMessage('Stock must be a non-negative integer'),
];

router.get('/', getAll);
router.get('/:id', getOne);
router.post('/', authenticate, productRules, validate, create);
router.put('/:id', authenticate, productRules, validate, update);
router.delete('/:id', authenticate, remove);

module.exports = router;
