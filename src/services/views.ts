import api from "./api";

import { ViewsResponseType, ViewType } from "./interfaces/views";

/**
 * List views
 * @param tenantID - Tenant ID
 * @param projectID - Project ID
 * @param page - Page number
 * @param pageSize - Number of items per page
 * @returns ViewsResponseType
 */
const listViews = async (
  tenantID: string | undefined,
  projectID: string | undefined,
  groupViewID: string | undefined,
  /*page: number = 1,
  pageSize: number = 10*/
): Promise<ViewsResponseType> => {
  const response = await api.get(
    `/configuration/tenants/${tenantID}/projects/${projectID}/group-views/${groupViewID}/views/`,
  );
  return response.data;
};

/**
 * Get view by ID
 * @param tenantID - Tenant ID
 * @param projectID - Project ID
 * @param viewID - View ID
 * @returns ViewType
 */
const getViewById = async (
  tenantID: string,
  projectID: string,
  groupViewID: string,
  viewID: string,
): Promise<ViewType> => {
  const response = await api.get(
    `/configuration/tenants/${tenantID}/projects/${projectID}/group-views/${groupViewID}/views/${viewID}`,
  );
  return response.data.data;
};

/**
 * Create view
 * @param tenantID - Tenant ID
 * @param projectID - Project ID
 * @param view - View object
 * @returns ViewType
 */
const createView = async (
  tenantID: string | undefined,
  projectID: string | undefined,
  groupViewID: string | undefined,
  view: ViewType,
): Promise<ViewType> => {
  const response = await api.post(
    `/configuration/tenants/${tenantID}/projects/${projectID}/group-views/${groupViewID}/views`,
    view,
  );
  return response.data;
};

/**
 * Update view
 * @param tenantID - Tenant ID
 * @param projectID - Project ID
 * @param viewID - View ID
 * @param view - View object
 * @returns ViewType
 */
const updateView = async (
  tenantID: string | undefined,
  projectID: string | undefined,
  groupViewID: string | undefined,
  viewID: string | undefined,
  view: ViewType,
): Promise<ViewType> => {
  const response = await api.put(
    `/configuration/tenants/${tenantID}/projects/${projectID}/group-views/${groupViewID}/views/${viewID}`,
    view,
  );
  return response.data;
};

/**
 * Delete view
 * @param tenantID - Tenant ID
 * @param projectID - Project ID
 * @param viewID - View ID
 * @returns void
 */
const deleteView = async (
  tenantID: string | undefined,
  projectID: string | undefined,
  groupViewID: string | undefined,
  viewID: string | undefined,
): Promise<void> => {
  await api.delete(
    `/configuration/tenants/${tenantID}/projects/${projectID}/group-views/${groupViewID}/views/${viewID}`,
  );
};

export const viewsService = {
  listViews,
  getViewById,
  createView,
  updateView,
  deleteView,
};
