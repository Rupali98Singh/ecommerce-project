import React from 'react'
import { Link } from 'react-router-dom'
import { FaAward, FaUsers, FaCheckCircle, FaRocket } from 'react-icons/fa'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import './CSS/SitePages.css'

const About = () => {
  return (
    <>
      <Header />

      <section className="page-hero">
        <div className="page-hero-inner">
          <div>
            <span className="hero-badge">About Our Store</span>
            <h1>Built for Simple, Reliable Online Shopping</h1>
            <p>
              MyWebsite is a full-stack e-commerce platform offering curated electronics,
              fashion, home essentials, and accessories with transparent pricing and fast delivery.
            </p>
          </div>
          <div className="page-hero-cards">
            <div className="page-hero-card">
              <h3>100%</h3>
              <span>Verified Quality</span>
            </div>
            <div className="page-hero-card">
              <h3>7-Day</h3>
              <span>Easy Returns</span>
            </div>
            <div className="page-hero-card">
              <h3>24/7</h3>
              <span>Customer Care</span>
            </div>
            <div className="page-hero-card">
              <h3>Pan-India</h3>
              <span>Fast Delivery</span>
            </div>
          </div>
        </div>
      </section>

      <section className="site-section">
        <div className="about-grid">
          <div className="info-box">
            <h2 style={{ marginBottom: 14 }}>Who We Are</h2>
            <p style={{ color: '#555', lineHeight: 1.7, marginBottom: 14 }}>
              We started with a clear mission: make quality everyday products accessible
              with a clean shopping experience, honest prices, and dependable customer support.
            </p>
            <p style={{ color: '#555', lineHeight: 1.7, marginBottom: 22 }}>
              Every item in our catalog is carefully verified for quality before it reaches your doorstep.
            </p>
            <Link to="/product" className="btn-primary">
              Explore Products
            </Link>
          </div>

          <div className="features-grid about-features-grid">
            <div className="feature-card">
              <div className="feature-icon"><FaAward /></div>
              <h4>Verified Quality</h4>
              <p>Handpicked products from trusted suppliers.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><FaUsers /></div>
              <h4>Customer First</h4>
              <p>Dedicated support for every order you place.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><FaCheckCircle /></div>
              <h4>Secure Payments</h4>
              <p>Razorpay online checkout & Cash on Delivery.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><FaRocket /></div>
              <h4>Fast Dispatch</h4>
              <p>Quick order processing and real-time tracking.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default About
