import { ToastContainer } from "react-toastify";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import ActivitiesPage from "./pages/system/pages/activities";
import DashboardPage from "./pages/dashboard";
import EventsFlowsListrPage from "./pages/dynamic-data/pages/events-modeler";
import EventsModelerPage from "./containers/events-flow/EventsFlow";
import GroupViewsPage from "./pages/dynamic-data/pages/group-views";
import LoginPage from "./pages/login";
import NotFoundPage from "./pages/404";
import ObjectsModelerPage from "./pages/dynamic-data/pages/objects-modeler";
import ProjectInfoPage from "./pages/administration/pages/projects/pages/info-project";
import ProjectsPage from "./pages/administration/pages/projects/pages/list-projects";
import ReportsPage from "./pages/reports";
import RolesPage from "./pages/users-management/pages/roles";
import TemplatesPage from "./pages/system/pages/templates";
import TenantsPage from "./pages/administration/pages/tenants";
import UsersPage from "./pages/users-management/pages/users";
import ViewMakerPage from "./pages/dynamic-data/pages/views/pages/view-maker";
import ViewsPage from "./pages/dynamic-data/pages/views";

import Layout from "./containers/layout/Layout";
import { PublicRoutes } from "./routes/PublicRoutes";
import { ProtectedRoutes } from "./routes/ProtectedRoutes";
import { PermissionRoute } from "./routes/PermissionRoute";

import { useAuthStore } from "./store/authStore";
import { ThemeProvider } from "./components/ui/theme-provider";
import OperatorViewPage from "./pages/operator-view";

const protectedRoutes = [
  /*{
    path: "/system/event-types",
    element: <EventTypesPage />,
    permission: "system.event_types:view",
  },*/
  {
    path: "/system/activities",
    element: <ActivitiesPage />,
    permission: "system.activities:view",
  },
  {
    path: "/system/templates",
    element: <TemplatesPage />,
    permission: "system.templates:view",
  },
  {
    path: "/administration/tenants",
    element: <TenantsPage />,
    permission: "administration.tenants:view",
  },
  {
    path: "/administration/projects",
    element: <ProjectsPage />,
    permission: "administration.projects:view",
  },
  {
    path: "/administration/projects/:id",
    element: <ProjectInfoPage />,
    permission: "administration.projects:view",
  },
  {
    path: "/users-management/users",
    element: <UsersPage />,
    permission: "users:view",
  },
  {
    path: "/users-management/roles",
    element: <RolesPage />,
    permission: "roles:view",
  },
  {
    path: "/dynamic-data/objects-modeler",
    element: <ObjectsModelerPage />,
    permission: "dynamic_data.objects_modeler:view",
  },
  {
    path: "/dynamic-data/events-modeler",
    element: <EventsFlowsListrPage />,
    permission: "dynamic_data.events_modeler:view",
  },
  {
    path: "/dynamic-data/events-modeler/:id",
    element: <EventsModelerPage action="manage" />,
    permission: "dynamic_data.events_modeler:view",
  },
  {
    path: "/dynamic-data/group-views",
    element: <GroupViewsPage />,
    permission: "dynamic_data.group_views:view",
  },
  {
    path: "/dynamic-data/group-views/:group_id",
    element: <GroupViewsPage />,
    permission: "dynamic_data.group_views:view",
  },
  {
    path: "/dynamic-data/group-views/:group_id/views",
    element: <ViewsPage />,
    permission: "dynamic_data.group_views:view",
  },
  {
    path: "/dynamic-data/group-views/:group_id/views/maker/:id",
    element: <ViewMakerPage />,
    permission: "dynamic_data.group_views:view",
  },
  {
    path: "/reports",
    element: <ReportsPage />,
    permission: "analytics.view",
  },
];

function App() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: 0,
      },
      mutations: {
        retry: 0,
      },
    },
  });

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Navigate to="/login" />} />
            <Route element={<PublicRoutes isAuthenticated={isAuthenticated} />}>
              <Route path="/login" element={<LoginPage />} />
            </Route>
            <Route
              element={<ProtectedRoutes isAuthenticated={isAuthenticated} />}
            >
              <Route element={<Layout />}>
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route
                  path="/operator/group/:group_id/view/:view_id"
                  element={<OperatorViewPage />}
                />
                {protectedRoutes.map(({ path, element, permission }) => (
                  <Route
                    key={path}
                    path={path}
                    element={
                      <PermissionRoute
                        permission={permission}
                        element={element}
                      />
                    }
                  />
                ))}
              </Route>
            </Route>
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </BrowserRouter>
        <ToastContainer
          hideProgressBar={true}
          closeButton={false}
          autoClose={2000}
          toastStyle={{
            padding: 0,
            borderRadius: "4px",
            background: "transparent",
          }}
        />
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
