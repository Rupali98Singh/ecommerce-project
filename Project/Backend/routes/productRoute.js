const express = require('express')
const { createProduct, getAllProduct, getSingleProduct, updateProduct, deleteProduct } = require('../controller/productController')
const router = express.Router()
const upload = require('../middleware/upload')
const OnlyAdmin = require('../middleware/OnlyAdmin')
const auth = require('../middleware/auth')

router.post('/add', auth, OnlyAdmin, upload.array('productImage', 5), createProduct)
router.get('/get-all', getAllProduct)
router.get('/get/:id', getSingleProduct)
router.put('/update/:id', auth, OnlyAdmin, upload.array('productImage', 5), updateProduct)
router.delete('/delete/:id', auth, OnlyAdmin, deleteProduct)

module.exports = router
