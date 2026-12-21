import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import Login from './Pages/Login'
import Signup from './Pages/Signup'
import Orders from './Pages/Orders'
import About from './Pages/About'
import Contact from './Pages/Contact'
import Products from './Pages/Products'
import Category from './Pages/Category'
import Profile from './Pages/Profile'
import Cart from './Pages/Cart'


const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />


        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/category" element={<Category />} />
        <Route path="/product" element={<Products />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/cart" element={<Cart />} />


      </Routes>

    </Router>
  )
}

export default App
