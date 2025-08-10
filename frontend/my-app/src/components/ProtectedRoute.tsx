// components/ProtectedRoute.tsx
import { Navigate, useLocation } from "react-router-dom";
import { useApp } from "../store/Context";
import React from "react";

interface ProtectedRouteProps {
  children: React.ReactElement;
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { user, isLoading } = useApp();
  const location = useLocation();

  if (isLoading) {
    return <div>Loading...</div>; // or spinner
  }

  if (!user) {
    // redirect to login, preserving intended location
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute;
