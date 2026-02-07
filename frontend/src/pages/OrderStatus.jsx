import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function OrderStatus() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      const res = await api.get(`/orders/${id}`);
      setOrder(res.data);
      setLoading(false);
    };

    fetchOrder();

    const interval = setInterval(fetchOrder, 3000);
    return () => clearInterval(interval);
  }, [id]);

  if (loading) return <p>Loading order...</p>;
  if (!order) return <p>Order not found</p>;

  const totalAmount = order.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  // return (
  //   <div>
  //     <h2>Order Confirmed ✅</h2>

  //     <p>
  //       Order ID: <strong>{order._id}</strong>
  //     </p>

  //     <p>
  //       Status: <strong>{order.status}</strong>
  //     </p>

  //     <hr />

  //     <h3>Order Summary</h3>

  //     {order.items.map((item) => (
  //       <div
  //         key={item.menuItemId}
  //         style={{ display: "flex", justifyContent: "space-between" }}
  //       >
  //         <span>
  //           {item.name} × {item.quantity}
  //         </span>
  //         <span>₹{item.price * item.quantity}</span>
  //       </div>
  //     ))}

  //     <hr />

  //     <h3>Total Paid: ₹{totalAmount}</h3>

  //     <hr />

  //     {/* Post-order actions */}
  //     <div style={{ display: "flex", gap: 12 }}>
  //       <button onClick={() => navigate("/menu")}>Order More</button>

  //       <button onClick={() => navigate("/orders")}>View My Orders</button>
  //     </div>
  //   </div>
  // );
return (
  <div>
    <h2 className="text-2xl font-semibold mb-6">
      Order Confirmed ✅
    </h2>

    <div className="card mb-6">
      <p className="mb-2">
        <span className="font-medium">Order ID:</span>{" "}
        {order._id}
      </p>
      <p>
        <span className="font-medium">Status:</span>{" "}
        <span className="text-green-600 font-semibold">
          {order.status}
        </span>
      </p>
    </div>

    <div className="card mb-6">
      <h3 className="text-lg font-semibold mb-4">
        Order Summary
      </h3>

      {order.items.map((item) => (
        <div
          key={item.menuItemId}
          className="flex justify-between mb-2"
        >
          <span>
            {item.name} × {item.quantity}
          </span>
          <span>₹{item.price * item.quantity}</span>
        </div>
      ))}

      <hr className="my-4" />

      <p className="text-lg font-bold">
        Total Paid: ₹{totalAmount}
      </p>
    </div>

    <div className="flex gap-4">
      <button
        onClick={() => navigate("/menu")}
        className="btn-primary"
      >
        Order More
      </button>

      <button
        onClick={() => navigate("/orders")}
        className="btn"
      >
        View My Orders
      </button>
    </div>
  </div>
);

}
