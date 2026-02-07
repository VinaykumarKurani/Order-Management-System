const express = require('express');
const router = express.Router();

const orderController = require('./order.controller');
const authMiddleware = require('../../middlewares/auth.middleware');

router.post('/', authMiddleware, orderController.createOrder);
router.get('/', authMiddleware, orderController.getMyOrders);
router.get('/:id', authMiddleware, orderController.getOrderById);

module.exports = router;
