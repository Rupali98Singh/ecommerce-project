const Products = require('../model/productModel')
const cloudinary = require('../config/cloudinary')

const createProduct = async (req, res) => {
    try {
        const { productName, productDesc, productPrice, productCategory } = req.body
        if (!req.files || req.files.length === 0 || req.files.length > 5) {
            return res.status(400).json({ message: "Please upload between 1 and 5 product images" })
        }
        if (!productName || !productPrice || !productCategory) {
            return res.status(400).json({ message: "Product name, price and category are required" })
        }
        let productImage = await Promise.all(
            req.files.map(async (file) => {
                const result = await cloudinary.uploader.upload(file.path, {
                    folder: "products"
                })
                return {
                    image: result.secure_url,
                    public_id: result.public_id
                }
            })
        )
        const product = await Products.create({
            productName,
            productDesc,
            productPrice,
            productImage,
            productCategory,
        })
        res.status(200).json({ message: "Product Successfully", success: true, product })
    } catch (error) {
        res.status(500).json({ message: "Server error", error })
        console.log(error)
    }
}

const getAllProduct = async (req, res) => {
    try {
        const { category, search } = req.query
        const filter = {}
        if (category) {
            filter.productCategory = category
        }
        if (search) {
            filter.productName = { $regex: search, $options: 'i' }
        }
        const products = await Products.find(filter).populate('productCategory')
        res.status(200).json({ message: "Product fetched Successfully", success: true, products })
    } catch (error) {
        res.status(500).json({ message: "Server error", error })
        console.log(error)
    }
}

const getSingleProduct = async (req, res) => {
    try {
        const product = await Products.findById(req.params.id).populate('productCategory')
        if (!product) {
            return res.status(404).json({ success: false, message: "Product not found" })
        }
        res.status(200).json({ success: true, product })
    } catch (error) {
        res.status(500).json({ success: false, message: "Server error", error: error.message })
    }
}

const updateProduct = async (req, res) => {
    try {
        const { productName, productDesc, productPrice, productCategory } = req.body
        const updateData = { productName, productDesc, productPrice, productCategory }

        if (req.files && req.files.length > 0) {
            updateData.productImage = await Promise.all(
                req.files.map(async (file) => {
                    const result = await cloudinary.uploader.upload(file.path, {
                        folder: "products"
                    })
                    return {
                        image: result.secure_url,
                        public_id: result.public_id
                    }
                })
            )
        }

        const product = await Products.findByIdAndUpdate(req.params.id, updateData, { new: true }).populate('productCategory')
        if (!product) {
            return res.status(404).json({ success: false, message: "Product not found" })
        }
        res.status(200).json({ success: true, message: "Product updated successfully", product })
    } catch (error) {
        res.status(500).json({ success: false, message: "Server error", error: error.message })
    }
}

const deleteProduct = async (req, res) => {
    try {
        const product = await Products.findByIdAndDelete(req.params.id)
        if (!product) {
            return res.status(404).json({ success: false, message: "Product not found" })
        }
        res.status(200).json({ success: true, message: "Product deleted successfully" })
    } catch (error) {
        res.status(500).json({ success: false, message: "Server error", error: error.message })
    }
}

module.exports = { createProduct, getAllProduct, getSingleProduct, updateProduct, deleteProduct }
