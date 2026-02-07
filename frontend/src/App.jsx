import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./auth/Login";
import Register from "./auth/Register";
import Menu from "./pages/Menu";
import ProtectedRoute from "./auth/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import Checkout from "./pages/Checkout";
import OrderStatus from "./pages/OrderStatus";
import Orders from "./pages/Orders";
import Header from "./components/Header";
import { CartProvider } from "./context/CartContext";

const ProtectedWrapper = ({ children }) => (
  <>
    <Header />
    <div className="max-w-5xl mx-auto px-4 py-6">
      {children}
    </div>
  </>
);

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />

            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected Routes */}
            <Route
              path="/menu"
              element={
                <ProtectedRoute>
                  <ProtectedWrapper>
                    <Menu />
                  </ProtectedWrapper>
                </ProtectedRoute>
              }
            />

            <Route
              path="/checkout"
              element={
                <ProtectedRoute>
                  <ProtectedWrapper>
                    <Checkout />
                  </ProtectedWrapper>
                </ProtectedRoute>
              }
            />

            <Route
              path="/order/:id"
              element={
                <ProtectedRoute>
                  <ProtectedWrapper>
                    <OrderStatus />
                  </ProtectedWrapper>
                </ProtectedRoute>
              }
            />

            <Route
              path="/orders"
              element={
                <ProtectedRoute>
                  <ProtectedWrapper>
                    <Orders />
                  </ProtectedWrapper>
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}
