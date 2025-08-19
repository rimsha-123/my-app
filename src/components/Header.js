import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  FaBars,
  FaSearch,
  FaShoppingCart,
  FaUserCircle,
  FaTimes,
} from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Header = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSellerModalOpen, setIsSellerModalOpen] = useState(false);

  const [form, setForm] = useState({
    shop_name: "",
    category_id: "",
    subcategory_id: "",
    phone: "",
    address: "",
    description: "",
  });

  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  const user = React.useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch {
      return null;
    }
  }, []);
  const userName = user
    ? `${user.firstname || ""} ${user.lastname || ""}`.trim() || user.email
    : "Guest";

  useEffect(() => {
    if (isProfileOpen || isSellerModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isProfileOpen, isSellerModalOpen]);

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    if (form.category_id) {
      fetchSubcategories(form.category_id);
    } else {
      setSubcategories([]);
    }
  }, [form.category_id]);

  useEffect(() => {
    if (isSellerModalOpen) {
      setForm({
        shop_name: "",
        category_id: "",
        subcategory_id: "",
        phone: "",
        address: "",
        description: "",
      });
      setSubcategories([]);
    }
  }, [isSellerModalOpen]);

  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/categories");
      // Expecting array; if res.data has data property adjust accordingly
      setCategories(Array.isArray(res.data) ? res.data : res.data.data || []);
    } catch (error) {
      console.error("Failed to load categories", error.response?.data || error);
    }
  };

  const fetchSubcategories = async (categoryId) => {
    try {
      const res = await axios.get(
        `http://localhost:8000/api/categories/${categoryId}/subcategories`
      );
      setSubcategories(Array.isArray(res.data) ? res.data : res.data.data || []);
    } catch (error) {
      console.error("Failed to load subcategories", error.response?.data || error);
      setSubcategories([]);
    }
  };

  // Logout: call backend to revoke token then clear local state
  const logout = async () => {
    const token = localStorage.getItem("token");
    try {
      if (token) {
        await axios.post(
          "http://localhost:8000/api/logout",
          {},
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }
    } catch (e) {
      // ignore errors but log for debugging
      console.warn("Logout request error:", e.response?.data || e.message);
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setIsProfileOpen(false);
      navigate("/login");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "category_id") {
      setForm((prev) => ({ ...prev, category_id: value, subcategory_id: "" }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const linkClass = (path) =>
    `hover:text-black ${pathname === path ? "border-b-2 border-black" : ""}`;

  // submit seller request: IMPORTANT: do NOT send user_id from frontend
  const handleSellerSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    if (!token) {
      setIsSellerModalOpen(false);
      navigate("/login");
      return;
    }

    // ensure numeric ids
    const payload = {
      shop_name: form.shop_name,
      category_id: Number(form.category_id),
      subcategory_id: Number(form.subcategory_id),
      phone: form.phone,
      address: form.address,
      description: form.description,
    };

    setSubmitting(true);
    try {
      const res = await axios.post(
        "http://localhost:8000/api/becomeseller",
        payload,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert(res.data?.message || "Your request has been sent to admin for approval!");
      setIsSellerModalOpen(false);
    } catch (error) {
      console.error("Seller submit error:", error.response?.data || error.message);
      if (error.response) {
        const status = error.response.status;
        if (status === 422) {
          // validation errors
          const errs = error.response.data.errors || {};
          alert(Object.values(errs).flat().join("\n"));
        } else if (status === 401) {
          alert("Please login again.");
          logout();
        } else if (error.response.data?.message) {
          alert(error.response.data.message);
        } else {
          alert("Something went wrong. Try again later.");
        }
      } else {
        alert("Network error. Try again later.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <header className="w-full z-40 relative">
        {/* Top Bar */}
        <div className="bg-black text-white text-sm px-6 py-2 flex items-center justify-between relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 text-center">
            <p className="flex items-center gap-2">
              Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!
              <a href="/" className="underline font-semibold ml-2">
                Shop Now
              </a>
            </p>
          </div>
          <div className="flex items-center gap-4 ml-auto">
            <span>English</span>
            <button className="md:hidden" aria-label="Open menu">
              <FaBars className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main Header */}
        <div className="flex flex-col md:flex-row justify-between items-center px-6 pt-12 pb-6">
          <div className="flex items-center w-full md:w-auto">
            <h1
              className="text-2xl font-bold cursor-pointer"
              onClick={() => navigate("/dashboard")}
            >
              etcmall
            </h1>
            <nav className="hidden md:flex space-x-6 ml-8">
              <Link to="/dashboard" className={linkClass("/dashboard")}>
                Home
              </Link>
              <Link to="/about" className={linkClass("/about")}>
                About
              </Link>
              <Link to="/contact" className={linkClass("/contact")}>
                Contact
              </Link>
              <Link to="/" className={linkClass("/")}>
                Sign Up
              </Link>
            </nav>
          </div>

          <div className="relative w-full md:w-1/3 mt-4 md:mt-0 flex items-center gap-4 justify-end">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="What are you looking for?"
                className="w-full border border-gray-300 rounded-full py-2 px-4 pl-10 focus:outline-none text-black placeholder:text-gray-500"
              />
              <FaSearch className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
            </div>

            <button
              className="text-black relative hover:text-black"
              onClick={() => navigate("/cart")}
              aria-label="Open cart"
            >
              <FaShoppingCart className="w-6 h-6" />
            </button>

            <button
              onClick={() => setIsProfileOpen(true)}
              className="text-black hover:text-black"
              aria-label="Open profile"
            >
              <FaUserCircle className="w-7 h-7" />
            </button>
          </div>
        </div>
      </header>

      {/* Profile Drawer backdrop */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-200 ${
          isProfileOpen ? "opacity-60 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
        onClick={() => setIsProfileOpen(false)}
        aria-hidden={!isProfileOpen}
      />

      {/* Profile Drawer */}
      <aside
        className={`fixed top-0 right-0 z-50 h-full w-80 md:w-96 bg-white shadow-xl transform transition-transform duration-300 ${
          isProfileOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!isProfileOpen}
      >
        <div className="p-6 h-full flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <FaUserCircle className="w-12 h-12 text-gray-700" />
              <div>
                <p className="font-semibold text-gray-800">{userName}</p>
                <p className="text-sm text-gray-500">{user?.email || ""}</p>
              </div>
            </div>
            <button
              onClick={() => setIsProfileOpen(false)}
              aria-label="Close profile"
              className="p-2 rounded-full hover:bg-gray-100"
            >
              <FaTimes />
            </button>
          </div>

          <nav className="flex-1">
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => {
                    setIsProfileOpen(false);
                    navigate("/myprofile");
                  }}
                  className="w-full text-left px-3 py-2 rounded hover:bg-gray-200 text-black"
                >
                  My Profile
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setIsProfileOpen(false);
                    navigate("/favorites");
                  }}
                  className="w-full text-left px-3 py-2 rounded hover:bg-gray-200 text-black"
                >
                  Favorites
                </button>
              </li>
              <li>
  <button
    onClick={() => {
      setIsProfileOpen(false);
      navigate("/orders");
    }}
    className="w-full text-left px-3 py-2 rounded hover:bg-gray-200 text-black"
  >
    Orders
  </button>
</li>
<li>
  <button
    onClick={() => {
      setIsProfileOpen(false);
      navigate("/myproducts");
    }}
    className="w-full text-left px-3 py-2 rounded hover:bg-gray-200 text-black"
  >
    My Products
  </button>
</li>
              <li>
                <button
                  onClick={() => {
                    setIsProfileOpen(false);
                    navigate("/addproduct");
                  }}
                  className="w-full text-left px-3 py-2 rounded hover:bg-gray-200 text-black"
                >
                  Add Product
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setIsProfileOpen(false);
                    setIsSellerModalOpen(true);
                  }}
                  className="w-full text-left px-3 py-2 rounded hover:bg-gray-200 text-black"
                >
                  Become a Seller
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setIsProfileOpen(false);
                    navigate("/settings");
                  }}
                  className="w-full text-left px-3 py-2 rounded hover:bg-gray-200 text-black"
                >
                  Settings
                </button>
              </li>
            </ul>
          </nav>

          <div className="mt-auto">
            {!user ? (
              <div className="space-y-2">
                <button
                  onClick={() => {
                    setIsProfileOpen(false);
                    navigate("/login");
                  }}
                  className="w-full bg-black text-white rounded px-4 py-2"
                >
                  Login / Sign up
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <button
                  onClick={logout}
                  className="w-full bg-red-500 text-white rounded px-4 py-2"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Seller Modal */}
      {isSellerModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
          <div className="bg-white rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">Become a Seller</h2>
            <form onSubmit={handleSellerSubmit}>
              <div className="mb-3">
                <label className="block mb-1 font-medium">Shop Name</label>
                <input
                  type="text"
                  name="shop_name"
                  value={form.shop_name}
                  onChange={handleChange}
                  className="w-full border rounded px-3 py-2"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="block mb-1 font-medium">Category</label>
                <select
                  name="category_id"
                  value={form.category_id}
                  onChange={handleChange}
                  className="w-full border rounded px-3 py-2"
                  required
                >
                  <option value="">Select Category</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-3">
                <label className="block mb-1 font-medium">Subcategory</label>
                <select
                  name="subcategory_id"
                  value={form.subcategory_id}
                  onChange={handleChange}
                  className="w-full border rounded px-3 py-2"
                  required
                >
                  <option value="">Select Subcategory</option>
                  {subcategories.map((sub) => (
                    <option key={sub.id} value={sub.id}>
                      {sub.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-3">
                <label className="block mb-1 font-medium">Phone Number</label>
                <input
                  type="text"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full border rounded px-3 py-2"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="block mb-1 font-medium">Shop Address</label>
                <input
                  type="text"
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  className="w-full border rounded px-3 py-2"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="block mb-1 font-medium">Description</label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  className="w-full border rounded px-3 py-2"
                />
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsSellerModalOpen(false)}
                  className="px-4 py-2 rounded border"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-2 bg-black text-white rounded disabled:opacity-60"
                >
                  {submitting ? "Submitting..." : "Submit"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
