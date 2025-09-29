export interface EventFlowsResponseType {
  data: EventFlow[];
  pagination: Pagination;
}

export interface EventFlow {
  id: string;
  name: string;
  icon: string;
  hook_type: string;
  description: string;
  status: string;
}

export interface Pagination {
  total_items: number;
  items_per_page: number;
  current_page: number;
  total_pages: number;
}
