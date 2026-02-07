import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Brand */}
        <div
          className="text-xl font-bold text-blue-600 cursor-pointer"
          onClick={() => navigate("/menu")}
        >
          🍽 FoodOrder
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-6">
          <NavLink
            to="/menu"
            className={({ isActive }) =>
              `font-medium ${
                isActive
                  ? "text-blue-600"
                  : "text-gray-600 hover:text-blue-600"
              }`
            }
          >
            Menu
          </NavLink>

          <NavLink
            to="/orders"
            className={({ isActive }) =>
              `font-medium ${
                isActive
                  ? "text-blue-600"
                  : "text-gray-600 hover:text-blue-600"
              }`
            }
          >
            My Orders
          </NavLink>

          {/* Cart */}
          <div
            className="relative cursor-pointer"
            onClick={() => navigate("/checkout")}
          >
            <span className="text-gray-700 font-medium">
              Cart
            </span>

            {totalItems > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs rounded-full px-2 py-0.5">
                {totalItems}
              </span>
            )}
          </div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="text-sm text-red-600 hover:underline"
          >
            Logout
          </button>
        </nav>
      </div>
    </header>
  );
}
