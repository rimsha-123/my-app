import React from "react";
import Navbar from "../components/Navbar";
import perfume1 from "../assets/perfume1.jpg";
import perfume2 from "../assets/perfume2.jpg";
import perfume3 from "../assets/perfume3.jpg";
import perfume4 from "../assets/perfume4.jpg";
import perfume5 from "../assets/perfume5.jpg";
import perfume6 from "../assets/perfume6.jpg";

const products = [
  { id: 1, name: "Fresh Bloom", price: 12.99, image: perfume1 },
  { id: 2, name: "Night Elegance", price: 18.5, image: perfume2 },
  { id: 3, name: "Spring Mist", price: 10.0, image: perfume3 },
  { id: 4, name: "Royal Touch", price: 15.25, image: perfume4 },
  { id: 5, name: "Dream Vibe", price: 13.99, image: perfume5 },
  { id: 6, name: "Ocean Breeze", price: 17.0, image: perfume6 },
];

const Shop = () => {
  return (
    <>
    <Navbar />
    <div className="px-6 py-8">
      {/* Filters Text Only */}
      {/* <div className="text-xl font-bold text-black mb-4">Filters</div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 text-gray-700">
        <div>Summer</div>
        <div>Winter</div>
        <div>Autumn</div>
        <div>Spring</div>
        <div>In Stock</div>
        <div>Out of Stock</div>
      </div> */}

      {/* Title */}
      <div className="text-2xl font-semibold italic text-black mb-6">“All Shop”</div>

      {/* Product Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="border rounded-lg shadow-sm p-4 bg-white hover:shadow-lg transition"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-[180px] object-contain mb-4 bg-white p-2"
            />

            {/* Name + Price + Button */}
            <div className="flex justify-between items-center">
              <div>
                <div className="font-medium text-black">{product.name}</div>
                <div className="text-gray-700 text-sm">${product.price.toFixed(2)}</div>
              </div>
              <a href="/product">
                <button className="ml-4 bg-black text-white text-sm px-4 py-2 rounded hover:bg-gray-800">
                  Buy Now
                </button>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
    </>
  );
};

export default Shop;
