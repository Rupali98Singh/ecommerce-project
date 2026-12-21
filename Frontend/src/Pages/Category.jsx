import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { FaArrowRight, FaLayerGroup, FaSearch } from 'react-icons/fa'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import './CSS/SitePages.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const Category = () => {
  const [categories, setCategories] = useState([])
  const [products, setProducts] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catRes, prodRes] = await Promise.all([
          axios.get(`${API_URL}/api/category/get-all`),
          axios.get(`${API_URL}/api/product/get-all`)
        ])
        setCategories(catRes.data.category || [])
        setProducts(prodRes.data.products || [])
      } catch (error) {
        console.log('Category Fetch Error:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const getProductCount = (catId) => {
    return products.filter((p) => p?.productCategory?._id === catId).length
  }

  const filteredCategories = categories.filter((cat) =>
    !searchTerm.trim() ||
    cat.categoryName?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <>
      <Header />

      <section className="page-hero">
        <div className="page-hero-inner">
          <div>
            <span className="hero-badge">
              <FaLayerGroup style={{ marginRight: 6 }} /> Browse Collections
            </span>
            <h1>All Store Categories</h1>
            <p>
              Explore every category in our store and jump straight into the products
              curated for each collection.
            </p>
          </div>
          <div className="page-hero-cards">
            <div className="page-hero-card">
              <h3>{categories.length}</h3>
              <span>Active Categories</span>
            </div>
            <div className="page-hero-card">
              <h3>{products.length}+</h3>
              <span>Total Products</span>
            </div>
          </div>
        </div>
      </section>

      <section className="site-section">
        <div className="products-toolbar">
          <div>
            <h2 style={{ fontSize: 26 }}>Explore ({filteredCategories.length})</h2>
          </div>
          <div className="search-box">
            <FaSearch color="#625F52" />
            <input
              type="text"
              placeholder="Search categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <p>Loading categories...</p>
        ) : filteredCategories.length === 0 ? (
          <div className="empty-state">
            <h3>No Categories Found</h3>
            <p>Try a different search or check back later.</p>
          </div>
        ) : (
          <div className="category-grid">
            {filteredCategories.map((cat) => (
              <Link
                key={cat._id}
                to={`/product?category=${cat._id}`}
                className="category-card"
              >
                <img src={cat.image} alt={cat.categoryName} />
                <div className="category-card-body">
                  <div>
                    <h3>{cat.categoryName}</h3>
                    <p style={{ fontSize: 13, color: '#625F52', marginTop: 4 }}>
                      {getProductCount(cat._id)} Product(s)
                    </p>
                  </div>
                  <span>
                    View <FaArrowRight style={{ fontSize: 11 }} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <Footer />
    </>
  )
}

export default Category
