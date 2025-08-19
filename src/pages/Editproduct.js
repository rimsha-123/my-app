import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const Editproduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    color: "",
    category_id: "",
    subcategory_id: "",
    youtube_link: "",
  });

  const [images, setImages] = useState({
    image: null,
    image_1: null,
    image_2: null,
    image_3: null,
  });

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`http://127.0.0.1:8000/api/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setForm(res.data);
    } catch (err) {
      console.error("Error fetching product", err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setImages({ ...images, [e.target.name]: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const formData = new FormData();
      Object.keys(form).forEach((key) => formData.append(key, form[key]));
      Object.keys(images).forEach((key) => {
        if (images[key]) formData.append(key, images[key]);
      });

      await axios.post(
        `http://127.0.0.1:8000/api/products/${id}?_method=PUT`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Product updated successfully!");
      navigate("/myproducts");
    } catch (err) {
      console.error("Error updating product", err);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow rounded">
      <h1 className="text-2xl font-bold mb-4">Edit Product</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Product Name"
          className="w-full border p-2 rounded"
        />
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Description"
          className="w-full border p-2 rounded"
        />
        <input
          type="number"
          name="price"
          value={form.price}
          onChange={handleChange}
          placeholder="Price"
          className="w-full border p-2 rounded"
        />
        <input
          type="number"
          name="stock"
          value={form.stock}
          onChange={handleChange}
          placeholder="Stock"
          className="w-full border p-2 rounded"
        />
        <input
          type="text"
          name="color"
          value={form.color}
          onChange={handleChange}
          placeholder="Color"
          className="w-full border p-2 rounded"
        />
        <input
          type="text"
          name="youtube_link"
          value={form.youtube_link}
          onChange={handleChange}
          placeholder="YouTube Link"
          className="w-full border p-2 rounded"
        />

        {/* Image Uploads */}
        {["image", "image_1", "image_2", "image_3"].map((field) => (
          <input
            key={field}
            type="file"
            name={field}
            onChange={handleFileChange}
            className="w-full border p-2 rounded"
          />
        ))}

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded"
        >
          Update Product
        </button>
      </form>
    </div>
  );
};

export default Editproduct;
