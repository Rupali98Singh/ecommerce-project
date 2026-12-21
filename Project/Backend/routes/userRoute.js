const express = require('express')
const { createUser, getSingleUser, getAllUser, loginUser, updateUSer, loginAdmin,logoutAdmin } = require('../controller/userController')
const auth = require('../middleware/auth')

const route = express.Router()

route.post('/register', createUser)
route.get('/get-single', auth, getSingleUser)
route.get('/get-all', getAllUser)
route.post('/login', loginUser)
route.post('/admin-login', loginAdmin)
route.put('/update', auth, updateUSer)

// route.get('/refresh', auth, refreshToken)
route.get('/logout', auth, logoutAdmin)




module.exports = route