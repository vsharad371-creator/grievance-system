import React from "react";
import { Navigate } from "react-router-dom";

// If not logged in, redirect to /login
const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" />;
};

export default PrivateRoute;
