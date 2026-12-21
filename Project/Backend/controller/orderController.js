const Orders = require('../model/orderModel')
const Razorpay = require('razorpay')
const crypto = require('crypto')
const jwt = require('jsonwebtoken')
const Products = require('../model/productModel')
const Users = require('../model/userModel')

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
})

const getOptionalUserId = (req) => {
    try {
        const token = req.headers.authorization
        if (!token) return null
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        return decoded?.id || null
    } catch {
        return null
    }
}

const createOrder = async (req, res) => {
    try {
        const { productId, items, name, email, phone, address, paymentMethod = 'razorpay' } = req.body

        if (!name || !email || !phone || !address) {
            return res.status(400).json({ success: false, message: "Name, email, phone and address are required" })
        }

        const userId = getOptionalUserId(req)
        let orderItems = []
        let totalAmount = 0
        let primaryProductId = productId || null

        if (Array.isArray(items) && items.length > 0) {
            for (const item of items) {
                const product = await Products.findById(item.productId || item._id)
                if (!product) {
                    return res.status(404).json({ success: false, message: "One or more products not found" })
                }
                const qty = Math.max(1, Number(item.quantity) || 1)
                const price = Number(product.productPrice) || 0
                totalAmount += price * qty
                orderItems.push({
                    productId: product._id,
                    productName: product.productName,
                    productPrice: price,
                    productImage: product.productImage?.[0]?.image || '',
                    quantity: qty
                })
            }
            primaryProductId = orderItems[0]?.productId || null
        } else if (productId) {
            const product = await Products.findById(productId)
            if (!product) {
                return res.status(404).json({ success: false, message: "Product not found" })
            }
            const price = Number(product.productPrice) || 0
            totalAmount = price
            orderItems = [{
                productId: product._id,
                productName: product.productName,
                productPrice: price,
                productImage: product.productImage?.[0]?.image || '',
                quantity: 1
            }]
        } else {
            return res.status(400).json({ success: false, message: "Product or cart items are required" })
        }

        if (paymentMethod === 'cod') {
            const createdOrder = await Orders.create({
                userId,
                productId: primaryProductId,
                items: orderItems,
                totalAmount,
                paymentMethod: 'cod',
                name,
                email,
                phone,
                address,
                status: 'pending'
            })
            return res.status(201).json({
                success: true,
                cod: true,
                message: "Order placed successfully (Cash on Delivery)",
                order: createdOrder
            })
        }

        const razorpayOrder = await razorpay.orders.create({
            amount: Math.round(totalAmount * 100),
            currency: "INR",
        })

        await Orders.create({
            userId,
            productId: primaryProductId,
            items: orderItems,
            totalAmount,
            paymentMethod: 'razorpay',
            razorpayOrderId: razorpayOrder.id,
            name,
            email,
            phone,
            address,
            status: 'pending'
        })

        res.status(201).json({ success: true, order: razorpayOrder, key: process.env.RAZORPAY_KEY_ID })

    } catch (error) {
        console.log("Create Order Error:", error)
        return res.status(500).json({ success: false, message: error.message })
    }
}

const verifyPayment = async (req, res) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body
        const sign = crypto
            .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
            .update(razorpay_order_id + "|" + razorpay_payment_id)
            .digest('hex')
        if (sign !== razorpay_signature) {
            return res.status(400).json({ success: false, message: "Invalid Signature" })
        }
        const order = await Orders.findOneAndUpdate(
            { razorpayOrderId: razorpay_order_id },
            {
                paymentId: razorpay_payment_id,
                status: "paid"
            },
            { new: true }
        )
        res.status(200).json({ success: true, message: "Payment Successfully", order })

    } catch (error) {
        console.log("Verify Payment Error:", error)
        res.status(500).json({ success: false, message: error.message })
    }
}

const getMyOrders = async (req, res) => {
    try {
        const user = await Users.findById(req.user.id)
        const query = user?.email
            ? { $or: [{ userId: req.user.id }, { email: user.email }] }
            : { userId: req.user.id }

        const orders = await Orders.find(query)
            .populate('productId')
            .populate('items.productId')
            .sort({ createdAt: -1 })

        res.status(200).json({ success: true, orders })
    } catch (error) {
        console.log("Get My Orders Error:", error)
        res.status(500).json({ success: false, message: error.message })
    }
}

const getAllOrders = async (req, res) => {
    try {
        const orders = await Orders.find()
            .populate('productId')
            .populate('items.productId')
            .sort({ createdAt: -1 })
        res.status(200).json({ success: true, orders })
    } catch (error) {
        console.log("Get All Orders Error:", error)
        res.status(500).json({ success: false, message: error.message })
    }
}

const updateOrderStatus = async (req, res) => {
    try {
        const { id } = req.params
        const { status } = req.body
        const allowed = ['pending', 'paid', 'processing', 'shipped', 'delivered', 'cancelled']
        if (!allowed.includes(status)) {
            return res.status(400).json({ success: false, message: "Invalid status value" })
        }
        const order = await Orders.findByIdAndUpdate(id, { status }, { new: true })
        if (!order) {
            return res.status(404).json({ success: false, message: "Order not found" })
        }
        res.status(200).json({ success: true, message: "Order status updated", order })
    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }
}

module.exports = { createOrder, verifyPayment, getMyOrders, getAllOrders, updateOrderStatus }
