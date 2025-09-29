import api from "./api";

import { ProjectsResponseType, ProjectType } from "./interfaces/projects";

/**
 * List projects
 * @param tenantID - Tenant ID
 * @param page - Page number
 * @param pageSize - Number of items per page
 * @returns ProjectsResponseType
 */
const listProjects = async (
  tenantID: string,
  page: number = 1,
  pageSize: number = 10,
): Promise<ProjectsResponseType> => {
  const response = await api.get(
    `/configuration/tenants/${tenantID}/projects?page=${page}&page_size=${pageSize}`,
  );
  return response.data;
};

/**
 * Get project by ID
 * @param tenantID - Tenant ID
 * @param projectID - Project ID
 * @returns ProjectType
 */
const getProjectById = async (
  tenantID: string,
  projectID: string,
): Promise<ProjectType> => {
  const response = await api.get(
    `/configuration/tenants/${tenantID}/projects/${projectID}`,
  );
  return response.data.data;
};

/**
 * Create project
 * @param tenantID - Tenant ID
 * @param project - Project object
 * @returns ProjectType
 */
const createProject = async (
  tenantID: string,
  project: ProjectType,
): Promise<ProjectType> => {
  const response = await api.post(
    `/configuration/tenants/${tenantID}/projects`,
    project,
  );
  return response.data;
};

/**
 * Update project
 * @param tenantID - Tenant ID
 * @param projectID - Project ID
 * @param project - Project object
 * @returns ProjectType
 */
const updateProject = async (
  tenantID: string,
  projectID: string,
  project: ProjectType,
): Promise<ProjectType> => {
  const response = await api.put(
    `/configuration/tenants/${tenantID}/projects/${projectID}`,
    project,
  );
  return response.data;
};

/**
 * Delete project
 * @param tenantID - Tenant ID
 * @param projectID - Project ID
 * @returns void
 */
const deleteProject = async (
  tenantID: string,
  projectID: string,
): Promise<void> => {
  await api.delete(`/configuration/tenants/${tenantID}/projects/${projectID}`);
};

export const projectsService = {
  listProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
};
