import React, { useEffect } from 'react'
import {
    FaHome,
    FaUser,
    FaShoppingBag,
    FaThLarge,
    FaBoxOpen,
    FaEnvelope,
    FaSignOutAlt
} from 'react-icons/fa'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import '../Components/CSS/DashboardLayout.css'
import axios from 'axios'

const DashboardLayout = ({ children }) => {
    const navigate = useNavigate()
    const location = useLocation()

    useEffect(() => {
        const token = localStorage.getItem('token')
        if (!token) {
            navigate('/login')
        }
    }, [navigate])

    const handleLogout = async () => {
        const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'
        try {
            await axios.get(`${apiUrl}/api/user/logout`, {
                headers: {
                    'Authorization': localStorage.getItem('token')
                }
            })
        } catch (error) {
            console.log('Logout error:', error.response?.data || error.message)
        } finally {
            localStorage.removeItem('token')
            navigate('/')
        }
    }

    const navItems = [
        { path: '/dashboard', label: 'Home', icon: <FaHome /> },
        { path: '/users', label: 'Users', icon: <FaUser /> },
        { path: '/category', label: 'Category', icon: <FaThLarge /> },
        { path: '/products', label: 'Products', icon: <FaBoxOpen /> },
        { path: '/orders', label: 'Orders', icon: <FaShoppingBag /> },
        { path: '/contact', label: 'Msgs', icon: <FaEnvelope /> }
    ]

    return (
        <div className="phone-viewport">
            <div className="phone-shell">
                {/* Phone Top Notch / Status Strip */}
                <div className="phone-status-bar">
                    <span>Shoppy Admin</span>
                    <span className="phone-notch" />
                    <span>App</span>
                </div>

                {/* Sticky Top App Header */}
                <header className="phone-app-header">
                    <div>
                        <h2>Admin Panel</h2>
                        <p>Manage store on the go</p>
                    </div>
                    <button
                        type="button"
                        className="phone-logout-btn"
                        onClick={handleLogout}
                        title="Logout"
                    >
                        <FaSignOutAlt /> Logout
                    </button>
                </header>

                {/* Scrollable App Content */}
                <main className="phone-app-content">
                    {children}
                </main>

                {/* Fixed Bottom App Navigation Bar */}
                <nav className="phone-bottom-nav" aria-label="Admin Navigation">
                    {navItems.map((item) => {
                        const isActive = location.pathname === item.path
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`phone-nav-item ${isActive ? 'active' : ''}`}
                            >
                                <span className="phone-nav-icon">{item.icon}</span>
                                <span className="phone-nav-label">{item.label}</span>
                            </Link>
                        )
                    })}
                </nav>
            </div>
        </div>
    )
}

export default DashboardLayout
