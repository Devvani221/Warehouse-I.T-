import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import Product from './components/Product'
import Categories from './components/Categories'
import Order from './components/Order'
import Supplier from './components/Supplier'
import Profile from './components/Profile'
import Logout from './components/Logout'
import Login from './components/Login'
import Register from './components/Register'

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="flex w-full">
        <div className="w-[15%]">
          <Sidebar />
        </div>
        <div className="w-[85%] p-5">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/product" element={<Product />} />
            <Route path="/Categories" element={<Categories />} />
            <Route path="/order" element={<Order />} />
            <Route path="/Supplier" element={<Supplier />} />
            <Route path="/Profile" element={<Profile />} />
            <Route path="/logout" element={<Logout />} />
            <Route path="/Signup" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;
