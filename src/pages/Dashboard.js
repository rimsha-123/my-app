import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import dashb from "../assets/dashb.png";
import main from "../assets/main.png";
import { useNavigate } from "react-router-dom";
import { FaTruck, FaHeart, FaRegHeart } from "react-icons/fa";
import { MdSupportAgent } from "react-icons/md";
import { RiRefund2Line } from "react-icons/ri";
import axios from "axios";
import Apparellogo from "../assets/Apparellogo.png";
import download from "../assets/download.jpg";
import Home from "../assets/Home.png";
import kids from "../assets/kids.jpg";
import Sports from "../assets/Sports.png";
import Tech from "../assets/Tech.png";
import Book from "../assets/Book.png";
import Grocery from "../assets/Grocery.png";

const Dashboard = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [ratingSubmitting, setRatingSubmitting] = useState(false);
  const [favorites, setFavorites] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id;

  useEffect(() => {
    axios
      .get("http://localhost:8000/api/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error("Failed to fetch products:", err));
  }, []);

  useEffect(() => {
    axios
      .get("http://localhost:8000/api/categories")
      .then((res) => setCategories(res.data))
      .catch((err) => console.error("Failed to fetch categories:", err));
  }, []);

  useEffect(() => {
    if (userId) {
      axios
        .get(`http://localhost:8000/api/products/favorites?user_id=${userId}`)
        .then((res) => {
          setFavorites(res.data.favorites || []);
        })
        .catch((err) => console.error("Failed to fetch favorites:", err));
    }
  }, [userId]);

  const handleRating = async (productId, rating) => {
    if (!userId) {
      alert("Please login to rate products.");
      navigate("/login");
      return;
    }

    setRatingSubmitting(true);
    try {
      await axios.post(`http://localhost:8000/api/products/rateproduct`, {
        product_id: productId,
        rating: rating,
        user_id: userId,
      });

      setProducts((prevProducts) =>
        prevProducts.map((product) =>
          product.id === productId
            ? { ...product, average_rating: rating }
            : product
        )
      );
    } catch (error) {
      console.error("Failed to submit rating:", error);
    }
    setRatingSubmitting(false);
  };

  const renderRatingStars = (product) => {
    const rating = Math.round(product.average_rating || 0);
    const stars = [];

    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span
          key={i}
          onClick={() => handleRating(product.id, i)}
          className={`cursor-pointer text-lg ${
            i <= rating ? "text-yellow-500" : "text-gray-300"
          }`}
        >
          ★
        </span>
      );
    }

    return <div className="mt-2">{stars}</div>;
  };

  const toggleFavorite = (productId) => {
    if (!userId) {
      alert("Please login to add favorites.");
      navigate("/login");
      return;
    }

    axios
      .post("http://localhost:8000/api/products/togglefavorite", {
        product_id: productId,
        user_id: userId,
      })
      .then(() => {
        setFavorites((prevFavs) =>
          prevFavs.includes(productId)
            ? prevFavs.filter((id) => id !== productId)
            : [...prevFavs, productId]
        );
      })
      .catch((err) => console.error("Failed to toggle favorite:", err));
  };

  return (
    <>
      <Navbar />
      <div className="p-6">
        <div className="w-full h-auto mb-16">
          <img className="w-full h-full object-cover" src={main} alt="Hero" />
        </div>

        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold mb-2 text-black">Flash Sales</h2>
          <p className="text-gray-600">Explore Our Perfume Collection</p>
        </div>

        <div className="overflow-x-auto">
          <div className="flex space-x-6 pb-4">
            {products.map((item) => (
              <div
                key={item.id}
                className="min-w-[250px] bg-white rounded-2xl shadow-md p-4 hover:shadow-2xl transition"
              >
                <div className="relative bg-white flex items-center justify-center h-60 rounded-xl">
                  <img
                    src={`http://localhost:8000/${item.image}`}
                    alt={item.name}
                    className="object-contain max-h-full"
                  />
                  <div
                    onClick={() => toggleFavorite(item.id)}
                    className="absolute top-2 right-2 cursor-pointer bg-white p-1 rounded-full shadow"
                  >
                    {favorites.includes(item.id) ? (
                      <FaHeart color="red" size={20} />
                    ) : (
                      <FaRegHeart size={20} />
                    )}
                  </div>
                </div>

                <h3 className="text-lg font-semibold mt-3 text-black">
                  {item.name}
                </h3>
                <div className="flex justify-between items-center mt-1">
                  <span className="text-black font-bold">${item.price}</span>
                  <button
                    onClick={() =>
                      navigate("/product-details", { state: { product: item } })
                    }
                    className="bg-black text-white px-4 py-1 rounded-full text-sm"
                  >
                    Buy Now
                  </button>
                </div>
                {renderRatingStars(item)}
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-20 mb-16">
          <h2 className="text-3xl font-bold mb-4 text-black">
            Shop By Category
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-3 gap-y-12 px-2 mt-16">
            {categories.map((cat) => {
              let catImage = {
                "Fashion & Apparel": Apparellogo,
                "Beauty & Personal Care": download,
                "Home & Living": Home,
                "Grocery & Household Essentials": Grocery,
                "Sports & Outdoor": Sports,
                "Books, Stationery & Office Supplies": Book,
                "Toys, Kids & Babies": kids,
                "Mobile & Tech Accessories": Tech,
              }[cat.name] || null;

              return (
                <div key={cat.id} className="flex flex-col items-center">
                  <div
                    className="cursor-pointer flex flex-col items-center justify-center"
                    onClick={() =>
                      navigate("/subcategory-page", {
                        state: { category: cat },
                      })
                    }
                  >
                    {catImage ? (
                      <img
                        src={catImage}
                        alt={cat.name}
                        className="max-h-32 w-auto object-contain rounded-lg shadow"
                      />
                    ) : (
                      <p className="text-gray-400">No Image</p>
                    )}
                  </div>
                  <span className="text-base font-medium text-black text-center mt-2">
                    {cat.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="text-center mt-20 mb-10">
          <h2 className="text-3xl font-bold mb-2 text-black">
            Best Selling Products
          </h2>
          <p className="text-gray-600">Top-rated choices by our customers</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.slice(0, 3).map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-md p-4 hover:shadow-2xl transition"
            >
              <div className="relative bg-white flex items-center justify-center h-60 rounded-xl">
                <img
                  src={`http://localhost:8000/${item.image}`}
                  alt={item.name}
                  className="object-contain max-h-full"
                />
                <div
                  onClick={() => toggleFavorite(item.id)}
                  className="absolute top-2 right-2 cursor-pointer bg-white p-1 rounded-full shadow"
                >
                  {favorites.includes(item.id) ? (
                    <FaHeart color="red" size={20} />
                  ) : (
                    <FaRegHeart size={20} />
                  )}
                </div>
              </div>

              <h3 className="text-lg font-semibold mt-3 text-black">
                {item.name}
              </h3>
              <div className="flex justify-between items-center mt-1">
                <span className="text-black font-bold">${item.price}</span>
                <button
                  onClick={() =>
                    navigate("/product-details", { state: { product: item } })
                  }
                  className="bg-black text-white px-4 py-1 rounded-full text-sm"
                >
                  Buy Now
                </button>
              </div>
              {renderRatingStars(item)}
            </div>
          ))}
        </div>

        <div className="mt-8 mb-8">
          <img
            className="w-full object-contain mx-auto"
            src={dashb}
            alt="Banner"
          />
        </div>

        <div className="text-center mt-16 mb-10">
          <h2 className="text-3xl font-bold mb-2 text-black">
            View All Products
          </h2>
          <p className="text-gray-600">Explore Our Perfume Collection</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-md p-4 hover:shadow-2xl transition"
            >
              <div className="relative bg-white flex items-center justify-center h-60 rounded-xl">
                <img
                  src={`http://localhost:8000/${item.image}`}
                  alt={item.name}
                  className="object-contain max-h-full"
                />
                <div
                  onClick={() => toggleFavorite(item.id)}
                  className="absolute top-2 right-2 cursor-pointer bg-white p-1 rounded-full shadow"
                >
                  {favorites.includes(item.id) ? (
                    <FaHeart color="red" size={20} />
                  ) : (
                    <FaRegHeart size={20} />
                  )}
                </div>
              </div>

              <h3 className="text-lg font-semibold mt-3 text-black">
                {item.name}
              </h3>
              <div className="flex justify-between items-center mt-1">
                <span className="text-black font-bold">${item.price}</span>
                <button
                  onClick={() =>
                    navigate("/product-details", { state: { product: item } })
                  }
                  className="bg-black text-white px-4 py-1 rounded-full text-sm"
                >
                  Buy Now
                </button>
              </div>
              {renderRatingStars(item)}
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <h2 className="text-3xl font-bold mb-4 text-black">
            Feel the Fragrance
          </h2>
          <p className="text-gray-600 mb-6">Capture the Essence of Emotion</p>
          <div className="flex justify-center">
            <iframe
              width="560"
              height="315"
              className="rounded-xl w-full h-[500px]"
              src="https://www.youtube.com/embed/p1qR3X-Lvwo"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mt-16 mb-16 px-4 text-center">
          <div className="flex flex-col items-center">
            <FaTruck className="text-6xl text-black mb-4" />
            <h4 className="text-lg font-bold text-black">
              FREE AND FAST DELIVERY
            </h4>
            <p className="text-gray-600 text-sm">
              Free delivery for all orders over $140
            </p>
          </div>
          <div className="flex flex-col items-center">
            <MdSupportAgent className="text-6xl text-black mb-4" />
            <h4 className="text-lg font-bold text-black">
              24/7 CUSTOMER SERVICE
            </h4>
            <p className="text-gray-600 text-sm">
              Friendly 24/7 customer support
            </p>
          </div>
          <div className="flex flex-col items-center">
            <RiRefund2Line className="text-6xl text-black mb-4" />
            <h4 className="text-lg font-bold text-black">
              MONEY BACK GUARANTEE
            </h4>
            <p className="text-gray-600 text-sm">
              We return money within 30 days
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
