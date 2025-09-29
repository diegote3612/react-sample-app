export interface GroupViewsResponseType {
  code: string;
  data: GroupViewType[];
  pagination?: Pagination;
  error: boolean;
  message: string;
}

export interface GroupViewType {
  _id?: string;
  name: string;
  description: string;
  project_id: string;
  views?: ViewType[];
}

export interface Pagination {
  total_items: number;
  items_per_page: number;
  current_page: number;
  total_pages: number;
}

export interface ViewType {
  _id?: string;
  name: string;
  description: string;
  project_id: string;
}
