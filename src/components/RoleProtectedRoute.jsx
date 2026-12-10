import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useRoleAuth } from "@/lib/RoleAuthContext";

export default function RoleProtectedRoute({ roles, redirectTo = "/login" }) {
  const { isAuthenticated, hasRole } = useRoleAuth();
  if (!isAuthenticated) return <Navigate to={redirectTo} replace />;
  if (roles && !hasRole(roles)) return <Navigate to={defaultHome(hasRole)} replace />;
  return <Outlet />;
}

function defaultHome(hasRole) {
  if (hasRole("doctor")) return "/doctor/dashboard";
  if (hasRole("patient")) return "/patient/dashboard";
  if (hasRole("admin")) return "/admin/dashboard";
  return "/login";
}