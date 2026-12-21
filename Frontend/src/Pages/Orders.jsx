import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { FaBoxOpen } from 'react-icons/fa'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import './CSS/SitePages.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const Orders = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const token = sessionStorage.getItem('token')

  useEffect(() => {
    const fetchOrders = async () => {
      if (!token) {
        setLoading(false)
        return
      }
      try {
        const res = await axios.get(`${API_URL}/api/order/my-orders`, {
          headers: { Authorization: token }
        })
        setOrders(res.data.orders || [])
      } catch (error) {
        console.log('Fetch Orders Error:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchOrders()
  }, [token])

  return (
    <>
      <Header />

      <section className="page-hero">
        <div className="page-hero-inner">
          <div>
            <span className="hero-badge">Order Tracking</span>
            <h1>Your Purchases & Order History</h1>
            <p>
              View every order you’ve placed, check payment status, and track delivery
              updates in real time.
            </p>
          </div>
          <div className="page-hero-cards">
            <div className="page-hero-card">
              <h3>{orders.length}</h3>
              <span>Total Orders</span>
            </div>
            <div className="page-hero-card">
              <h3>100%</h3>
              <span>Secure Payments</span>
            </div>
          </div>
        </div>
      </section>

      <div className="site-section">
        <div className="section-header">
          <div>
            <h2>My Orders</h2>
            <p>Track your recent purchases and payment status</p>
          </div>
          <Link to="/product" className="view-all-link">
            Shop More &rarr;
          </Link>
        </div>

        {!token ? (
          <div className="empty-state">
            <FaBoxOpen size={42} color="#20291F" style={{ marginBottom: 12 }} />
            <h3>Please login to view your orders</h3>
            <p>Sign in with your account to see your order history and tracking status.</p>
            <Link to="/login" className="btn-primary">
              Login Now
            </Link>
          </div>
        ) : loading ? (
          <p>Loading your orders...</p>
        ) : orders.length === 0 ? (
          <div className="empty-state">
            <FaBoxOpen size={42} color="#20291F" style={{ marginBottom: 12 }} />
            <h3>No orders found</h3>
            <p>You haven't placed any orders yet.</p>
            <Link to="/product" className="btn-primary">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <div className="order-card" key={order._id}>
                <div className="order-card-header">
                  <div>
                    <strong>Order #{order._id.slice(-8).toUpperCase()}</strong>
                    <p style={{ fontSize: 13, color: '#666', marginTop: 4 }}>
                      Placed on {new Date(order.createdAt).toLocaleDateString()} &bull;{' '}
                      Payment: {(order.paymentMethod || 'razorpay').toUpperCase()}
                    </p>
                  </div>
                  <span className={`status-badge status-${order.status || 'pending'}`}>
                    {order.status || 'pending'}
                  </span>
                </div>

                <div>
                  {order.items && order.items.length > 0 ? (
                    order.items.map((item, idx) => (
                      <div
                        key={idx}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '8px 0',
                          borderBottom: '1px solid #f7f7f7'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          {(item.productImage || item.productId?.productImage?.[0]?.image) && (
                            <img
                              src={item.productImage || item.productId?.productImage?.[0]?.image}
                              alt={item.productName}
                              style={{ width: 52, height: 52, objectFit: 'cover', borderRadius: 8 }}
                            />
                          )}
                          <div>
                            <div style={{ fontWeight: 600 }}>
                              {item.productName || item.productId?.productName}
                            </div>
                            <div style={{ fontSize: 13, color: '#666' }}>
                              Qty: {item.quantity || 1} &times; ₹{item.productPrice}
                            </div>
                          </div>
                        </div>
                        <strong>₹{(item.productPrice || 0) * (item.quantity || 1)}</strong>
                      </div>
                    ))
                  ) : order.productId ? (
                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0' }}>
                      <span>{order.productId.productName}</span>
                      <strong>₹{order.totalAmount}</strong>
                    </div>
                  ) : null}
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: 14,
                    paddingTop: 10,
                    fontSize: 15
                  }}
                >
                  <span style={{ color: '#555' }}>Deliver to: {order.address}</span>
                  <strong>Total: ₹{order.totalAmount}</strong>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </>
  )
}

export default Orders
