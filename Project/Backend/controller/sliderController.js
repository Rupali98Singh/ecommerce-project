const Sliders = require('../model/sliderModel')
const cloudinary = require('../config/cloudinary')

const createSlider = async (req, res) => {
    try {
        const { title, subtitle, badge, buttonText, buttonLink } = req.body
        if (!title) {
            return res.status(400).json({ success: false, message: "Slider title is required" })
        }

        let imageUrl = req.body.image || ''
        let publicId = ''

        if (req.file) {
            const result = await cloudinary.uploader.upload(req.file.path, {
                folder: "sliders"
            })
            imageUrl = result.secure_url
            publicId = result.public_id
        }

        if (!imageUrl) {
            return res.status(400).json({ success: false, message: "Slider image is required" })
        }

        const slider = await Sliders.create({
            title,
            subtitle,
            badge,
            buttonText,
            buttonLink,
            image: imageUrl,
            public_id: publicId
        })

        res.status(201).json({ success: true, message: "Slider created successfully", slider })
    } catch (error) {
        console.log("Create Slider Error:", error)
        res.status(500).json({ success: false, message: "Server error", error: error.message })
    }
}

const getAllSliders = async (req, res) => {
    try {
        const sliders = await Sliders.find({ isActive: true }).sort({ createdAt: -1 })
        res.status(200).json({ success: true, sliders })
    } catch (error) {
        console.log("Get Sliders Error:", error)
        res.status(500).json({ success: false, message: "Server error", error: error.message })
    }
}

const deleteSlider = async (req, res) => {
    try {
        const deleted = await Sliders.findByIdAndDelete(req.params.id)
        if (!deleted) {
            return res.status(404).json({ success: false, message: "Slider not found" })
        }
        res.status(200).json({ success: true, message: "Slider deleted successfully" })
    } catch (error) {
        res.status(500).json({ success: false, message: "Server error", error: error.message })
    }
}

module.exports = { createSlider, getAllSliders, deleteSlider }
