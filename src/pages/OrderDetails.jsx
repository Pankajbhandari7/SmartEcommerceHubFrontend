import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getOrderById } from "../api/order.api";

function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const loadOrder = async () => {
      const data = await getOrderById(id);
      setOrder(data.order);
    };

    loadOrder();
  }, [id]);

  if (!order) {
    return (
      <div className="flex justify-center py-20">
        Loading...
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">

      <div className="bg-white rounded-2xl shadow-lg p-8">

        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">
              Order Details
            </h1>

            <p className="text-gray-500 mt-1">
              #{order._id}
            </p>
          </div>

          <span
            className={`px-4 py-2 rounded-full text-sm font-semibold ${
              order.paymentStatus === "paid"
                ? "bg-green-100 text-green-700"
                : order.paymentStatus === "failed"
                ? "bg-red-100 text-red-700"
                : "bg-yellow-100 text-yellow-700"
            }`}
          >
            {order.paymentStatus}
          </span>
        </div>

        {/* Order Summary */}

        <div className="grid md:grid-cols-2 gap-6 mb-8">

          <div className="border rounded-xl p-5">
            <h2 className="font-bold mb-3">
              Payment Information
            </h2>

            <p>
              Method: {order.paymentMethod}
            </p>

            <p>
              Total: ₹{order.totalPrice}
            </p>

          <p>
  Date:  &nbsp;
  {order.createdAt  ? new Date(order.createdAt).toLocaleString() : "N/A"}
</p> 
          </div>

          <div className="border rounded-xl p-5">
            <h2 className="font-bold mb-3">
              Delivery Status
            </h2>

            <p>
              {order.isDelivered
                ? "Delivered"
                : "Not Delivered"}
            </p>

            {order.deliveredAt && (
              <p>
                Delivered On:
                {new Date(
                  order.deliveredAt
                ).toLocaleDateString()}
              </p>
            )}
          </div>

        </div>

        {/* Shipping Address */}

        <div className="border rounded-xl p-5 mb-8">
          <h2 className="font-bold mb-3">
            Shipping Address
          </h2>

          <p>{order.shippingAddress?.address}</p>
          <p>
            {order.shippingAddress?.city},
            {" "}
            {order.shippingAddress?.state}
          </p>
          <p>
            {order.shippingAddress?.country}
          </p>
          <p>
            PIN:
            {order.shippingAddress?.pincode}
          </p>
        </div>

        {/* Products */}

        <h2 className="text-xl font-bold mb-4">
          Ordered Items
        </h2>

        <div className="space-y-4">

          {order.orderItems.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between border rounded-xl p-4"
            >
              <div className="flex items-center gap-4">

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 rounded-lg object-cover"
                />

                <div>
                  <h3 className="font-semibold">
                    {item.name}
                  </h3>

                  <p className="text-gray-500">
                    Qty: {item.quantity}
                  </p>

                  <p className="text-gray-500">
                    ₹{item.price}
                  </p>
                </div>

              </div>

              <div className="font-bold text-lg">
                ₹{item.price * item.quantity}
              </div>
            </div>
          ))}

        </div>

      </div>
    </div>
  );
}

export default OrderDetails;