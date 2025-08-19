import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-black shadow-md sticky top-0  z-10">
    <ul className="flex flex-wrap justify-center gap-8 py-5 text-white font-medium">
      <li><Link to="/shop" className="hover:text-gray-300 transition">All Shop</Link></li>
      <li><Link to="/niche" className="hover:text-gray-300 transition">Niche</Link></li>
      <li><Link to="/brands" className="hover:text-gray-300 transition">Brands</Link></li>
      <li><Link to="/sale" className="hover:text-gray-300 transition">Sale</Link></li>
      <li><Link to="/Men" className="hover:text-gray-300 transition">Men</Link></li>
      <li><Link to="/Women" className="hover:text-gray-300 transition">Women</Link></li>
    </ul>
  </nav>
  
    
  );
};

export default Navbar;
