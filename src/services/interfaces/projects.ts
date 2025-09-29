export interface ProjectsResponseType {
  code: string;
  data: ProjectType[];
  pagination: Pagination;
  error: boolean;
  message: string;
}

export interface ProjectType {
  id?: string;
  name: string;
  created_at?: string;
  updated_at?: string;
  description: string;
  tenant_id?: string;
  user_id?: string;
}

export interface Pagination {
  total_items: number;
  items_per_page: number;
  current_page: number;
  total_pages: number;
}
