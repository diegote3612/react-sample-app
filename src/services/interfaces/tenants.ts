export interface TenantsResponseType {
  code: string;
  data: TenantType[];
  pagination: Pagination;
  error: boolean;
  message: string;
}

export interface TenantType {
  id?: string;
  name?: string;
  description: string;
  display_name: string;
  user_id?: string;
  privileges?: {
    permissions: string[];
    role_grantee: string;
  }[];
}

export interface Pagination {
  total_items: number;
  items_per_page: number;
  current_page: number;
  total_pages: number;
}
