// src/components/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children, requireTable = false }) => {
  const { currentUser, tableNumber } = useAuth();

  if (!currentUser) return <Navigate to="/login" replace />;
  if (requireTable && !tableNumber) return <Navigate to="/select-table" replace />;

  return children;
};

export default ProtectedRoute;
