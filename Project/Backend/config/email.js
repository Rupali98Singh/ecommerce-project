const nodemailer = require('nodemailer')

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth:{
        email: process.env.USER_EMAIL,
        pass:process.env.USER_PASS
    }
})

module.exports = transporter