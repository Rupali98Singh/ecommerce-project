import React, { useEffect, useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import axios from 'axios'
import { FaSearch, FaShoppingCart } from 'react-icons/fa'
import { addToCart } from '../utils/cart'
import "../Pages/CSS/Product.css"
import "../Pages/CSS/SitePages.css"

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()

  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '')
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)

  const [showModal, setShowModal] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [paymentMethod, setPaymentMethod] = useState('razorpay')
  const [placingOrder, setPlacingOrder] = useState(false)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  })

  const fetchCategories = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/category/get-all`)
      setCategories(res.data.category || [])
    } catch (error) {
      console.log(error)
    }
  }

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const res = await axios.get(`${API_URL}/api/product/get-all`)
      setProducts(res.data.products || [])
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCategories()
    fetchProducts()
  }, [])

  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || '')
  }, [searchParams])

  useEffect(() => {
    const buyId = searchParams.get('buy')
    if (buyId && products.length > 0) {
      const target = products.find((p) => p._id === buyId)
      if (target) {
        setSelectedProduct(target)
        setShowModal(true)
      }
    }
  }, [searchParams, products])

  const handleCategorySelect = (catId) => {
    setSelectedCategory(catId)
    if (catId) {
      setSearchParams({ category: catId })
    } else {
      setSearchParams({})
    }
  }

  const filteredProducts = products.filter((item) => {
    const matchesCategory = !selectedCategory || item?.productCategory?._id === selectedCategory
    const matchesSearch =
      !searchTerm.trim() ||
      item.productName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.productDesc?.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const handleAddToCart = (product) => {
    addToCart(product, 1)
    alert(`${product.productName} added to cart!`)
  }

  const handleBuyNow = (product) => {
    setSelectedProduct(product)
    setShowModal(true)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handlePlaceOrder = async (e) => {
    e.preventDefault()
    if (!selectedProduct) return

    try {
      setPlacingOrder(true)
      const token = sessionStorage.getItem('token')
      const headers = token ? { Authorization: token } : {}

      const res = await axios.post(
        `${API_URL}/api/order/create`,
        {
          productId: selectedProduct._id,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          paymentMethod
        },
        { headers }
      )

      if (paymentMethod === 'cod' || res.data.cod) {
        alert('Order placed successfully with Cash on Delivery!')
        setShowModal(false)
        setFormData({ name: '', email: '', phone: '', address: '' })
        if (token) navigate('/orders')
        return
      }

      const opt = {
        key: res.data.key,
        amount: res.data.order.amount,
        currency: 'INR',
        name: "MyWebsite Store",
        description: selectedProduct.productName,
        order_id: res.data.order.id,
        handler: async (response) => {
          await axios.post(`${API_URL}/api/order/verify`, response)
          alert('Payment successful! Your order is confirmed.')
          if (token) navigate('/orders')
        }
      }

      const payment = new window.Razorpay(opt)
      payment.open()

      setShowModal(false)
      setFormData({ name: '', email: '', phone: '', address: '' })
    } catch (error) {
      console.log(error)
      alert(error.response?.data?.message || 'Failed to place order')
    } finally {
      setPlacingOrder(false)
    }
  }

  return (
    <>
      <Header />

      <section className="page-hero">
        <div className="page-hero-inner">
          <div>
            <span className="hero-badge">Curated Store Catalog</span>
            <h1>Explore All Quality Products</h1>
            <p>
              Filter by category or search by name to find electronics, fashion,
              home essentials, and everyday accessories at honest prices.
            </p>
          </div>
          <div className="page-hero-cards">
            <div className="page-hero-card">
              <h3>{products.length}+</h3>
              <span>Live Products</span>
            </div>
            <div className="page-hero-card">
              <h3>{categories.length}+</h3>
              <span>Categories</span>
            </div>
            <div className="page-hero-card">
              <h3>Free</h3>
              <span>Shipping ₹999+</span>
            </div>
            <div className="page-hero-card">
              <h3>COD & Online</h3>
              <span>Secure Checkout</span>
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        <h2>Browse Catalog</h2>

        {/* Search & Category Filter */}
        <div className="products-toolbar">
          <div className="category-pills">
            <button
              type="button"
              className={`pill-btn ${selectedCategory === '' ? 'active' : ''}`}
              onClick={() => handleCategorySelect('')}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat._id}
                type="button"
                className={`pill-btn ${selectedCategory === cat._id ? 'active' : ''}`}
                onClick={() => handleCategorySelect(cat._id)}
              >
                {cat.categoryName}
              </button>
            ))}
          </div>

          <div className="search-box">
            <FaSearch color="#888" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <p style={{ textAlign: 'center', padding: '40px 0' }}>Loading products...</p>
        ) : filteredProducts.length === 0 ? (
          <div className="empty-state">
            <h3>No matching products found</h3>
            <p>Try clearing your search or selecting another category.</p>
          </div>
        ) : (
          <div className="product-list">
            {filteredProducts.map((item) => (
              <div className="product-card" key={item._id}>
                <div>
                  <img
                    src={item.productImage?.[0]?.image}
                    alt={item.productName}
                  />
                  <h3>{item.productName}</h3>
                  <p><strong>Price: ₹{item.productPrice}</strong></p>
                  <p>{item.productDesc}</p>
                  <p style={{ color: '#20291F', fontWeight: 600 }}>
                    {item?.productCategory?.categoryName}
                  </p>
                </div>
                <div className="card-actions">
                  <button
                    type="button"
                    className="btn-cart"
                    onClick={() => handleAddToCart(item)}
                  >
                    <FaShoppingCart /> Add to Cart
                  </button>
                  <button
                    type="button"
                    className="btn-buy"
                    onClick={() => handleBuyNow(item)}
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Order Modal */}
      {showModal && selectedProduct && (
        <div className="modal-overlay">
          <div className="order-modal">
            <button
              className="close-btn"
              onClick={() => setShowModal(false)}
            >
              &times;
            </button>

            <h2>Place Your Order</h2>

            <div className="selected-product">
              <h3>{selectedProduct.productName}</h3>
              <p>Price: ₹{selectedProduct.productPrice}</p>
            </div>

            <form onSubmit={handlePlaceOrder}>
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Address</label>
                <textarea
                  name="address"
                  placeholder="Enter your full address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Payment Method</label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }}
                >
                  <option value="razorpay">Pay Online (Razorpay)</option>
                  <option value="cod">Cash on Delivery (COD)</option>
                </select>
              </div>

              <div className="total-amount">
                Total Amount: ₹{selectedProduct.productPrice}
              </div>

              <button type="submit" className="place-order-btn" disabled={placingOrder}>
                {placingOrder ? 'Processing...' : 'Place Order'}
              </button>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </>
  )
}

export default Products
