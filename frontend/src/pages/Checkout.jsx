import { useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../api/axios";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, removeItem, updateQty, clearCart } = useCart();

  const [details, setDetails] = useState({
    name: "",
    address: "",
    phone: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const placeOrder = async () => {
    if (!details.name || !details.address || !details.phone) {
      setError("Please fill all delivery details");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const res = await api.post("/orders", {
        items: cart.map((item) => ({
          menuItemId: item._id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
        })),
        deliveryDetails: details,
      });

      clearCart();
      navigate(`/order/${res.data._id}`);
    } catch {
      setError("Failed to place order");
    } finally {
      setLoading(false);
    }
  };

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  // return (
  //   <div>
  //     <h2>Checkout</h2>

  //     {cart.map((item) => (
  //       <div key={item._id}>
  //         <strong>{item.name}</strong>

  //         <input
  //           type="number"
  //           min={1}
  //           value={item.quantity}
  //           onChange={(e) => updateQty(item._id, Number(e.target.value))}
  //         />

  //         <button onClick={() => removeItem(item._id)}>Remove</button>
  //       </div>
  //     ))}

  //     <hr />

  //     <h3>Total: ₹{totalAmount}</h3>

  //     <input
  //       placeholder="Name"
  //       value={details.name}
  //       onChange={(e) => setDetails({ ...details, name: e.target.value })}
  //     />
  //     <input
  //       placeholder="Address"
  //       value={details.address}
  //       onChange={(e) => setDetails({ ...details, address: e.target.value })}
  //     />
  //     <input
  //       placeholder="Phone"
  //       value={details.phone}
  //       onChange={(e) => setDetails({ ...details, phone: e.target.value })}
  //     />

  //     {error && <p style={{ color: "red" }}>{error}</p>}

  //     <button onClick={placeOrder} disabled={loading || cart.length === 0}>
  //       {loading ? "Placing Order..." : "Place Order"}
  //     </button>
  //   </div>
  // );
return (
  <div>
    <h2 className="text-2xl font-semibold mb-6">Checkout</h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Cart Section */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Your Cart</h3>

        {cart.map((item) => (
          <div
            key={item._id}
            className="flex items-center justify-between mb-3"
          >
            <div>
              <p className="font-medium">{item.name}</p>
              <p className="text-sm text-gray-500">
                ₹{item.price} × {item.quantity}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="number"
                min={1}
                value={item.quantity}
                className="w-16 input"
                onChange={(e) =>
                  updateQty(item._id, Number(e.target.value))
                }
              />
              <button
                onClick={() => removeItem(item._id)}
                className="btn-danger text-sm"
              >
                Remove
              </button>
            </div>
          </div>
        ))}

        <hr className="my-4" />

        <p className="text-lg font-bold">
          Total: ₹{totalAmount}
        </p>
      </div>

      {/* Delivery Section */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">
          Delivery Details
        </h3>

        <input
          className="input mb-3"
          placeholder="Name"
          value={details.name}
          onChange={(e) =>
            setDetails({ ...details, name: e.target.value })
          }
        />

        <input
          className="input mb-3"
          placeholder="Address"
          value={details.address}
          onChange={(e) =>
            setDetails({ ...details, address: e.target.value })
          }
        />

        <input
          className="input mb-4"
          placeholder="Phone"
          value={details.phone}
          onChange={(e) =>
            setDetails({ ...details, phone: e.target.value })
          }
        />

        {error && (
          <p className="text-red-500 text-sm mb-2">
            {error}
          </p>
        )}

        <button
          onClick={placeOrder}
          disabled={loading || cart.length === 0}
          className="btn-success w-full"
        >
          {loading ? "Placing Order..." : "Place Order"}
        </button>
      </div>
    </div>
  </div>
);


}
