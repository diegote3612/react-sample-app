export interface EventTypesResponseType {
  data: EventType[];
  pagination: Pagination;
}

export interface EventType {
  _id: string;
  name: string;
  icon: string;
  hook_type: string;
  event_type: string;
  description: string;
  status: string;
  vent_type: string;
  hook_id: string;
  project_id: string;
}

export interface Pagination {
  total_items: number;
  items_per_page: number;
  current_page: number;
  total_pages: number;
}
