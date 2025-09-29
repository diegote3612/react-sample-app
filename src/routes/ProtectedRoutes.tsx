import { Navigate, Outlet } from "react-router";

interface ProtectedRoutesProps {
  isAuthenticated: boolean;
}

export const ProtectedRoutes = ({ isAuthenticated }: ProtectedRoutesProps) => {
  if (!isAuthenticated) return <Navigate to="/login" />;
  return <Outlet />;
};
