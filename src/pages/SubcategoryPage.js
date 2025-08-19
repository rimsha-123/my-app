// SubcategoryPage.js
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const SubcategoryPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const category = location.state?.category;

  const handleSubcategoryClick = (sub) => {
    navigate("/products", {
      state: {
        subcategory: {
          id: sub.id,
          name: sub.name,
          image: sub.image, // 🖼️ Pass image too
        },
      },
    });
  };
  

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">{category.name}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {category.subcategories.map((sub) => (
          <div
            key={sub.id}
            onClick={() => handleSubcategoryClick(sub)}
            className="bg-white shadow-md rounded-lg p-4 cursor-pointer hover:bg-gray-100 transition"
          >
            <h3 className="text-lg font-semibold text-black">{sub.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SubcategoryPage;
