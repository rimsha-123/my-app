// import React, { useEffect, useState } from "react";

// const Cart = () => {
//   const [cartItems, setCartItems] = useState([]);
//   const [showModal, setShowModal] = useState(false);
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     address: "",
//   });

//   useEffect(() => {
//     const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
//     setCartItems(storedCart);
//   }, []);

//   const handleDelete = (indexToDelete) => {
//     const updatedCart = cartItems.filter((_, index) => index !== indexToDelete);
//     setCartItems(updatedCart);
//     localStorage.setItem("cart", JSON.stringify(updatedCart));
//   };

//   const handleBuyNow = () => {
//     setShowModal(true);
//   };

//   const handleInputChange = (e) => {
//     setFormData((prev) => ({
//       ...prev,
//       [e.target.name]: e.target.value,
//     }));
//   };

//   const handlePurchase = () => {
//     alert(`Thank you, ${formData.name}! Your order has been placed.`);
//     setShowModal(false);
//     setFormData({ name: "", email: "", address: "" });
//     setCartItems([]);
//     localStorage.removeItem("cart");
//   };

//   return (
//     <div className="p-8">
//       <h2 className="text-2xl font-bold mb-6">🛒 Your Cart</h2>

//       {cartItems.length === 0 ? (
//         <p>Your cart is empty.</p>
//       ) : (
//         <>
//           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//             {cartItems.map((item, index) => (
//               <div
//                 key={index}
//                 className="bg-white shadow-md rounded-xl p-4 flex flex-col items-center text-center relative"
//               >
//                 <img
//                   src={item.image}
//                   alt={item.title}
//                   className="w-32 h-32 object-contain mb-2"
//                 />
//                 <h3 className="text-sm font-semibold">{item.title}</h3>
//                 <p className="text-sm text-gray-600">
//                   Color: {item.selectedColor || "N/A"}
//                 </p>
//                 <p className="text-sm text-gray-600">Qty: {item.quantity}</p>

//                 <button
//                   onClick={() => handleDelete(index)}
//                   className="mt-3 text-sm text-red-600 hover:no-underline"
//                 >
//                   🗑 Remove
//                 </button>
//               </div>
//             ))}
//           </div>

//           {/* Buy Now Button */}
//           <div className="mt-8 text-center">
//           <button
//   onClick={handleBuyNow}
//   className="bg-black hover:bg-gray-800 text-white px-6 py-2 rounded-xl text-lg"
// >
//    Buy Now
// </button>

//           </div>
//         </>
//       )}

//       {/* Modal Form */}
//       {showModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
//           <div className="bg-white p-6 rounded-xl w-80 shadow-lg relative">
//             <h3 className="text-lg font-bold mb-4">Enter Your Details</h3>
//             <input
//               type="text"
//               name="name"
//               placeholder="Full Name"
//               value={formData.name}
//               onChange={handleInputChange}
//               className="w-full mb-3 px-3 py-2 border rounded"
//             />
//             <input
//               type="email"
//               name="email"
//               placeholder="Email Address"
//               value={formData.email}
//               onChange={handleInputChange}
//               className="w-full mb-3 px-3 py-2 border rounded"
//             />
//             <textarea
//               name="address"
//               placeholder="Delivery Address"
//               value={formData.address}
//               onChange={handleInputChange}
//               className="w-full mb-4 px-3 py-2 border rounded"
//             ></textarea>

//             <div className="flex justify-between">
//               <button
//                 onClick={() => setShowModal(false)}
//                 className="text-gray-600 hover:underline"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handlePurchase}
//                 className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
//               >
//                 Confirm Purchase
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Cart;

import React, { useEffect, useState } from "react";
import axios from "axios";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(storedCart);
  }, []);

  const handleDelete = (indexToDelete) => {
    const updatedCart = cartItems.filter((_, index) => index !== indexToDelete);
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const handleBuyNow = () => {
    setShowModal(true);
  };

  const handleInputChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handlePurchase = async () => {
    if (!cartItems.length) return alert("Cart is empty");
  
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Please login first!");
        setLoading(false);
        return;
      }
  
      const response = await axios.post(
        "http://127.0.0.1:8000/api/orders",
        {
          shipping_address: formData.address,
          payment_method: "COD",
          items: cartItems.map(item => ({
            product_id: item.id,
            quantity: item.quantity
          })),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        }
      );
  
      setMessage("✅ Order placed successfully!");
      setCartItems([]);
      localStorage.removeItem("cart");
      setFormData({ name: "", email: "", address: "" });
      setShowModal(false);
  
    } catch (error) {
      console.error(error.response?.data || error.message);
      setMessage("❌ " + (error.response?.data?.error || "Something went wrong!"));
    } finally {
      setLoading(false);
    }
  };
  

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6">🛒 Your Cart</h2>

      {message && <p className="mb-4">{message}</p>}

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {cartItems.map((item, index) => (
              <div
                key={index}
                className="bg-white shadow-md rounded-xl p-4 flex flex-col items-center text-center relative"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-32 h-32 object-contain mb-2"
                />
                <h3 className="text-sm font-semibold">{item.title}</h3>
                <p className="text-sm text-gray-600">
                  Color: {item.selectedColor || "N/A"}
                </p>
                <p className="text-sm text-gray-600">Qty: {item.quantity}</p>

                <button
                  onClick={() => handleDelete(index)}
                  className="mt-3 text-sm text-red-600 hover:no-underline"
                >
                  🗑 Remove
                </button>
              </div>
            ))}
          </div>

          {/* Buy Now Button */}
          <div className="mt-8 text-center">
            <button
              onClick={handleBuyNow}
              className="bg-black hover:bg-gray-800 text-white px-6 py-2 rounded-xl text-lg"
            >
              Buy Now
            </button>
          </div>
        </>
      )}

      {/* Modal Form */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-xl w-80 shadow-lg relative">
            <h3 className="text-lg font-bold mb-4">Enter Your Details</h3>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full mb-3 px-3 py-2 border rounded"
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full mb-3 px-3 py-2 border rounded"
            />
            <textarea
              name="address"
              placeholder="Delivery Address"
              value={formData.address}
              onChange={handleInputChange}
              className="w-full mb-4 px-3 py-2 border rounded"
            ></textarea>

            <div className="flex justify-between">
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-600 hover:underline"
              >
                Cancel
              </button>
              <button
                onClick={handlePurchase}
                disabled={loading}
                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
              >
                {loading ? "Placing..." : "Confirm Purchase"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;

