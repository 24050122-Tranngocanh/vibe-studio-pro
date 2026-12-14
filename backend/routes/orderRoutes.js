const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

router.get('/', orderController.getOrders);
router.post('/', orderController.checkout);
router.patch('/:id/status', orderController.updateOrderStatus);
router.post('/voucher', orderController.validateVoucher);

module.exports = router;
