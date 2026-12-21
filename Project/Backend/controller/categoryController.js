const cloudinary = require('../config/cloudinary')
const Category = require('../model/categoryModel')

const createCategory = async (req, res) => {
    try {
        const { categoryName } = req.body
        if (!categoryName || !categoryName.trim()) {
            return res.status(400).json({ message: "Category name is required" })
        }
        if (!req.file) {
            return res.status(400).json({ message: "Category image is required" })
        }
        const image = req.file.path
        const result = await cloudinary.uploader.upload(
            image, {
            folder: "category"
        })
        let slug = categoryName.trim().toLowerCase().replace(/\s+/g, '-')
        await Category.create({
            categoryName,
            image: result.secure_url,
            public_id: result.public_id,
            slug: slug
        })
        console.log(categoryName);
        console.log(result)
        res.status(201).json({ message: "Category Successfully", success: true })
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server Error", error })
    }
}

const getAllCategory = async (req, res) => {
    try {
        const category = await Category.find()
        res.status(200).json({ message: "Category fetched Sucsessfully", success: true, category })
    } catch (error) {
        res.status(500).json({ message: "Server error", error })
    }
}

const deleteCategory = async (req, res) => {
    try {
        const deleted = await Category.findByIdAndDelete(req.params.id)
        if (!deleted) {
            return res.status(404).json({ success: false, message: "Category not found" })
        }
        res.status(200).json({ success: true, message: "Category deleted successfully" })
    } catch (error) {
        res.status(500).json({ success: false, message: "Server error", error: error.message })
    }
}

module.exports = { createCategory, getAllCategory, deleteCategory }