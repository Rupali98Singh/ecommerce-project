const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth')
const OnlyAdmin = require('../middleware/OnlyAdmin')
const { createOrder, verifyPayment, getMyOrders, getAllOrders, updateOrderStatus } = require('../controller/orderController')

router.post('/create', createOrder)
router.post('/verify', verifyPayment)
router.get('/my-orders', auth, getMyOrders)
router.get('/get-all', auth, OnlyAdmin, getAllOrders)
router.put('/status/:id', auth, OnlyAdmin, updateOrderStatus)

module.exports = router
