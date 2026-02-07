import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import pizzaImg from "../assets/menu/pizza.jpg";
import burgerImg from "../assets/menu/burger.jpg";
import pastaImg from "../assets/menu/pasta.jpg";

export default function Menu() {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { cart, addItem } = useCart();

  const imageMap = {
    "Margherita Pizza": pizzaImg,
    "Veg Burger": burgerImg,
    "Pasta Alfredo": pastaImg,
  };

  useEffect(() => {
    api
      .get("/menu")
      .then((res) => setMenu(res.data))
      .catch(() => setError("Failed to load menu"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading menu...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">Menu</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {menu.map((item) => {
          const cartItem = cart.find((c) => c._id === item._id);

          return (
            <div key={item._id} className="card flex flex-col overflow-hidden">
              {/* Image */}
              <div className="h-40 w-full overflow-hidden rounded-md mb-3">
                <img
                  src={imageMap[item.name]}
                  alt={item.name}
                  loading="lazy"
                  className="h-full w-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Content */}
              <div className="flex flex-col justify-between flex-1">
                <div>
                  <h4 className="text-lg font-semibold">{item.name}</h4>
                  <p className="text-sm text-gray-600 mt-1">
                    {item.description}
                  </p>
                  <p className="font-bold mt-2">₹{item.price}</p>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <button onClick={() => addItem(item)} className="btn-primary">
                    {cartItem ? "Add More +" : "Add to Cart"}
                  </button>

                  {cartItem && (
                    <span className="text-sm text-gray-700">
                      Qty: <strong>{cartItem.quantity}</strong>
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {cart.length > 0 && (
        <div className="mt-8 text-right">
          <button onClick={() => navigate("/checkout")} className="btn-success">
            Go to Checkout ({cart.length} items)
          </button>
        </div>
      )}
    </div>
  );
}
