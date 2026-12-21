const jwt = require('jsonwebtoken')
const Users = require('../model/userModel')
const bcryptjs = require('bcryptjs')
const {v4:uuid} = require('uuid')

const createUser = async (req, res) => {
    try {
        const { name, email, password, phone, dob, address, gender, role } = req.body

        if (!name || !email || !password) {
            return res.status(400).json({ success: false, message: "All fields are required" })
        }

        const existingUser = await Users.findOne({ email })
        if (existingUser) {
            return res.status(400).json({ success: false, message: "Email already registered" })
        }

        const hashPassword = await bcryptjs.hash(password, 10)

        const user = new Users({
            name,
            email,
            password: hashPassword,
            phone,
            dob,
            address,
            gender,
            role

        })

        await user.save()

        return res.status(201).json({
            success: true,
            message: "User Created Successfully",
            data: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                address: user.address,
                dob: user.dob,
                gender: user.gender,

            }
        })

    } catch (error) {
        console.log("Create User Error:", error)

        return res.status(500).json({ success: false, message: error.message })
    }
}

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body

        const user = await Users.findOne({ email })

        if (!user) {
            return res.status(404).json({ message: "User not found", success: false })
        }

        const hashPassword = await bcryptjs.compare(password, user.password)

        if (!hashPassword) {
            return res.status(400).json({ message: "Invalid password", success: false })
        }

        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        )
        res.status(200).json({ message: "User Login Successfully", token })

    } catch (error) {
        res.status(500).json({ message: "Server error", success: false })
    }
}
const getSingleUser = async (req, res) => {
    try {
        const id = req.user.id

        const user = await Users.findById(id)

        if (!user) {
            return res.status(404).json({ message: "User not found" })
        }

        return res.status(200).json({ message: "User Found", data: user })

    } catch (error) {
        return res.status(500).json({ message: "Server error" })
    }
}

const getAllUser = async (req, res) => {
    try {
        const user = await Users.find()

        return res.status(200).json({ message: "User Found", data: user, success: true })

    } catch (error) {
        return res.status(500).json({ message: "Server error", success: false })
    }
}


const updateUSer = async (req, res) => {
    try {
        const id = req.user.id
        if (!id) {
            return res.status(404).json({ message: "User not found", success: false })
        }
        const updateUSer = await Users.findByIdAndUpdate(
            id,
            req.body,
            { new: true }
        )
        if (!updateUSer) {
            return res.status(400).json({ message: "Error during updatethe user", success: false })
        }
        res.status(200).json({ message: "User update successfully", success: true, updateUSer })

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server Error", success: false, error })

    }
}


const loginAdmin = async (req, res) => {
    try {
        const { email, password } = req.body

        const user = await Users.findOne({ email })

        if (!user) {
            return res.status(404).json({ message: "User not found", success: false })
        }

        if (user.role != 'admin') {
            return res.status(404).json({ message: "Invalid Email or password" })
        }

        const hashPassword = await bcryptjs.compare(password, user.password)

        if (!hashPassword) {
            return res.status(400).json({ message: "Invalid password", success: false })
        }
        const sessionId = uuid()

        user.sessionId = sessionId
        console.log(user);
        await user.save()
        const token = jwt.sign(
            { id: user._id, role: user.role, sessionId: sessionId },
            process.env.JWT_SECRET,
            { expiresIn: '7day' }
        )
        res.status(200).json({ message: "User Login Successfully", token })

    } catch (error) {
        console.log(error);

        res.status(500).json({ message: "Server error", success: false })
    }
}


// const refreshToken = async (req, res) => {
//     try {
//         const user = await Users.findById(req.user.id)

//         if (req.user.sessionId != user.sessionId) {
//             return res.status(401).json({ message: "Invalid session" })
//         }
//         const token = jwt.sign(
//             { id: req.user.id, role: req.user.role, sessionId: user.sessionId },
//             process.env.JWT_SECRET,
//             { expiresIn: "1m" }
//         )
//         res.json({ message: "new token", token })

//     } catch (error) {
//         res.json(error)

//     }
// }

const logoutAdmin = async (req, res) => {
    try {
        const user = await Users.findById(req.user.id)
        if (!user) {
            return res.status(404).json({ message: "user not found" })
        }
        user.sessionId = null
        await user.save()
        res.status(200).json({ message: "Logout Successfully" })
    } catch (error) {
        res.status(500).json({ message: "Server Error", error })

    }
}
module.exports = { createUser, loginUser, getSingleUser, getAllUser, updateUSer, loginAdmin, logoutAdmin }
