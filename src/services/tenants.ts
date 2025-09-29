import api from "./api";

import { TenantsResponseType, TenantType } from "./interfaces/tenants";

/**
 * List tenants
 * @param page - Page number
 * @param pageSize - Number of items per page
 * @returns TenantsResponseType
 */
const listTenants = async (
  page: number = 1,
  pageSize: number = 10,
): Promise<TenantsResponseType> => {
  const response = await api.get(
    `/configuration/tenants?page=${page}&page_size=${pageSize}`,
  );
  return response.data;
};

/**
 * Get tenant by ID
 * @param id - Tenant ID
 * @returns TenantType
 */
const getTenantById = async (id: string): Promise<TenantType> => {
  const response = await api.get(`/configuration/tenants/${id}`);
  return response.data;
};

/**
 * Create tenant
 * @param tenant - Tenant object
 * @returns TenantType
 */
const createTenant = async (tenant: TenantType): Promise<TenantType> => {
  const response = await api.post("/configuration/tenants", tenant);
  return response.data;
};

/**
 * Update tenant
 * @param id - Tenant ID
 * @param tenant - Tenant object
 * @returns TenantType
 */
const updateTenant = async (
  id: string,
  tenant: TenantType,
): Promise<TenantType> => {
  const response = await api.put(`/configuration/tenants/${id}`, tenant);
  return response.data;
};

/**
 * Delete tenant
 * @param id - Tenant ID
 * @returns void
 */
const deleteTenant = async (id: string): Promise<void> => {
  await api.delete(`/configuration/tenants/${id}`);
};

export const tenantsService = {
  listTenants,
  getTenantById,
  createTenant,
  updateTenant,
  deleteTenant,
};
