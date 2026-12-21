import React, { useEffect, useState } from 'react'
import axios from 'axios'
import DashboardLayout from '../Components/DashboardLayout'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const Order = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchOrders = async () => {
    try {
      setLoading(true)
      const res = await axios.get(`${API_URL}/api/order/get-all`, {
        headers: { Authorization: localStorage.getItem('token') }
      })
      setOrders(res.data.orders || [])
    } catch (error) {
      console.log('Fetch Orders Error:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchOrders()
  }, [])

  const handleStatusChange = async (id, status) => {
    try {
      await axios.put(
        `${API_URL}/api/order/status/${id}`,
        { status },
        { headers: { Authorization: localStorage.getItem('token') } }
      )
      setOrders((prev) => prev.map((o) => (o._id === id ? { ...o, status } : o)))
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to update status')
    }
  }

  return (
    <DashboardLayout>
      <div>
        <div style={{ marginBottom: 20 }}>
          <h2 style={{ color: '#303B2D' }}>All Orders</h2>
          <p style={{ color: '#625F52' }}>Manage customer orders and update delivery status</p>
        </div>

        {loading ? (
          <p>Loading orders...</p>
        ) : orders.length === 0 ? (
          <p>No orders placed yet.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {orders.map((order, idx) => (
              <div
                key={order._id}
                style={{
                  background: '#EAE5D8',
                  border: '1px solid #D8D0BD',
                  borderRadius: 12,
                  padding: 14
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <strong style={{ color: '#303B2D', fontSize: 14 }}>
                    #{idx + 1} &bull; {order.name}
                  </strong>
                  <strong style={{ color: '#303B2D', fontSize: 15 }}>₹{order.totalAmount}</strong>
                </div>
                <div style={{ fontSize: 12, color: '#625F52', marginBottom: 6 }}>
                  {order.email} &bull; {order.phone}
                </div>
                <div style={{ fontSize: 12, color: '#625F52', marginBottom: 8 }}>
                  {order.items && order.items.length > 0
                    ? order.items.map((it) => `${it.productName} × ${it.quantity}`).join(', ')
                    : order.productId?.productName || 'Product'}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: '#46533D' }}>
                    {(order.paymentMethod || 'razorpay').toUpperCase()}
                  </span>
                  <select
                    className="form-select form-select-sm"
                    style={{ width: 'auto', fontSize: 12, borderColor: '#D8D0BD' }}
                    value={order.status || 'pending'}
                    onChange={(e) => handleStatusChange(order._id, e.target.value)}
                  >
                    <option value="pending">pending</option>
                    <option value="paid">paid</option>
                    <option value="processing">processing</option>
                    <option value="shipped">shipped</option>
                    <option value="delivered">delivered</option>
                    <option value="cancelled">cancelled</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}

export default Order
