const jwt = require('jsonwebtoken')
const User = require('../model/userModel')
const auth = async (req, res, next) => {
    try {
        const token = req.headers.authorization

        if (!token) {
            return res.status(401).json({ message: "Unauthroize token" })
        }

        const decode = jwt.verify(token, process.env.JWT_SECRET)

        // const user = await Users.findbyId(decode.id)
        // console.log()
        // if (!user || user.sessioId !== decode.sessioId) {
        //     return res.status(401).json({ message: "Session Expired" })
        // }
        req.user = decode
        next()
    } catch (error) {
        res.status(401).json({ message: "Unauthorized user" })
    }
}

module.exports = auth