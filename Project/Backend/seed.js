const bcryptjs = require('bcryptjs')
const Categories = require('./model/categoryModel')
const Products = require('./model/productModel')
const Users = require('./model/userModel')
const Sliders = require('./model/sliderModel')

const sampleSliders = [
    {
        title: 'New Season Collection 2026',
        subtitle: 'Discover curated electronics, fashion, and home essentials at unbeatable prices.',
        badge: 'New Arrivals',
        buttonText: 'Shop Now',
        buttonLink: '/product',
        image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80'
    },
    {
        title: 'Flat 20% Off on Electronics & Gadgets',
        subtitle: 'Upgrade your everyday setup with wireless audio, smartwatches, and accessories.',
        badge: 'Limited Sale',
        buttonText: 'Explore Electronics',
        buttonLink: '/category',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&q=80'
    },
    {
        title: 'Free Shipping on Orders Above ₹999',
        subtitle: 'Fast doorstep delivery across India with Cash on Delivery & Razorpay checkout.',
        badge: 'Special Offer',
        buttonText: 'Browse Deals',
        buttonLink: '/product',
        image: 'https://images.unsplash.com/photo-1483985988655-717ca3e1b72e?w=1200&q=80'
    }
]

const sampleCategories = [
    {
        categoryName: 'Electronics',
        slug: 'electronics',
        image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600&q=80'
    },
    {
        categoryName: 'Fashion',
        slug: 'fashion',
        image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&q=80'
    },
    {
        categoryName: 'Home & Living',
        slug: 'home-living',
        image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&q=80'
    },
    {
        categoryName: 'Accessories',
        slug: 'accessories',
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80'
    },
    {
        categoryName: 'Footwear',
        slug: 'footwear',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80'
    },
    {
        categoryName: 'Beauty & Care',
        slug: 'beauty-care',
        image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80'
    },
    {
        categoryName: 'Sports & Fitness',
        slug: 'sports-fitness',
        image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80'
    },
    {
        categoryName: 'Books & Stationery',
        slug: 'books-stationery',
        image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&q=80'
    }
]

const sampleProducts = [
    {
        productName: 'Wireless Noise-Cancelling Headphones',
        productDesc: 'Premium over-ear Bluetooth headphones with 40-hour battery life and deep bass.',
        productPrice: '4999',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
        categorySlug: 'electronics'
    },
    {
        productName: 'Smart Fitness Watch Pro',
        productDesc: 'AMOLED display smartwatch with heart-rate monitor, SpO2 tracking, and 7-day battery.',
        productPrice: '3499',
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
        categorySlug: 'electronics'
    },
    {
        productName: 'Portable Bluetooth Speaker',
        productDesc: '360-degree stereo sound with IPX7 waterproof rating and 12-hour playtime.',
        productPrice: '1999',
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80',
        categorySlug: 'electronics'
    },
    {
        productName: 'Classic Denim Jacket',
        productDesc: 'Tailored washed cotton denim jacket for all-season casual layering.',
        productPrice: '2199',
        image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80',
        categorySlug: 'fashion'
    },
    {
        productName: 'Organic Linen Casual Shirt',
        productDesc: 'Breathable sage-toned linen blend shirt tailored for daily comfort.',
        productPrice: '1499',
        image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80',
        categorySlug: 'fashion'
    },
    {
        productName: 'Minimalist Ceramic Table Lamp',
        productDesc: 'Warm ambient bedside lamp with matte ceramic base and linen shade.',
        productPrice: '1599',
        image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80',
        categorySlug: 'home-living'
    },
    {
        productName: 'Nordic Cotton Throw Blanket',
        productDesc: 'Soft hand-woven breathable cotton throw for sofa and bedroom decor.',
        productPrice: '1299',
        image: 'https://images.unsplash.com/photo-1580301762395-21ce84d00bc6?w=600&q=80',
        categorySlug: 'home-living'
    },
    {
        productName: 'Polarized Aviator Sunglasses',
        productDesc: 'UV400 polarized lenses with lightweight stainless steel frame.',
        productPrice: '999',
        image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80',
        categorySlug: 'accessories'
    },
    {
        productName: 'Leather Everyday Backpack',
        productDesc: 'Water-resistant vegan leather backpack with padded 15-inch laptop sleeve.',
        productPrice: '2499',
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80',
        categorySlug: 'accessories'
    },
    {
        productName: 'Running Sneakers Ultra',
        productDesc: 'Lightweight breathable mesh running shoes with cushioned EVA sole.',
        productPrice: '2799',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
        categorySlug: 'footwear'
    },
    {
        productName: 'Botanical Hydrating Serum',
        productDesc: 'Niacinamide & green tea facial serum for daily glow and hydration.',
        productPrice: '799',
        image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=80',
        categorySlug: 'beauty-care'
    },
    {
        productName: 'Non-Slip Cork Yoga Mat',
        productDesc: 'Eco-friendly 6mm high-density cork and natural rubber exercise mat.',
        productPrice: '1699',
        image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&q=80',
        categorySlug: 'sports-fitness'
    },
    {
        productName: 'Hardcover Dot-Grid Journal',
        productDesc: '120 GSM fountain-pen friendly ivory paper notebook with ribbon bookmark.',
        productPrice: '499',
        image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&q=80',
        categorySlug: 'books-stationery'
    }
]

const seedData = async () => {
    try {
        // Seed Admin & Demo User if not present
        const adminExists = await Users.findOne({ email: 'admin@shoppy.com' })
        if (!adminExists) {
            const adminPassword = await bcryptjs.hash('admin123', 10)
            await Users.create({
                name: 'Shoppy Admin',
                email: 'admin@shoppy.com',
                password: adminPassword,
                phone: '9876543210',
                address: 'Lucknow, Uttar Pradesh, India',
                role: 'admin'
            })
            console.log('Seeded admin user: admin@shoppy.com / admin123')
        }

        const userExists = await Users.findOne({ email: 'user@shoppy.com' })
        if (!userExists) {
            const userPassword = await bcryptjs.hash('user123', 10)
            await Users.create({
                name: 'Demo Customer',
                email: 'user@shoppy.com',
                password: userPassword,
                phone: '9876501234',
                address: 'Gomti Nagar, Lucknow, India',
                gender: 'Male',
                dob: '1999-05-15',
                role: 'user'
            })
            console.log('Seeded demo user: user@shoppy.com / user123')
        }

        // Upsert Categories by slug so all 8 sample categories exist
        const catMap = {}
        for (const cat of sampleCategories) {
            let existing = await Categories.findOne({ slug: cat.slug })
            if (!existing) {
                existing = await Categories.create(cat)
            }
            catMap[cat.slug] = existing._id
        }

        // Upsert Products by productName so all 13 sample products exist
        for (const item of sampleProducts) {
            const existing = await Products.findOne({ productName: item.productName })
            if (!existing) {
                await Products.create({
                    productName: item.productName,
                    productDesc: item.productDesc,
                    productPrice: item.productPrice,
                    productImage: [{ image: item.image }],
                    productCategory: catMap[item.categorySlug]
                })
            }
        }
        // Seed Sliders if empty
        const sliderCount = await Sliders.countDocuments()
        if (sliderCount === 0) {
            await Sliders.insertMany(sampleSliders)
            console.log('Seeded 3 sample sliders')
        }

        console.log('Sample categories & products ensured in MongoDB')
    } catch (error) {
        console.log('Seed Data Error:', error.message)
    }
}

module.exports = seedData
