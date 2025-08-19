import React, { useEffect, useState } from "react";
import axios from "axios";

const Allproducts = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8000/api/productswithratings").then((res) => {
      setProducts(res.data);
    });
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">All Products with Ratings</h2>

      {products.map((product) => (
        <div
          key={product.id}
          className="border p-4 rounded mb-4 shadow bg-white"
        >
          <h3 className="text-xl font-semibold">{product.name}</h3>
          <p>{product.description}</p>
          <p>
            <strong>Price:</strong> ${product.price}
          </p>
          <p>
            <strong>Average Rating:</strong>{" "}
            {product.average_rating ? `${product.average_rating} / 5` : "No ratings yet"}
          </p>
        </div>
      ))}
    </div>
  );
};

export default Allproducts;
