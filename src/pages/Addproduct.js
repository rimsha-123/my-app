import React, { useEffect, useState } from "react";

export default function AddProduct() {
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    color: "",
    image: null,
    image_1: null,
    image_2: null,
    image_3: null,
    category_id: "",
    subcategory_id: "",
    youtube_link: "",
  });

  // Fetch seller allowed categories
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/seller-allowed-categories", {
      headers: { 
        Accept: "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`
      },
    })
      .then(res => res.json())
      .then(data => {
        const cats = data.categories || [];
        setCategories(cats);

        // Set default category & subcategories if available
        if (cats.length > 0) {
          setFormData(prev => ({ ...prev, category_id: cats[0].id }));
          setSubcategories(cats[0].subcategories || []);
        }
      })
      .catch(err => console.error("Error fetching categories:", err));
  }, []);

  // Handle text input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle category change
  const handleCategoryChange = (e) => {
    const catId = e.target.value;
    setFormData({ ...formData, category_id: catId, subcategory_id: '' });

    const selectedCat = categories.find(cat => cat.id == catId);
    setSubcategories(selectedCat?.subcategories || []);
  };

  // Handle file input changes
  const handleFileChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.files[0] });
  };

  // Submit product
  const handleSubmit = (e) => {
    e.preventDefault();

    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      if (formData[key] !== null) {
        data.append(key, formData[key]);
      }
    });

    fetch("http://127.0.0.1:8000/api/products/storesimple", {
      method: "POST",
      body: data,
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        alert("Product added successfully!");
        console.log(data);

        // Reset form
        setFormData({
          name: "",
          description: "",
          price: "",
          stock: "",
          color: "",
          image: null,
          image_1: null,
          image_2: null,
          image_3: null,
          category_id: "",
          subcategory_id: "",
          youtube_link: "",
        });
        setSubcategories([]);
      })
      .catch((err) => console.error("Error adding product:", err));
  };

  return (
    <div className="max-w-lg mx-auto mt-10 p-6 bg-white shadow-lg rounded-xl">
      <h2 className="text-2xl font-bold mb-6 text-center">Add Product</h2>
      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          name="name"
          placeholder="Product Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 rounded-lg px-4 py-2"
        />

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg px-4 py-2 h-24"
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 rounded-lg px-4 py-2"
        />

        <input
          type="number"
          name="stock"
          placeholder="Stock"
          value={formData.stock}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 rounded-lg px-4 py-2"
        />

        <input
          name="color"
          placeholder="Color"
          value={formData.color}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg px-4 py-2"
        />

        {/* Image Uploads */}
        <input type="file" name="image" onChange={handleFileChange} className="w-full" />
        <input type="file" name="image_1" onChange={handleFileChange} className="w-full" />
        <input type="file" name="image_2" onChange={handleFileChange} className="w-full" />
        <input type="file" name="image_3" onChange={handleFileChange} className="w-full" />

        {/* Category Select */}
        <select
          name="category_id"
          value={formData.category_id}
          onChange={handleCategoryChange}
          required
          className="w-full border border-gray-300 rounded-lg px-4 py-2"
        >
          <option value="">Select Category</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>

        {/* Subcategory Select */}
        <select
          name="subcategory_id"
          value={formData.subcategory_id}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 rounded-lg px-4 py-2"
        >
          <option value="">Select Subcategory</option>
          {subcategories.map((sub) => (
            <option key={sub.id} value={sub.id}>{sub.name}</option>
          ))}
        </select>

        <input
          name="youtube_link"
          placeholder="YouTube Link"
          value={formData.youtube_link}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg px-4 py-2"
        />

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-lg font-semibold hover:bg-blue-600"
        >
          Add Product
        </button>
      </form>
    </div>
  );
}
