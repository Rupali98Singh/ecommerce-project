import React, { useEffect, useState } from 'react'
import { FaEnvelope, FaLock, FaEye, FaEyeSlash, } from 'react-icons/fa'
import { FcGoogle } from "react-icons/fc"

import { Link, useNavigate } from 'react-router-dom'
import '../Pages/CSS/Login.css'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import axios from 'axios'

const Login = () => {

    const [showPassword, setShowPassword] = useState(false)
     const navigate = useNavigate()
    

    const [loginData, setLoginData] = useState({
        email: '',
        password: ''
    })

    const handleChange = (e) => {
        const { name, value } = e.target

        setLoginData({
            ...loginData,
            [name]: value
        })
    }

    const api_url = import.meta.env.VITE_API_URL

    const handleLogin = async (e) => {
        e.preventDefault()
        try {
            const res = await axios.post(`${api_url}/api/user/login`,loginData)
            sessionStorage.setItem('token',res.data.token)
            console.log(res);
            
            alert("Login successfully")
            navigate('/')

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Invalid email or password")
        }

    }
      useEffect(() => {
          if (sessionStorage.getItem('token')) {
              navigate('/profile')
          }
      }, [navigate])



    return (
        <>
            <Header />

            <div className="login-page">
                <div className="login-container">
                    <div className="login-right">

                        <div className="login-heading">
                            <h2>Login Account</h2>
                            <p>Please enter your details to login</p>
                        </div>

                        <form onSubmit={handleLogin}>

                            <div className="login-input-group">
                                <label>Email</label>
                                <div className="login-input">
                                    <FaEnvelope />
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Enter your email"
                                        value={loginData.email}
                                        onChange={handleChange}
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
                                        value={loginData.password}
                                        onChange={handleChange}
                                    />
                                    <span
                                        className="password-toggle"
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

                            <button type="submit" className="login-submit" >
                                Login
                            </button>

                        </form>

                        <div className="login-divider">
                            <span>OR</span>
                        </div>

                        <button type="button" className="google-login">
                            <FcGoogle />
                            Continue with Google
                        </button>

                        <div className="login-register">
                            Don't have an account?
                            <Link to="/signup"> Sign Up</Link>
                        </div>

                    </div>
                </div>
            </div>

            <Footer />
        </>
    )
}

export default Login
