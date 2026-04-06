// src/App.jsx
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import ProtectedRoute from "./components/ProtectedRoute";
import AppNavbar from "./components/Navbar";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import TableSelect from "./pages/TableSelect";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import OrderSummary from "./pages/OrderSummary";
import Favorites from "./pages/Favorites";
import OrderHistory from "./pages/OrderHistory";

// Inner component so we can use useLocation
const AppContent = () => {
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const hideNav = ["/login", "/signup"].includes(location.pathname);

  return (
    <>
      {!hideNav && <AppNavbar onSearch={location.pathname === "/" ? setSearchQuery : undefined} />}
      <Routes>
        {/* Public */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Auth required, table not required */}
        <Route
          path="/select-table"
          element={
            <ProtectedRoute>
              <TableSelect />
            </ProtectedRoute>
          }
        />

        {/* Auth + table required */}
        <Route
          path="/"
          element={
            <ProtectedRoute requireTable>
              <Home searchQuery={searchQuery} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cart"
          element={
            <ProtectedRoute requireTable>
              <Cart />
            </ProtectedRoute>
          }
        />
        <Route
          path="/order-summary"
          element={
            <ProtectedRoute requireTable>
              <OrderSummary />
            </ProtectedRoute>
          }
        />
        <Route
          path="/favorites"
          element={
            <ProtectedRoute requireTable>
              <Favorites />
            </ProtectedRoute>
          }
        />
        <Route
          path="/orders"
          element={
            <ProtectedRoute requireTable>
              <OrderHistory />
            </ProtectedRoute>
          }
        />

        {/* 404 */}
        <Route path="*" element={<div className="empty-page-wrap"><div className="empty-state"><div className="empty-emoji">🔍</div><h3>Page not found</h3></div></div>} />
      </Routes>
    </>
  );
};

const App = () => (
  <Router>
    <AuthProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AuthProvider>
  </Router>
);

export default App;
