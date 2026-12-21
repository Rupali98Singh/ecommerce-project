import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaBars, FaTimes, FaShoppingCart } from 'react-icons/fa'
import { getCartCount } from '../utils/cart'
import '../Components/CSS/Header.css'

const Header = () => {
    const [token, setToken] = useState(null)
    const [menuOpen, setMenuOpen] = useState(false)
    const [cartCount, setCartCount] = useState(0)
    const navigate = useNavigate()

    useEffect(() => {
        setToken(sessionStorage.getItem('token'))
        setCartCount(getCartCount())

        const updateCart = () => setCartCount(getCartCount())
        window.addEventListener('cartUpdated', updateCart)
        return () => window.removeEventListener('cartUpdated', updateCart)
    }, [])

    const handleLogout = () => {
        sessionStorage.removeItem('token')
        setToken(null)
        setMenuOpen(false)
        navigate('/login')
    }

    return (
        <header className="header">
            <div className="header-container">

                <Link to="/" className="logo">
                    MyWebsite
                </Link>

                <div className={`nav-menu ${menuOpen ? 'active' : ''}`}>
                    <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
                    <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
                    <Link to="/category" onClick={() => setMenuOpen(false)}>Categories</Link>
                    <Link to="/product" onClick={() => setMenuOpen(false)}>Products</Link>
                    <Link to="/orders" onClick={() => setMenuOpen(false)}>Orders</Link>
                    <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
                    <Link to="/cart" className="header-cart-link" onClick={() => setMenuOpen(false)}>
                        <FaShoppingCart /> Cart
                        {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                    </Link>
                    {token && <Link to="/profile" onClick={() => setMenuOpen(false)}>Profile</Link>}

                    <div className="mobile-buttons">
                        {token ? (
                            <button type="button" className="login-btn" onClick={handleLogout}>Logout</button>
                        ) : (
                            <>
                                <Link to="/login" className="login-btn" onClick={() => setMenuOpen(false)}>Login</Link>
                                <Link to="/signup" className="signup-btn" onClick={() => setMenuOpen(false)}>Sign Up</Link>
                            </>
                        )}
                    </div>
                </div>

                <div className="header-buttons">
                    {token ? (
                        <>
                            <Link to='/profile' className='profile-btn' aria-label='User Profile'>
                                Profile
                            </Link>
                            <button
                                type="button"
                                onClick={handleLogout}
                                className="signup-btn"
                                style={{ cursor: 'pointer' }}
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="login-btn">Login</Link>
                            <Link to="/signup" className="signup-btn">Sign Up</Link>
                        </>
                    )}
                </div>

                <button
                    className="menu-icon"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? <FaTimes /> : <FaBars />}
                </button>

            </div>
        </header>
    )
}

export default Header
