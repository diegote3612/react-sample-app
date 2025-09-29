import { Navigate } from "react-router";
import { useAuthStore } from "@/store/authStore";
import { hasPermission } from "@/utils/functions/auth";

interface PermissionRouteProps {
  permission: string;
  element: React.JSX.Element;
  fallback?: string;
}

export const PermissionRoute = ({
  permission,
  element,
  fallback = "/dashboard",
}: PermissionRouteProps) => {
  const user = useAuthStore((state) => state.user);
  const userPermissions = user?.permissions || [];

  if (!hasPermission(userPermissions, permission)) {
    return <Navigate to={fallback} />;
  }
  return element;
};
