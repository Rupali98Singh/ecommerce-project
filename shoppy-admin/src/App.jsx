import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Dashboard from './Pages/Dashboard'
import Login from './Pages/Login'
import Users from './Pages/Users'
import Category from './Pages/Category'
import Produts from './Pages/Produts'
import Order from './Pages/Order'
import Contact from './Pages/Contact'

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/login' element={<Login />} />
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/users' element={<Users />} />
        <Route path='/category' element={<Category />} />
        <Route path='/products' element={<Produts />} />
        <Route path='/orders' element={<Order />} />
        <Route path='/contact' element={<Contact />} />
      </Routes>
    </Router>
  )
}

export default App
