import { Navigate, Outlet } from "react-router";

interface PublicRoutesProps {
  isAuthenticated: boolean;
}

export const PublicRoutes = ({ isAuthenticated }: PublicRoutesProps) => {
  if (isAuthenticated) return <Navigate to="/dashboard" />;
  return <Outlet />;
};
