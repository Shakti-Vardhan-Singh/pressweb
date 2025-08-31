import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import Front from './components/Front';
// import Homepage from './components/Homepage';
import Footer from './components/Footer';
import Products from './components/Products';
import Features from './components/Features'
import Marketplace from './components/Marketplace'
import Company from './components/Company'
import Login from './components/Login'





function App() {
  return (
    <Router>
    <div>
      
      <Header/>
      <Routes>
      <Route path="/" element={<Front />} />
      {/* <Route path="/" element={<Homepage />} /> */}
      <Route path="/products" element={<Products />} />
      <Route path="/features" element={<Features />} />
      <Route path="/marketplace" element={<Marketplace />} />
      <Route path="/company" element={<Company />} />
      <Route path="/login" element={<Login />} />
      </Routes>
      <Footer/>
    </div>
    </Router>
  );
}

export default App;