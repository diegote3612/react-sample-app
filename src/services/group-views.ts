import api from "./api";

import {
  GroupViewsResponseType,
  GroupViewType,
} from "./interfaces/group-views";

/**
 * List group views
 * @param tenantID - Tenant ID
 * @param projectID - Project ID
 * @param page - Page number
 * @param pageSize - Number of items per page
 * @returns GroupViewsResponseType
 */
const listGroupViews = async (
  tenantID: string | undefined,
  projectID: string | undefined,
  /*page: number = 1,
  pageSize: number = 10*/
): Promise<GroupViewsResponseType> => {
  const response = await api.get(
    `/configuration/tenants/${tenantID}/projects/${projectID}/group-views/manage/`,
  );
  return response.data;
};

/**
 * Get group view by ID
 * @param tenantID - Tenant ID
 * @param projectID - Project ID
 * @param groupViewID - Group View ID
 * @returns GroupViewType
 */
const getGroupViewById = async (
  tenantID: string,
  projectID: string,
  groupViewID: string,
): Promise<GroupViewType> => {
  const response = await api.get(
    `/configuration/tenants/${tenantID}/projects/${projectID}/group-views/manage/${groupViewID}`,
  );
  return response.data.data;
};

/**
 * Create group view
 * @param tenantID - Tenant ID
 * @param projectID - Project ID
 * @param groupView - Group View object
 * @returns GroupViewType
 */
const createGroupView = async (
  tenantID: string | undefined,
  projectID: string | undefined,
  groupView: GroupViewType,
): Promise<GroupViewType> => {
  const response = await api.post(
    `/configuration/tenants/${tenantID}/projects/${projectID}/group-views/manage`,
    groupView,
  );
  return response.data;
};

/**
 * Update group view
 * @param tenantID - Tenant ID
 * @param projectID - Project ID
 * @param groupViewID - Group View ID
 * @param groupView - Group View object
 * @returns GroupViewType
 */
const updateGroupView = async (
  tenantID: string | undefined,
  projectID: string | undefined,
  groupViewID: string | undefined,
  groupView: GroupViewType,
): Promise<GroupViewType> => {
  const response = await api.put(
    `/configuration/tenants/${tenantID}/projects/${projectID}/group-views/manage/${groupViewID}`,
    groupView,
  );
  return response.data;
};

/**
 * Delete group view
 * @param tenantID - Tenant ID
 * @param projectID - Project ID
 * @param groupViewID - Group View ID
 * @returns void
 */
const deleteGroupView = async (
  tenantID: string | undefined,
  projectID: string | undefined,
  groupViewID: string,
): Promise<void> => {
  await api.delete(
    `/configuration/tenants/${tenantID}/projects/${projectID}/group-views/manage/${groupViewID}`,
  );
};

export const groupViewsService = {
  listGroupViews,
  getGroupViewById,
  createGroupView,
  updateGroupView,
  deleteGroupView,
};
