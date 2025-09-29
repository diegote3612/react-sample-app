import api from "./api";
import {
  ObjectDataResponseType,
  ObjectDataType,
} from "./interfaces/object-data";

/**
 * List object data
 * @param tenantID - Tenant ID
 * @param projectID - Project ID
 * @param page - Page number
 * @param pageSize - Number of items per page
 * @returns ObjectDataResponseType
 */
const listObjectData = async (
  tenantID: string,
  projectID: string,
  page: number = 1,
  pageSize: number = 10,
): Promise<ObjectDataResponseType> => {
  const response = await api.get(
    `/configuration/tenants/${tenantID}/projects/${projectID}/object_data_models?page=${page}&page_size=${pageSize}`,
  );
  return response.data;
};

/**
 * Get object data by ID
 * @param tenantID - Tenant ID
 * @param projectID - Project ID
 * @param objectDataID - Object Data ID
 * @returns ObjectDataType
 */
const getObjectDataById = async (
  tenantID: string,
  projectID: string,
  objectDataID: string,
): Promise<ObjectDataType> => {
  const response = await api.get(
    `/configuration/tenants/${tenantID}/projects/${projectID}/object_data_models/${objectDataID}`,
  );
  return response.data.data;
};

/**
 * Create object data
 * @param tenantID - Tenant ID
 * @param projectID - Project ID
 * @param objectData - Object Data object
 * @returns ObjectDataType
 */
const createObjectData = async (
  tenantID: string,
  projectID: string,
  objectData: ObjectDataType,
): Promise<ObjectDataType> => {
  const response = await api.post(
    `/configuration/tenants/${tenantID}/projects/${projectID}/object_data_models`,
    objectData,
  );
  return response.data;
};

/**
 * Update object data
 * @param tenantID - Tenant ID
 * @param projectID - Project ID
 * @param objectDataID - Object Data ID
 * @param objectData - Object Data object
 * @returns ObjectDataType
 */
const updateObjectData = async (
  tenantID: string,
  projectID: string,
  objectDataID: string,
  objectData: ObjectDataType,
): Promise<ObjectDataType> => {
  const response = await api.put(
    `/configuration/tenants/${tenantID}/projects/${projectID}/object_data_models/${objectDataID}`,
    objectData,
  );
  return response.data;
};

/**
 * Delete object data
 * @param tenantID - Tenant ID
 * @param projectID - Project ID
 * @param objectDataID - Object Data ID
 * @returns void
 */
const deleteObjectData = async (
  tenantID: string,
  projectID: string,
  objectDataID: string,
): Promise<void> => {
  await api.delete(
    `/configuration/tenants/${tenantID}/projects/${projectID}/object_data_models/${objectDataID}`,
  );
};

export const objectDataService = {
  listObjectData,
  getObjectDataById,
  createObjectData,
  updateObjectData,
  deleteObjectData,
};
