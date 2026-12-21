
import React, { useState } from 'react'
import {
    FaEnvelope,
    FaLock,
    FaEye,
    FaEyeSlash
} from 'react-icons/fa'

import { FcGoogle } from 'react-icons/fc'
import { Link, useNavigate } from 'react-router-dom'
import '../Pages/CSS/Login.css'
import axios from 'axios'

const Login = () => {

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    })

    const [showPassword, setShowPassword] = useState(false)
    const navigate = useNavigate()

    const api_url = import.meta.env.VITE_API_URL

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        console.log(formData)

        try {
            const res = await axios.post(`${api_url || 'http://localhost:3000'}/api/user/admin-login`, formData)
            console.log("Login Response:", res.data)
            if (res.data.token) {
                localStorage.setItem('token', res.data.token)
                navigate('/dashboard')
            }
        } catch (error) {
            console.log("Login Error:", error.response?.data || error.message)
            alert(error.response?.data?.message || "Login failed. Please check backend server and credentials.")
        }
    }
    return (
        <div className="jewel-login-page">
            <div className="jewel-login-card">
                <div className="jewel-login-right">
                    <div className="login-heading">
                        <h2>Welcome Back!</h2>
                        <p>Please login to your account</p>
                    </div>
                    <form onSubmit={handleSubmit}>
                        <div className="login-input-group">
                            <label>Email Address</label>
                            <div className="login-input">
                                <FaEnvelope />
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>
                        <div className="login-input-group">
                            <label>Password</label>
                            <div className="login-input">
                                <FaLock />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    placeholder="Enter your password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                />
                                <span
                                    className="password-eye"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                                </span>
                            </div>
                        </div>

                        <div className="login-options">
                            <label>
                                <input type="checkbox" />
                                Remember Me
                            </label>

                            <Link to="/forgot-password">
                                Forgot Password?
                            </Link>
                        </div>

                        <button type="submit" className="login-submit-btn">
                            Login Now
                        </button>

                    </form>

                    <div className="login-divider">
                        <span>OR CONTINUE WITH</span>
                    </div>

                    <button type="button" className="google-login-btn">
                        <FcGoogle /> Continue with Google
                    </button>

                    <p className="login-signup-text">
                        Don't have an account?
                        <Link to="/signup"> Create Account</Link>
                    </p>

                </div>
            </div>
        </div>
    )
}

export default Login
