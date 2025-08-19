import React from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from './components/Footer';
import Signup from './components/Signup';

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Shop from './pages/Shop';
import Niche from './pages/Niche';
import Brands from './pages/Brands';
import Sale from './pages/Sale';
import Men from './pages/Men';
import Women from './pages/Women';
import ProductDetails from './pages/ProductDetails';
import Contact from './pages/Contact';
import About from './pages/About';
import Myprofile from './pages/Myprofile';
import SubcategoryPage from "./pages/SubcategoryPage";
import Cart from './pages/Cart';
import ProductsPage from './pages/ProductsPage';
import Allproducts from './pages/Allproducts';
import Addproduct from './pages/Addproduct';
import Order from './pages/Order';
import Myproducts from './pages/Myproducts';
import Orderspage from './pages/Orderspage';

function App() {
  return (
    <Router>
      <Header />

      <Routes>
      <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/shop" element={<Shop />} /> 
        <Route path="/Niche" element={<Niche />} /> 
        <Route path="/Brands" element={<Brands />} /> 
        <Route path="/Sale" element={<Sale />} /> 
        <Route path="/Men" element={<Men />} /> 
        <Route path="/Women" element={<Women />} /> 
        <Route path="/product-details" element={<ProductDetails />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/myprofile" element={<Myprofile />} />
        <Route path="/subcategory-page" element={<SubcategoryPage />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/Allproducts" element={<Allproducts/>} />
        <Route path="/Addproduct" element={<Addproduct/>} />
        <Route path="/order" element={<Order/>} />
        <Route path="/myproducts" element={<Myproducts />} />
        <Route path="/orders" element={<Orderspage />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;



