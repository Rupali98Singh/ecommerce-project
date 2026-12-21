import React, { useEffect, useState } from 'react'
import axios from 'axios'
import DashboardLayout from '../Components/DashboardLayout'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const Dashboard = () => {
  const [stats, setStats] = useState({
    products: 0,
    categories: 0,
    users: 0,
    orders: 0,
    revenue: 0,
    contacts: 0
  })

  useEffect(() => {
    const fetchStats = async () => {
      const token = localStorage.getItem('token')
      const headers = { Authorization: token }
      try {
        const [prodRes, catRes, userRes, orderRes, contactRes] = await Promise.all([
          axios.get(`${API_URL}/api/product/get-all`),
          axios.get(`${API_URL}/api/category/get-all`),
          axios.get(`${API_URL}/api/user/get-all`),
          axios.get(`${API_URL}/api/order/get-all`, { headers }).catch(() => ({ data: { orders: [] } })),
          axios.get(`${API_URL}/api/contact/get-all`, { headers }).catch(() => ({ data: { contacts: [] } }))
        ])

        const orders = orderRes.data.orders || []
        const revenue = orders.reduce((sum, o) => sum + (Number(o.totalAmount) || 0), 0)

        setStats({
          products: (prodRes.data.products || []).length,
          categories: (catRes.data.category || []).length,
          users: (userRes.data.data || []).length,
          orders: orders.length,
          revenue,
          contacts: (contactRes.data.contacts || []).length
        })
      } catch (error) {
        console.log('Dashboard Stats Error:', error)
      }
    }
    fetchStats()
  }, [])

  const cards = [
    { label: 'Total Products', value: stats.products },
    { label: 'Total Categories', value: stats.categories },
    { label: 'Registered Users', value: stats.users },
    { label: 'Total Orders', value: stats.orders },
    { label: 'Total Revenue', value: `₹${stats.revenue}` },
    { label: 'Contact Messages', value: stats.contacts }
  ]

  return (
    <DashboardLayout>
      <div style={{ padding: '10px 0' }}>
        <h2 style={{ marginBottom: 6, color: '#303B2D' }}>Admin Overview</h2>
        <p style={{ color: '#625F52', marginBottom: 24 }}>Live metrics from your E-Commerce backend</p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 12
        }}>
          {cards.map((card) => (
            <div
              key={card.label}
              style={{
                background: '#EAE5D8',
                borderRadius: 12,
                padding: '16px 14px',
                border: '1px solid #D8D0BD',
                borderTop: '4px solid #46533D'
              }}
            >
              <p style={{ color: '#625F52', fontSize: 12, marginBottom: 6 }}>{card.label}</p>
              <h3 style={{ fontSize: 22, fontWeight: 700, color: '#303B2D', margin: 0 }}>{card.value}</h3>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}

export default Dashboard
