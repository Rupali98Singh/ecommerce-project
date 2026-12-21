import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import {
  FaShippingFast,
  FaShieldAlt,
  FaHeadset,
  FaUndo,
  FaArrowRight,
  FaShoppingCart,
  FaStar,
  FaLeaf,
  FaChevronLeft,
  FaChevronRight
} from 'react-icons/fa'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { addToCart } from '../utils/cart'
import './CSS/Product.css'
import './CSS/SitePages.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const Home = () => {
  const [sliders, setSliders] = useState([])
  const [currentSlide, setCurrentSlide] = useState(0)
  const [categories, setCategories] = useState([])
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [sliderRes, catRes, prodRes] = await Promise.all([
          axios.get(`${API_URL}/api/slider/get-all`),
          axios.get(`${API_URL}/api/category/get-all`),
          axios.get(`${API_URL}/api/product/get-all`)
        ])
        setSliders(sliderRes.data.sliders || [])
        setCategories(catRes.data.category || [])
        setProducts(prodRes.data.products || [])
      } catch (error) {
        console.log('Home Fetch Error:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  useEffect(() => {
    if (sliders.length <= 1) return
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliders.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [sliders])

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + sliders.length) % sliders.length)
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % sliders.length)
  }

  const handleAddToCart = (item) => {
    addToCart(item, 1)
    alert(`${item.productName} added to cart!`)
  }

  return (
    <>
      <Header />

      {/* Dynamic Backend Slider */}
      {sliders.length > 0 && (
        <section className="home-slider">
          <div className="slider-slide">
            <img
              src={sliders[currentSlide]?.image}
              alt={sliders[currentSlide]?.title}
              className="slider-bg-img"
            />
            <div className="slider-overlay">
              <div className="slider-content">
                {sliders[currentSlide]?.badge && (
                  <span className="hero-badge">{sliders[currentSlide].badge}</span>
                )}
                <h1>{sliders[currentSlide]?.title}</h1>
                <p>{sliders[currentSlide]?.subtitle}</p>
                <Link
                  to={sliders[currentSlide]?.buttonLink || '/product'}
                  className="btn-primary"
                >
                  {sliders[currentSlide]?.buttonText || 'Shop Now'} <FaArrowRight />
                </Link>
              </div>
            </div>
          </div>

          {sliders.length > 1 && (
            <>
              <button
                type="button"
                className="slider-arrow prev"
                onClick={prevSlide}
                aria-label="Previous slide"
              >
                <FaChevronLeft />
              </button>
              <button
                type="button"
                className="slider-arrow next"
                onClick={nextSlide}
                aria-label="Next slide"
              >
                <FaChevronRight />
              </button>
              <div className="slider-dots">
                {sliders.map((s, idx) => (
                  <button
                    key={s._id || idx}
                    type="button"
                    className={`slider-dot ${idx === currentSlide ? 'active' : ''}`}
                    onClick={() => setCurrentSlide(idx)}
                    aria-label={`Slide ${idx + 1}`}
                  />
                ))}
              </div>
            </>
          )}
        </section>
      )}

      {/* Hero Section */}
      <section className="hero-banner">
        <div className="hero-inner">
          <div>
            <span className="hero-badge">
              <FaLeaf style={{ marginRight: 6 }} /> New Season Collection 2026
            </span>
            <h1>Thoughtfully Curated Essentials for Everyday Living</h1>
            <p>
              Explore electronics, fashion, home decor, and lifestyle accessories
              sourced from our live catalog with fast delivery and secure checkout.
            </p>
            <div className="hero-actions">
              <Link to="/product" className="btn-primary">
                Shop Collection <FaArrowRight />
              </Link>
              <Link to="/about" className="btn-outline">
                Our Story
              </Link>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-stat-card">
              <h3>{products.length || '8'}+</h3>
              <p>Curated Products</p>
            </div>
            <div className="hero-stat-card">
              <h3>{categories.length || '4'}+</h3>
              <p>Top Categories</p>
            </div>
            <div className="hero-stat-card">
              <h3>24/7</h3>
              <p>Customer Support</p>
            </div>
            <div className="hero-stat-card">
              <h3>100%</h3>
              <p>Secure Payments</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="site-section">
        <div className="section-header">
          <div>
            <h2>Shop by Category</h2>
            <p>Browse our popular collections directly from the backend store</p>
          </div>
          <Link to="/product" className="view-all-link">
            View All Products <FaArrowRight />
          </Link>
        </div>

        {loading ? (
          <p>Loading categories...</p>
        ) : categories.length === 0 ? (
          <div className="empty-state">
            <h3>No Categories Found</h3>
            <p>Categories added in the Admin Panel will appear here automatically.</p>
          </div>
        ) : (
          <div className="category-grid">
            {categories.map((cat) => (
              <Link
                key={cat._id}
                to={`/product?category=${cat._id}`}
                className="category-card"
              >
                <img src={cat.image} alt={cat.categoryName} />
                <div className="category-card-body">
                  <h3>{cat.categoryName}</h3>
                  <span>Explore &rarr;</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Featured Products Section */}
      <section className="site-section">
        <div className="section-header">
          <div>
            <h2>Featured Products</h2>
            <p>Handpicked items freshly loaded from our backend catalog</p>
          </div>
          <Link to="/product" className="view-all-link">
            See Full Catalog <FaArrowRight />
          </Link>
        </div>

        {loading ? (
          <p>Loading products...</p>
        ) : products.length === 0 ? (
          <div className="empty-state">
            <h3>No Products Available Yet</h3>
            <p>Check back soon or add products from the Admin Panel.</p>
          </div>
        ) : (
          <div className="product-list">
            {products.slice(0, 8).map((item) => (
              <div className="product-card" key={item._id}>
                <div>
                  <img
                    src={item.productImage?.[0]?.image}
                    alt={item.productName}
                  />
                  <h3>{item.productName}</h3>
                  <p><strong>₹{item.productPrice}</strong></p>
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
                    onClick={() => navigate(`/product?buy=${item._id}`)}
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Promo Banner */}
      <section className="site-section">
        <div className="promo-banner">
          <div>
            <span className="sale-tag">Special Offer</span>
            <h2>Free Shipping on Orders Above ₹999</h2>
            <p>
              Enjoy complimentary express shipping across India, easy 7-day returns,
              and flexible Cash on Delivery or Razorpay online payments.
            </p>
          </div>
          <Link to="/product" className="btn-primary">
            Explore Deals <FaArrowRight />
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="site-section">
        <div className="section-header">
          <div>
            <h2>Why Shop With Us</h2>
            <p>Built around quality, transparency, and customer trust</p>
          </div>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon"><FaShippingFast /></div>
            <h4>Fast Delivery</h4>
            <p>Quick and reliable doorstep delivery across India.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><FaShieldAlt /></div>
            <h4>Secure Checkout</h4>
            <p>Pay safely with Razorpay or choose Cash on Delivery.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><FaUndo /></div>
            <h4>Easy Returns</h4>
            <p>Hassle-free 7-day return & replacement policy.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><FaHeadset /></div>
            <h4>24/7 Support</h4>
            <p>Dedicated support team ready to assist you anytime.</p>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="site-section">
        <div className="section-header">
          <div>
            <h2>What Our Customers Say</h2>
            <p>Real feedback from shoppers across India</p>
          </div>
        </div>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="testimonial-stars">
              <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStar />
            </div>
            <p>
              "Super clean shopping experience and fast delivery. The wireless headphones
              arrived in great packaging and sound amazing."
            </p>
            <h4>Aarav Sharma — Lucknow</h4>
          </div>
          <div className="testimonial-card">
            <div className="testimonial-stars">
              <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStar />
            </div>
            <p>
              "Love the Cash on Delivery option and instant order tracking. Very easy to
              use on both phone and laptop."
            </p>
            <h4>Priya Verma — Delhi</h4>
          </div>
          <div className="testimonial-card">
            <div className="testimonial-stars">
              <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStar />
            </div>
            <p>
              "Great product quality at reasonable prices. Customer support responded
              within minutes when I had a question."
            </p>
            <h4>Rohan Mehta — Pune</h4>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default Home
