import React, { useEffect, useState } from 'react'
import axios from 'axios'
import DashboardLayout from '../Components/DashboardLayout'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const Contact = () => {
  const [contacts, setContacts] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchContacts = async () => {
    try {
      setLoading(true)
      const res = await axios.get(`${API_URL}/api/contact/get-all`, {
        headers: { Authorization: localStorage.getItem('token') }
      })
      setContacts(res.data.contacts || [])
    } catch (error) {
      console.log('Fetch Contacts Error:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchContacts()
  }, [])

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/api/contact/delete/${id}`, {
        headers: { Authorization: localStorage.getItem('token') }
      })
      setContacts((prev) => prev.filter((c) => c._id !== id))
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to delete message')
    }
  }

  return (
    <DashboardLayout>
      <div>
        <div style={{ marginBottom: 20 }}>
          <h2 style={{ color: '#303B2D' }}>Contact Messages</h2>
          <p style={{ color: '#625F52' }}>Customer inquiries submitted from the website</p>
        </div>

        {loading ? (
          <p>Loading messages...</p>
        ) : contacts.length === 0 ? (
          <p>No contact messages yet.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {contacts.map((c) => (
              <div
                key={c._id}
                style={{
                  background: '#EAE5D8',
                  border: '1px solid #D8D0BD',
                  borderRadius: 12,
                  padding: 14
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <strong style={{ color: '#303B2D', fontSize: 14 }}>{c.name}</strong>
                  <button
                    type="button"
                    onClick={() => handleDelete(c._id)}
                    style={{
                      background: '#46533D',
                      color: '#F4F0E5',
                      border: 'none',
                      padding: '4px 10px',
                      borderRadius: 6,
                      fontSize: 11,
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                  >
                    Delete
                  </button>
                </div>
                <div style={{ fontSize: 12, color: '#625F52', marginBottom: 6 }}>
                  {c.email} {c.phone ? `• ${c.phone}` : ''}
                </div>
                <div style={{ fontWeight: 600, fontSize: 13, color: '#303B2D', marginBottom: 4 }}>
                  {c.subject}
                </div>
                <div style={{ fontSize: 12, color: '#625F52', lineHeight: 1.5 }}>
                  {c.message}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}

export default Contact
