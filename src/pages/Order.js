import { useEffect, useState } from "react";
import axios from "axios";

export default function Order() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const headers = user?.token ? { Authorization: `Bearer ${user.token}` } : {};

  useEffect(() => {
    (async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/seller/orders", { headers });
        setOrders(res.data);
      } catch (err) {
        console.error("Failed to load orders", err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <div className="p-6">Loading orders…</div>;

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">My Orders</h1>
      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        orders.map(order => (
          <div key={order.id} className="border rounded p-4 mb-2">
            <p className="font-semibold">Order #{order.id}</p>
            <p>Status: {order.status}</p>
            <p>Date: {new Date(order.created_at).toLocaleString()}</p>

            <div className="mt-2 pl-4">
              {order.items.map(item => (
                <div key={item.id}>
                  {item.product?.title} × {item.quantity}
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
