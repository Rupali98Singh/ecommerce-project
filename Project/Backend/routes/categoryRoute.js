const express = require('express')
const { createCategory, getAllCategory, deleteCategory } = require('../controller/categoryController')
const router = express.Router()
const auth = require('../middleware/auth')
const OnlyAdmin = require('../middleware/OnlyAdmin')
const upload = require('../middleware/upload')

router.post('/add', auth, OnlyAdmin, upload.single('image'), createCategory)
router.get('/get-all', getAllCategory)
router.delete('/delete/:id', auth, OnlyAdmin, deleteCategory)

module.exports = router
