const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const connectDB = require('./config/db')
const seedData = require('./seed')

const app = express()
dotenv.config()

app.use(express.json())
app.use(cors())

const PORT = process.env.PORT || 4000

app.get('/', (req, res) => {
    res.status(200).json({ message: "Server is running" })
})

const userRoute = require('./routes/userRoute')
app.use('/api/user', userRoute)

const categoryRouter = require('./routes/categoryRoute')
app.use('/api/category', categoryRouter)

const productRouter = require('./routes/productRoute')
app.use('/api/product', productRouter)

const orderRouter = require('./routes/orderRoute')
app.use('/api/order', orderRouter)

const contactRouter = require('./routes/contactRoute')
app.use('/api/contact', contactRouter)

const sliderRouter = require('./routes/sliderRoute')
app.use('/api/slider', sliderRouter)

connectDB().then(() => {
    seedData()
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})
