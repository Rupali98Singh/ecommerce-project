const mongoose = require('mongoose')

const orderItemSchema = new mongoose.Schema({
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "products",
    },
    productName: String,
    productPrice: Number,
    productImage: String,
    quantity: {
        type: Number,
        default: 1
    }
}, { _id: false })

const orderSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
    },
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "products",
    },
    items: [orderItemSchema],
    totalAmount: Number,
    paymentMethod: {
        type: String,
        enum: ["razorpay", "cod"],
        default: "razorpay"
    },
    razorpayOrderId: String,
    paymentId: String,
    name: String,
    email: String,
    phone: String,
    address: String,
    status: {
        type: String,
        default: "pending"
    },
}, { timestamps: true })

module.exports = mongoose.model('Orders', orderSchema)
