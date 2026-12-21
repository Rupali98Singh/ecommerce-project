import React, { useState } from 'react'
import axios from 'axios'
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import './CSS/SitePages.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })
  const [submitting, setSubmitting] = useState(false)
  const [statusMsg, setStatusMsg] = useState('')

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      setSubmitting(true)
      setStatusMsg('')
      const res = await axios.post(`${API_URL}/api/contact/add`, formData)
      if (res.data.success) {
        setStatusMsg('Thank you! Your message has been sent successfully.')
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
      }
    } catch (error) {
      setStatusMsg(error.response?.data?.message || 'Failed to send message. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <Header />

      <section className="page-hero">
        <div className="page-hero-inner">
          <div>
            <span className="hero-badge">24/7 Customer Support</span>
            <h1>We’d Love to Hear From You</h1>
            <p>
              Have a question about an order, product, or delivery? Reach out to our
              support team and we’ll respond as quickly as possible.
            </p>
          </div>
          <div className="page-hero-cards">
            <div className="page-hero-card">
              <h3>&lt; 2 hrs</h3>
              <span>Average Reply</span>
            </div>
            <div className="page-hero-card">
              <h3>Mon–Sat</h3>
              <span>9 AM – 8 PM</span>
            </div>
          </div>
        </div>
      </section>

      <div className="site-section">
        <div className="section-header">
          <div>
            <h2>Contact Us</h2>
            <p>Have a question about an order or product? Send us a message.</p>
          </div>
        </div>

        <div className="contact-grid">
          <div className="info-box">
            <h3 style={{ marginBottom: 18 }}>Get in Touch</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18, color: '#625F52' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <FaMapMarkerAlt color="#20291F" size={18} />
                <span>Lucknow, Uttar Pradesh, India</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <FaPhone color="#20291F" size={18} />
                <span>+91 9876543210</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <FaEnvelope color="#20291F" size={18} />
                <span>info@mywebsite.com</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <FaClock color="#20291F" size={18} />
                <span>Mon - Sat: 9:00 AM - 8:00 PM</span>
              </div>
            </div>
          </div>

          <div className="info-box">
            <h3 style={{ marginBottom: 18 }}>Send a Message</h3>
            {statusMsg && (
              <p style={{ marginBottom: 14, padding: '10px 14px', borderRadius: 8, background: '#EAE5D8', border: '1px solid #46533D', color: '#303B2D', fontWeight: 500 }}>
                {statusMsg}
              </p>
            )}
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Your Name</label>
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
                <label>Email Address</label>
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
                <label>Phone (Optional)</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Subject</label>
                <input
                  type="text"
                  name="subject"
                  placeholder="How can we help?"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea
                  name="message"
                  rows="4"
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>
              <button type="submit" className="btn-primary" disabled={submitting}>
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </>
  )
}

export default Contact
