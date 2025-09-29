import { useNavigate } from "react-router";
import { useAuthStore, UserType } from "@/store/authStore";
import { TenantType } from "@/services/interfaces/tenants";
import { ProjectType } from "@/services/interfaces/projects";
import { useQuery } from "@tanstack/react-query";
import { groupViewsService } from "@/services/group-views";
import { useOperatorViewsStore } from "@/store/operatorViewsStore";
import { useEffect, useState } from "react";

const mockUserAdmin: UserType = {
  id: "3db42965-59e9-4af1-8f53-248e69905dbf",
  name: "Administrador",
  email: "administrador@ejemplo.com",
  roles: ["admin"],
  permissions: [
    "dashboard:view",
    "system.event_types:view",
    "system.activities:view",
    "system.templates:view",
    "administration.tenants:view",
    "administration.projects:view",
    "dynamic_data.objects_modeler:view",
    "dynamic_data.events_modeler:view",
    "dynamic_data.group_views:view",
    "analytics.view",
  ],
};

const mockUserOperator: UserType = {
  id: "b1c2d3e4-f5g6-7h8i-9j0k-l1m2n3o4p5q6",
  name: "Operador",
  email: "operador@ejemplo.com",
  roles: ["operator"],
  permissions: ["dashboard:view"],
};

const mockTenants: TenantType[] = [
  {
    id: "680aad4c90bcc5b633602c3f",
    name: "968f1e55-8c3d-49a5-b32f-acd67a8c324c",
    display_name: "anbo-tenant",
    description: "anbo-tenant-2",
    user_id: "",
  },
];

const mockProjects: ProjectType[] = [
  {
    id: "680ab13569e1e175e6fbb104",
    name: "bjaguar-project",
    description: "bjaguar-project-edit\n",
    tenant_id: "680aad4c90bcc5b633602c3f",
    created_at: "2025-04-24T21:46:29.165Z",
    updated_at: "2025-04-30T16:33:32.4Z",
    user_id: "",
  },
];

const useLogin = () => {
  const navigate = useNavigate();

  const setIsAuthenticated = useAuthStore((state) => state.setIsAuthenticated);

  const selectedTenant = useAuthStore((state) => state.selectedTenant);
  const setTenants = useAuthStore((state) => state.setTenants);
  const setSelectedTenant = useAuthStore((state) => state.setSelectedTenant);

  const selectedProject = useAuthStore((state) => state.selectedProject);
  const setProjects = useAuthStore((state) => state.setProjects);
  const setSelectedProject = useAuthStore((state) => state.setSelectedProject);

  const setUser = useAuthStore((state) => state.setUser);

  const setGroupViews = useOperatorViewsStore((state) => state.setGroupViews);

  const {
    data: groupsViewsList,
    isLoading: loadingGroupViews,
    refetch: fetchGroupViews,
  } = useQuery({
    queryKey: [
      "login-group-views-operator",
      selectedTenant?.id,
      selectedProject?.id,
    ],
    queryFn: ({ queryKey }) => {
      const [, tenantID, projectID] = queryKey;
      return groupViewsService.listGroupViews(
        tenantID as string,
        projectID as string,
      );
    },
    enabled: false,
  });

  // Estado para saber si estamos esperando el login del operador
  const [waitingOperatorLogin, setWaitingOperatorLogin] = useState(false);

  /**
   * Handle submit login form
   */
  const handleSubmitLogin = () => {
    setIsAuthenticated(true);
    setTenants(mockTenants);
    setSelectedTenant(mockTenants[0]);
    setProjects(mockProjects);
    setSelectedProject(mockProjects[0]);
    navigate("/dashboard");
  };

  /**
   * Handle submit mock login
   * TODO: Delete this function when real authentication is implemented
   * @param mockType - Type of mock user to login as (admin or operator)
   */
  const handleSubmitMockLogin = async (mockType: "admin" | "operator") => {
    setTenants(mockTenants);
    setSelectedTenant(mockTenants[0]);
    setProjects(mockProjects);
    setSelectedProject(mockProjects[0]);
    setUser(mockType === "admin" ? mockUserAdmin : mockUserOperator);

    if (mockType === "operator") {
      setWaitingOperatorLogin(true);
      fetchGroupViews();
    } else {
      setIsAuthenticated(true);
      navigate("/dashboard");
    }
  };

  useEffect(() => {
    if (groupsViewsList) {
      const formatGroupsViewsList = groupsViewsList?.data?.map((group) => ({
        id: group._id ?? "",
        name: group.name,
        views: (group?.views ?? []).map((view) => ({
          id: view._id ?? "",
          name: view.name,
        })),
      }));
      setGroupViews(formatGroupsViewsList);
    }
    // Si estamos esperando el login del operador y ya terminó el loading, redirigimos y autenticamos
    if (waitingOperatorLogin && !loadingGroupViews) {
      setIsAuthenticated(true);
      navigate("/dashboard");
      setWaitingOperatorLogin(false);
    }
  }, [groupsViewsList, loadingGroupViews]); // eslint-disable-line react-hooks/exhaustive-deps

  return {
    /* States */
    loadingGroupViews,
    groupsViewsList,

    /* Function States */

    /* Functions */
    handleSubmitLogin,
    handleSubmitMockLogin,
  };
};

export default useLogin;
