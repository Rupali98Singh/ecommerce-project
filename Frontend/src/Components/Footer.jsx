
import React from 'react'
import { Link } from 'react-router-dom'
import {
    FaFacebookF,
    FaInstagram,
    FaTwitter,
    FaLinkedinIn,
    FaEnvelope,
    FaPhone,
    FaMapMarkerAlt
} from 'react-icons/fa'

import '../Components/CSS/Footer.css'

const Footer = () => {
    return (
        <footer className="footer">

            <div className="footer-container">

                <div className="footer-box">
                    <h2 className="footer-logo">MyWebsite</h2>
                    <p>
                        Welcome to MyWebsite. We provide the best
                        services and solutions to help you grow
                        your business and achieve your goals.
                    </p>

                    <div className="social-links">
                        <a href="https://facebook.com"><FaFacebookF /></a>
                        <a href="https://instagram.com"><FaInstagram /></a>
                        <a href="https://twitter.com"><FaTwitter /></a>
                        <a href="https://linkedin.com"><FaLinkedinIn /></a>
                    </div>
                </div>

                <div className="footer-box">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/category">Categories</Link></li>
                        <li><Link to="/product">Products</Link></li>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/contact">Contact Us</Link></li>
                    </ul>
                </div>

                <div className="footer-box">
                    <h3>Our Services</h3>
                    <ul>
                        <li><a href="#web">Web Development</a></li>
                        <li><a href="#design">Web Design</a></li>
                        <li><a href="#app">App Development</a></li>
                        <li><a href="#marketing">Digital Marketing</a></li>
                        <li><a href="#support">Customer Support</a></li>
                    </ul>
                </div>

                <div className="footer-box">
                    <h3>Contact Us</h3>

                    <div className="contact-item">
                        <FaMapMarkerAlt />
                        <span>Lucknow, Uttar Pradesh, India</span>
                    </div>

                    <div className="contact-item">
                        <FaPhone />
                        <span>+91 9876543210</span>
                    </div>

                    <div className="contact-item">
                        <FaEnvelope />
                        <span>info@mywebsite.com</span>
                    </div>
                </div>

            </div>

            <div className="footer-bottom">
                <p>
                    Copyright © 2026 MyWebsite. All Rights Reserved.
                </p>
            </div>

        </footer>
    )
}

export default Footer
