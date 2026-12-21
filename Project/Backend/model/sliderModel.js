const mongoose = require('mongoose')

const sliderSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    subtitle: {
        type: String,
        trim: true
    },
    badge: {
        type: String,
        default: 'Special Offer',
        trim: true
    },
    buttonText: {
        type: String,
        default: 'Shop Now'
    },
    buttonLink: {
        type: String,
        default: '/product'
    },
    image: {
        type: String,
        required: true
    },
    public_id: {
        type: String
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, { timestamps: true })

module.exports = mongoose.model('sliders', sliderSchema)
