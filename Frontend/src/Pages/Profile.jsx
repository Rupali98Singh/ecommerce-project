
import React, { useEffect, useState } from 'react'
import {
    FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt,
    FaCalendarAlt, FaEdit, FaShieldAlt, FaCamera,
    FaArrowLeft
} from 'react-icons/fa'

import { Link, useNavigate } from 'react-router-dom'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import '../Pages/CSS/Profile.css'
import axios from 'axios'

const Profile = () => {

    const [user, setUser] = useState({})
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        dob: '',
        gender: ''
    })

    const [isEdit, setIsEdit] = useState(false)

    const navigate = useNavigate()

    const api_url = import.meta.env.VITE_API_URL
    const token = sessionStorage.getItem('token')

    const fetchUser = async () => {
        try {
            const res = await axios.get(`${api_url}/api/user/get-single`, {
                headers: {
                    Authorization: token
                }
            })

            const userData = res.data.data

            setUser(userData)
            setFormData({
                name: userData.name || '',
                email: userData.email || '',
                phone: userData.phone || '',
                address: userData.address || '',
                dob: userData.dob ? userData.dob.split('T')[0] : '',
                gender: userData.gender || ''
            })

            console.log("User Data:", userData)

        } catch (error) {
            console.log("Profile Error:", error.response?.data || error.message)
        }
    }

    const handleChange = (e) => {
        const { name, value } = e.target

        setFormData({
            ...formData,
            [name]: value
        })
    }

    const updateUser = async (e) => {
        e.preventDefault()

        try {
            const res = await axios.put(
                `${api_url}/api/user/update`,
                formData,
                {
                    headers: {
                        Authorization: token
                    }
                }
            )

            console.log("Update Response:", res.data)

            setIsEdit(false)
            fetchUser()

        } catch (error) {
            console.log("Update Error:", error.response?.data || error.message)
        }
    }

    useEffect(() => {
        if (!token) {
            navigate('/login')
        } else {
            fetchUser()
        }
    }, [])

    return (
        <>
            <Header />

            <div className="profile-page">

                <div className="profile-top">
                    <div>
                        <h2>My Profile</h2>
                        <p>Manage your personal information and account</p>
                    </div>

                    <Link to="/" className="profile-back">
                        <FaArrowLeft /> Back Home
                    </Link>
                </div>

                <div className="profile-layout">

                    <div className="profile-sidebar">

                        <div className="profile-avatar">
                            <FaUser />
                            <span className="camera-icon">
                                <FaCamera />
                            </span>
                        </div>

                        <h2>{user?.name || 'User'}</h2>

                        <p className="profile-role">Premium Member</p>

                        <div className="profile-status">
                            <span></span> Active Account
                        </div>

                        <div className="profile-sidebar-line"></div>

                        <div className="profile-menu">
                            <div className="active">
                                <FaUser /> My Profile
                            </div>

                            <div>
                                <FaShieldAlt /> Account Security
                            </div>

                            <div>
                                <FaCalendarAlt /> Member Since
                            </div>
                        </div>

                        <button
                            className="profile-edit-btn"
                            onClick={() => setIsEdit(!isEdit)}
                        >
                            <FaEdit /> {isEdit ? 'Cancel Edit' : 'Edit Profile'}
                        </button>

                    </div>

                    <div className="profile-content">

                        <div className="profile-welcome">
                            <div>
                                <span>WELCOME BACK!</span>
                                <h2>Hello, {user?.name || 'User'} 👋</h2>
                                <p>
                                    Here you can view and manage your account details.
                                </p>
                            </div>

                            <div className="welcome-icon">
                                <FaUser />
                            </div>
                        </div>

                        <div className="profile-section">

                            <div className="section-heading">
                                <div>
                                    <h3>Personal Information</h3>
                                    <p>Your personal details are listed below.</p>
                                </div>

                                <FaEdit className="section-edit" />
                            </div>

                            {isEdit ? (

                                <form onSubmit={updateUser}>

                                    <div className="profile-details">

                                        <div className="detail-card">
                                            <FaUser />
                                            <div>
                                                <span>Name</span>
                                                <input
                                                    type="text"
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                />
                                            </div>
                                        </div>

                                        <div className="detail-card">
                                            <FaEnvelope />
                                            <div>
                                                <span>Email</span>
                                                <input
                                                    type="email"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                />
                                            </div>
                                        </div>

                                        <div className="detail-card">
                                            <FaPhone />
                                            <div>
                                                <span>Phone Number</span>
                                                <input
                                                    type="text"
                                                    name="phone"
                                                    value={formData.phone}
                                                    onChange={handleChange}
                                                />
                                            </div>
                                        </div>

                                        <div className="detail-card">
                                            <FaMapMarkerAlt />
                                            <div>
                                                <span>Address</span>
                                                <input
                                                    type="text"
                                                    name="address"
                                                    value={formData.address}
                                                    onChange={handleChange}
                                                />
                                            </div>
                                        </div>

                                        <div className="detail-card">
                                            <FaCalendarAlt />
                                            <div>
                                                <span>Date of Birth</span>
                                                <input
                                                    type="date"
                                                    name="dob"
                                                    value={formData.dob}
                                                    onChange={handleChange}
                                                />
                                            </div>
                                        </div>

                                        <div className="detail-card">
                                            <FaUser />
                                            <div>
                                                <span>Gender</span>
                                                <select
                                                    name="gender"
                                                    value={formData.gender}
                                                    onChange={handleChange}
                                                >
                                                    <option value="">Select Gender</option>
                                                    <option value="Male">Male</option>
                                                    <option value="Female">Female</option>
                                                    <option value="Other">Other</option>
                                                </select>
                                            </div>
                                        </div>

                                    </div>

                                    <button type="submit" className="profile-edit-btn">
                                        Save Changes
                                    </button>

                                </form>

                            ) : (

                                <div className="profile-details">

                                    <div className="detail-card">
                                        <div className="detail-icon purple">
                                            <FaUser />
                                        </div>
                                        <div>
                                            <span>Name</span>
                                            <h4>{user?.name || 'Not Available'}</h4>
                                        </div>
                                    </div>

                                    <div className="detail-card">
                                        <div className="detail-icon pink">
                                            <FaEnvelope />
                                        </div>
                                        <div>
                                            <span>Email</span>
                                            <h4>{user?.email || 'Not Available'}</h4>
                                        </div>
                                    </div>

                                    <div className="detail-card">
                                        <div className="detail-icon blue">
                                            <FaPhone />
                                        </div>
                                        <div>
                                            <span>Phone Number</span>
                                            <h4>{user?.phone || 'Not Available'}</h4>
                                        </div>
                                    </div>

                                    <div className="detail-card">
                                        <div className="detail-icon orange">
                                            <FaMapMarkerAlt />
                                        </div>
                                        <div>
                                            <span>Address</span>
                                            <h4>{user?.address || 'Not Available'}</h4>
                                        </div>
                                    </div>

                                    <div className="detail-card">
                                        <div className="detail-icon green">
                                            <FaCalendarAlt />
                                        </div>
                                        <div>
                                            <span>Date of Birth</span>
                                            <h4>{user?.dob ? user.dob.split('T')[0] : 'Not Available'}</h4>
                                        </div>
                                    </div>

                                    <div className="detail-card">
                                        <div className="detail-icon purple">
                                            <FaUser />
                                        </div>
                                        <div>
                                            <span>Gender</span>
                                            <h4>{user?.gender || 'Not Available'}</h4>
                                        </div>
                                    </div>

                                </div>
                            )}

                        </div>

                        <div className="profile-footer-card">
                            <div className="security-icon">
                                <FaShieldAlt />
                            </div>

                            <div>
                                <h3>Account Security</h3>
                                <p>Your account information is safe and secure.</p>
                            </div>

                            <span className="verified">Verified</span>
                        </div>

                    </div>
                </div>

            </div>

            <Footer />
        </>
    )
}

export default Profile
