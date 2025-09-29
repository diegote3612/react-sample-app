export interface ActivitiesResponseType {
  data: ActivityType[];
  pagination: Pagination;
}

export interface ActivityType {
  _id?: string;
  name: string;
  function: string;
  activity_type: string;
  description: string;
  parameters?: ParametersType[];
}

export interface ParametersType {
  id?: string;
  name: string;
  description: string;
  parameter_type: string;
  label: string;
  list: string;
  enable: boolean;
}

export interface Pagination {
  total_items: number;
  items_per_page: number;
  current_page: number;
  total_pages: number;
}
