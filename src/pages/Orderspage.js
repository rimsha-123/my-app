// // src/components/OrdersPage.js
// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const Orderspage = () => {
//   const [orders, setOrders] = useState([]);

//   useEffect(() => {
//     const fetchOrders = async () => {
//       try {
//         const token = localStorage.getItem("token");
//         const response = await axios.get("http://127.0.0.1:8000/api/myorders", {
//           headers: { Authorization: `Bearer ${token}` }
//         });
//         setOrders(response.data);
//       } catch (error) {
//         console.error("Failed to load orders", error);
//       }
//     };

//     fetchOrders();
//   }, []);

//   return (
//     <div>
//       <h2>My Orders</h2>
//       {orders.length === 0 ? (
//         <p>No orders found</p>
//       ) : (
//         orders.map(order => (
//           <div key={order.id}>
//             <h3>Order #{order.id}</h3>
//             <p>Status: {order.status}</p>
//             <p>Total: {order.total_amount}</p>
//             <p>Payment: {order.payment_method}</p>
//             <p>Shipping: {order.shipping_address}</p>

//             <h4>Items:</h4>
//             <ul>
//               {order.items.map(item => (
//                 <li key={item.id}>
//                   {item.product?.name} x {item.quantity} = {item.price * item.quantity}
//                 </li>
//               ))}
//             </ul>
//           </div>
//         ))
//       )}
//     </div>
//   );
// };

// export default Orderspage;


// // src/components/OrdersPage.js
// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const Orderspage = () => {
//   const [orders, setOrders] = useState([]);

//   useEffect(() => {
//     const fetchOrders = async () => {
//       try {
//         const token = localStorage.getItem("token");
//         const response = await axios.get("http://127.0.0.1:8000/api/sellerorders", {
//           headers: { Authorization: `Bearer ${token}` }
//         });
//         setOrders(response.data);
//       } catch (error) {
//         console.error("Failed to load seller orders", error);
//       }
//     };

//     fetchOrders();
//   }, []);

//   return (
//     <div className="p-6 max-w-5xl mx-auto">
//       <h2 className="text-2xl font-bold text-gray-800 mb-6">📦 Orders for My Products</h2>

//       {orders.length === 0 ? (
//         <p className="text-gray-500 text-center">No orders found</p>
//       ) : (
//         <div className="space-y-6">
//           {orders.map(order => (
//             <div
//               key={order.id}
//               className="bg-white shadow-md rounded-xl p-6 border border-gray-200 hover:shadow-lg transition"
//             >
//               <div className="flex justify-between items-center mb-4">
//                 <h3 className="text-lg font-semibold text-gray-700">Order #{order.id}</h3>
//                 <span
//                   className={`px-3 py-1 text-sm rounded-full ${
//                     order.status === "pending"
//                       ? "bg-yellow-100 text-yellow-700"
//                       : order.status === "completed"
//                       ? "bg-green-100 text-green-700"
//                       : "bg-gray-100 text-gray-700"
//                   }`}
//                 >
//                   {order.status}
//                 </span>
//               </div>

//               <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
//                 <p><span className="font-medium">Total:</span> Rs {order.total_amount}</p>
//                 <p><span className="font-medium">Payment:</span> {order.payment_method}</p>
//                 <p><span className="font-medium">Shipping:</span> {order.shipping_address}</p>
//               </div>

//               <h4 className="mt-4 font-semibold text-gray-700">🛍️ Items:</h4>
//               <ul className="mt-2 space-y-2">
//                 {order.items
//                   .filter(item => item.product?.user_id === order.seller_id)
//                   .map(item => (
//                     <li
//                       key={item.id}
//                       className="flex justify-between items-center bg-gray-50 px-3 py-2 rounded-md border"
//                     >
//                       <span>{item.product?.name} × {item.quantity}</span>
//                       <span className="font-medium">Rs {item.price * item.quantity}</span>
//                     </li>
//                   ))}
//               </ul>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default Orderspage;


// src/components/OrdersPage.js
import React, { useEffect, useState } from "react";
import axios from "axios";

const Orderspage = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get("http://127.0.0.1:8000/api/sellerorders", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setOrders(response.data);
      } catch (error) {
        console.error("Failed to load seller orders", error);
      }
    };

    fetchOrders();
  }, []);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">📦 Orders for My Products</h2>

      {orders.length === 0 ? (
        <p className="text-gray-500 text-center">No orders found</p>
      ) : (
        <div className="space-y-6">
          {orders.map(order => (
            <div
              key={order.id}
              className="bg-white shadow-md rounded-xl p-6 border border-gray-200 hover:shadow-lg transition"
            >
              {/* Order Header */}
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-700">Order #{order.id}</h3>
                <span
                  className={`px-3 py-1 text-sm rounded-full ${
                    order.status === "pending"
                      ? "bg-yellow-100 text-yellow-700"
                      : order.status === "completed"
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {order.status}
                </span>
              </div>

              {/* Order Info */}
              <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                <p><span className="font-medium">Total:</span> Rs {order.total_amount}</p>
                <p><span className="font-medium">Payment:</span> {order.payment_method}</p>
                <p><span className="font-medium">Shipping:</span> {order.shipping_address}</p>
              </div>

              {/* Items */}
              <h4 className="mt-4 font-semibold text-gray-700">🛍️ Items:</h4>
              <ul className="mt-2 space-y-2">
                {order.items
                  .filter(item => item.product?.user_id === order.seller_id)
                  .map(item => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded-md border"
                    >
                      <div className="flex items-center gap-3">
                        {/* Product Image */}
                        {item.product?.image && (
                          <img
                          src={item.product?.image}
                          alt={item.product?.name}
                          className="w-12 h-12 rounded-md object-cover border"
                        />
                        
                        )}
                        <span>{item.product?.name} × {item.quantity}</span>
                      </div>
                      <span className="font-medium">Rs {item.price * item.quantity}</span>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orderspage;
