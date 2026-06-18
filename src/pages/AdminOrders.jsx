import { useState, useEffect } from "react";
import { getOrders } from "../api/admin.api";

function AdminOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const loadOrders = async () => {
      const data = await getOrders();
      setOrders(data.orders);
    };
    loadOrders();
  }, []);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      
      {/* Header */}
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Orders
      </h1>

      {/* Orders Container */}
      <div className="grid gap-4">
        {orders.map((order) => (
          <div
            key={order._id}
            className="bg-white rounded-xl shadow-md p-5 border border-gray-100 hover:shadow-lg transition"
          >
            {/* Order ID */}
            <p className="text-sm text-gray-500">
              Order ID
            </p>
            <p className="font-semibold text-gray-800 break-all">
              {order._id}
            </p>

            {/* Price */}
            <div className="mt-3 flex items-center justify-between">
              <p className="text-gray-600">Total Amount</p>
              <p className="text-lg font-bold text-green-600">
                ₹ {order.totalPrice}
              </p>
            </div>

            {/* Optional Status Badge */}
            <div className="mt-3">
              <span className="inline-block px-3 py-1 text-xs rounded-full bg-blue-100 text-blue-600">
                Order Placed
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminOrders;