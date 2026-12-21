const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth')
const OnlyAdmin = require('../middleware/OnlyAdmin')
const { createContact, getAllContacts, deleteContact } = require('../controller/contactController')

router.post('/add', createContact)
router.get('/get-all', auth, OnlyAdmin, getAllContacts)
router.delete('/delete/:id', auth, OnlyAdmin, deleteContact)

module.exports = router
