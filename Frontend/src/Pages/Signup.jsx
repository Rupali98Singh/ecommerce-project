import React, { useEffect, useState } from 'react'
import {
    FaUser,
    FaEnvelope,
    FaPhone,
    FaLock,
    FaEye,
    FaEyeSlash,
    FaCalendarAlt,
    FaMapMarkerAlt
} from 'react-icons/fa'

import { FcGoogle } from "react-icons/fc"
import { Link, useNavigate } from 'react-router-dom'
import '../Pages/CSS/Signup.css'
import Footer from '../Components/Footer'
import Header from '../Components/Header'
import axios from 'axios'

const Signup = () => {

    const [showPassword, setShowPassword] = useState(false)
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        dob: '',
        address: '',
        gender: '',
    })

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target

        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value
        })
    }

    const api_url = import.meta.env.VITE_API_URL

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const res = await axios.post(`${api_url}/api/user/register`, {
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                password: formData.password,
                dob: formData.dob,
                address: formData.address,
                gender: formData.gender
            })

            if (res.data.success) {
                alert("Signup successfully")

                setFormData({
                    name: '',
                    email: '',
                    phone: '',
                    password: '',
                    dob: '',
                    address: '',
                    gender: '',
                    terms: false
                })

                navigate('/login')
            } else {
                alert(res.data.message || "Signup failed")
            }

        } catch (error) {
            console.log(error.response?.data || error.message)
            alert(error.response?.data?.message || "Something went wrong")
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

            <div className="signup-page">
                <div className="signup-container">
                    <div className="signup-right">

                        <div className="signup-heading">
                            <h2>Create Account</h2>
                            <p>Please enter your details to create an account</p>
                        </div>

                        <form onSubmit={handleSubmit}>

                            <div className="signup-input-group">
                                <label>Name</label>
                                <div className="signup-input">
                                    <FaUser />
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Enter your full name"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="signup-input-group">
                                <label>Email</label>
                                <div className="signup-input">
                                    <FaEnvelope />
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Enter your email"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="signup-input-group">
                                <label>Password</label>
                                <div className="signup-input">
                                    <FaLock />

                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="Create your password"
                                        required
                                    />

                                    <span
                                        className="signup-password-toggle"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                                    </span>
                                </div>
                            </div>

                            <div className="signup-input-group">
                                <label>Phone Number</label>
                                <div className="signup-input">
                                    <FaPhone />
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="Enter your phone number"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="signup-input-group">
                                <label>DOB</label>
                                <div className="signup-input">
                                    <FaCalendarAlt />
                                    <input
                                        type="date"
                                        name="dob"
                                        value={formData.dob}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="signup-input-group">
                                <label>Address</label>
                                <div className="signup-input">
                                    <FaMapMarkerAlt />
                                    <input
                                        type="text"
                                        name="address"
                                        value={formData.address}
                                        onChange={handleChange}
                                        placeholder="Enter your address"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="signup-input-group">
                                <label>Gender</label>
                                <div className="signup-input">
                                    <FaUser />
                                    <select
                                        name="gender"
                                        value={formData.gender}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select Gender</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="signup-submit"
                            >
                                Sign Up
                            </button>

                        </form>

                        <div className="signup-divider">
                            <span>OR</span>
                        </div>

                        <button type="button" className="signup-google">
                            <FcGoogle />
                            Continue with Google
                        </button>

                        <div className="signup-login">
                            Already have an account?
                            <Link to="/login"> Login</Link>
                        </div>

                    </div>
                </div>
            </div>

            <Footer />
        </>
    )
}

export default Signup