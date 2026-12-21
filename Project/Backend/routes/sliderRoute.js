const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth')
const OnlyAdmin = require('../middleware/OnlyAdmin')
const upload = require('../middleware/upload')
const { createSlider, getAllSliders, deleteSlider } = require('../controller/sliderController')

router.post('/add', auth, OnlyAdmin, upload.single('image'), createSlider)
router.get('/get-all', getAllSliders)
router.delete('/delete/:id', auth, OnlyAdmin, deleteSlider)

module.exports = router
