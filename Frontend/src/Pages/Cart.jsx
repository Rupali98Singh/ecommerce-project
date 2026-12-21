import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { FaTrash, FaShoppingBag } from 'react-icons/fa'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { getCart, updateCartQuantity, removeFromCart, clearCart } from '../utils/cart'
import './CSS/Product.css'
import './CSS/SitePages.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const Cart = () => {
  const [cart, setCart] = useState([])
  const [showCheckout, setShowCheckout] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState('cod')
  const [placingOrder, setPlacingOrder] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  })

  const navigate = useNavigate()

  const loadCart = () => {
    setCart(getCart())
  }

  useEffect(() => {
    loadCart()
    window.addEventListener('cartUpdated', loadCart)
    return () => window.removeEventListener('cartUpdated', loadCart)
  }, [])

  const subtotal = cart.reduce((sum, item) => sum + item.productPrice * item.quantity, 0)
  const shipping = subtotal > 999 || subtotal === 0 ? 0 : 99
  const total = subtotal + shipping

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleCheckout = async (e) => {
    e.preventDefault()
    if (cart.length === 0) return

    try {
      setPlacingOrder(true)
      const token = sessionStorage.getItem('token')
      const headers = token ? { Authorization: token } : {}

      const items = cart.map((item) => ({
        productId: item._id,
        quantity: item.quantity
      }))

      const res = await axios.post(
        `${API_URL}/api/order/create`,
        {
          items,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          paymentMethod
        },
        { headers }
      )

      if (paymentMethod === 'cod' || res.data.cod) {
        clearCart()
        setShowCheckout(false)
        alert('Order placed successfully!')
        if (token) navigate('/orders')
        return
      }

      const opt = {
        key: res.data.key,
        amount: res.data.order.amount,
        currency: 'INR',
        name: 'MyWebsite Store',
        description: `Order for ${cart.length} item(s)`,
        order_id: res.data.order.id,
        handler: async (response) => {
          await axios.post(`${API_URL}/api/order/verify`, response)
          clearCart()
          setShowCheckout(false)
          alert('Payment successful! Order confirmed.')
          if (token) navigate('/orders')
        }
      }

      const payment = new window.Razorpay(opt)
      payment.open()
    } catch (error) {
      console.log('Checkout Error:', error)
      alert(error.response?.data?.message || 'Checkout failed')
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
            <span className="hero-badge">Shopping Bag</span>
            <h1>Review Your Cart & Checkout</h1>
            <p>
              Adjust quantities, review your order summary, and complete your purchase
              with Cash on Delivery or Razorpay online payment.
            </p>
          </div>
          <div className="page-hero-cards">
            <div className="page-hero-card">
              <h3>{cart.length}</h3>
              <span>Item(s) in Cart</span>
            </div>
            <div className="page-hero-card">
              <h3>{shipping === 0 && subtotal > 0 ? 'Free' : '₹999+'}</h3>
              <span>Free Shipping</span>
            </div>
          </div>
        </div>
      </section>

      <div className="site-section">
        <div className="section-header">
          <div>
            <h2>Your Shopping Cart</h2>
            <p>{cart.length} product(s) in your cart</p>
          </div>
          <Link to="/product" className="view-all-link">
            Continue Shopping &rarr;
          </Link>
        </div>

        {cart.length === 0 ? (
          <div className="empty-state">
            <FaShoppingBag size={42} color="#20291F" style={{ marginBottom: 12 }} />
            <h3>Your cart is empty</h3>
            <p>Looks like you haven't added any products yet.</p>
            <Link to="/product" className="btn-primary">
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items-box">
              {cart.map((item) => (
                <div className="cart-item-row" key={item._id}>
                  <img src={item.productImage} alt={item.productName} />
                  <div className="cart-item-info">
                    <h4>{item.productName}</h4>
                    <p>{item.categoryName}</p>
                    <p><strong>₹{item.productPrice}</strong></p>
                  </div>
                  <div className="qty-controls">
                    <button
                      type="button"
                      onClick={() => updateCartQuantity(item._id, -1)}
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateCartQuantity(item._id, 1)}
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    className="remove-btn"
                    onClick={() => removeFromCart(item._id)}
                  >
                    <FaTrash />
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-summary-box">
              <h3 style={{ marginBottom: 16 }}>Order Summary</h3>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
              </div>
              <div className="summary-total">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
              <button
                type="button"
                className="btn-primary"
                style={{ width: '100%', justifyContent: 'center', marginTop: 20 }}
                onClick={() => setShowCheckout(true)}
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>

      {showCheckout && (
        <div className="modal-overlay">
          <div className="order-modal">
            <button className="close-btn" onClick={() => setShowCheckout(false)}>
              &times;
            </button>
            <h2>Checkout</h2>
            <form onSubmit={handleCheckout}>
              <div className="form-group">
                <label>Full Name</label>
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
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Delivery Address</label>
                <textarea
                  name="address"
                  placeholder="Enter full address"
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
                  <option value="cod">Cash on Delivery (COD)</option>
                  <option value="razorpay">Pay Online (Razorpay)</option>
                </select>
              </div>
              <div className="total-amount">Total: ₹{total}</div>
              <button type="submit" className="place-order-btn" disabled={placingOrder}>
                {placingOrder ? 'Placing Order...' : 'Confirm Order'}
              </button>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </>
  )
}

export default Cart
