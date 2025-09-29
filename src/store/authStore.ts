import { create } from "zustand";
import { persist } from "zustand/middleware";

import { ProjectType } from "@/services/interfaces/projects";
import { TenantType } from "@/services/interfaces/tenants";

export interface UserType {
  id?: string;
  name: string;
  email: string;
  roles: string[];
  permissions: string[];
}

interface State {
  tenants: TenantType[];
  projects: ProjectType[];
  user: UserType | null;
  selectedTenant: TenantType | null;
  selectedProject: ProjectType | null;
  loginUser: UserType | null;
  isAuthenticated: boolean;
}

interface Actions {
  setTenants: (tenants: TenantType[]) => void;
  setProjects: (projects: ProjectType[]) => void;
  setSelectedTenant: (tenant: TenantType | null) => void;
  setSelectedProject: (project: ProjectType | null) => void;
  setUser: (user: UserType | null) => void;
  setIsAuthenticated: (isAuthenticated: boolean) => void;
  logout: () => void;
}

export const useAuthStore = create(
  persist<State & Actions>(
    (set) => ({
      isAuthenticated: false,
      tenants: [],
      projects: [],
      user: null,
      selectedTenant: null,
      selectedProject: null,
      loginUser: null,
      setTenants: (tenants) => set({ tenants }),
      setProjects: (projects) => set({ projects }),
      setSelectedTenant: (tenant) => set({ selectedTenant: tenant }),
      setSelectedProject: (project) => set({ selectedProject: project }),
      setIsAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
      setUser: (user) => set({ user }),
      logout: () => set({ isAuthenticated: false }),
    }),
    {
      name: "auth",
    },
  ),
);
