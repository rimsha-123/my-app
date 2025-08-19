import React, { useEffect, useState } from "react";
import axios from "axios";

const Myproducts = () => {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    color: "",
    youtube_link: "",
    image: null,
    image_1: null,
    image_2: null,
    image_3: null,
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://127.0.0.1:8000/api/my-products", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts(res.data);
    } catch (error) {
      console.error("Error fetching products", error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://127.0.0.1:8000/api/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts(products.filter((p) => p.id !== id));
    } catch (error) {
      console.error("Error deleting product", error);
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({ ...product });
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const formDataToSend = new FormData();
      Object.keys(formData).forEach((key) => {
        if (formData[key] !== null) formDataToSend.append(key, formData[key]);
      });

      await axios.post(
        `http://127.0.0.1:8000/api/products/${editingProduct.id}?_method=PUT`,
        formDataToSend,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Product updated successfully");
      setEditingProduct(null);
      fetchProducts();
    } catch (error) {
      console.error("Error updating product", error);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">My Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="border p-4 rounded shadow bg-white">
            {product.image && (
              <img
                src={`http://127.0.0.1:8000/${product.image}`}
                alt={product.name}
                className="w-full h-48 object-contain mb-2 rounded"
              />
            )}
            <div className="flex space-x-2 mb-3">
              {["image_1", "image_2", "image_3"].map(
                (imgKey) =>
                  product[imgKey] && (
                    <img
                      key={imgKey}
                      src={`http://127.0.0.1:8000/${product[imgKey]}`}
                      alt={`${product.name} ${imgKey}`}
                      className="w-16 h-16 object-cover rounded border"
                    />
                  )
              )}
            </div>

            <h2 className="font-semibold text-lg">{product.name}</h2>
            <p className="text-gray-600">{product.description}</p>
            <p className="font-bold mt-2">Price: ${product.price}</p>
            <p className="text-sm text-gray-500">Stock: {product.stock}</p>
            {product.youtube_link && (
              <a
                href={product.youtube_link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 underline text-sm"
              >
                Watch on YouTube
              </a>
            )}

            <div className="mt-3 flex justify-between">
              <button
                onClick={() => handleEdit(product)}
                className="px-3 py-1 bg-blue-500 text-white rounded"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(product.id)}
                className="px-3 py-1 bg-red-500 text-white rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {editingProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96 relative max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">Edit Product</h2>
            <form onSubmit={handleUpdate} className="space-y-3">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Name"
                className="w-full border p-2 rounded"
              />
              <textarea
                name="description"
                value={formData.description || ""}
                onChange={handleChange}
                placeholder="Description"
                className="w-full border p-2 rounded"
              />
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="Price"
                className="w-full border p-2 rounded"
              />
              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                placeholder="Stock"
                className="w-full border p-2 rounded"
              />
              <input
                type="text"
                name="color"
                value={formData.color || ""}
                onChange={handleChange}
                placeholder="Color"
                className="w-full border p-2 rounded"
              />
              <input
                type="url"
                name="youtube_link"
                value={formData.youtube_link || ""}
                onChange={handleChange}
                placeholder="YouTube Link"
                className="w-full border p-2 rounded"
              />
              <input
                type="file"
                name="image"
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
              <input
                type="file"
                name="image_1"
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
              <input
                type="file"
                name="image_2"
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
              <input
                type="file"
                name="image_3"
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="px-3 py-1 bg-gray-400 text-white rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3 py-1 bg-green-500 text-white rounded"
                >
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Myproducts;
