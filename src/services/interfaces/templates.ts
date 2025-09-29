export interface TemplatesResponseType {
  data: TemplateType[];
  pagination: Pagination;
}

export interface TemplateType {
  id: string;
  name: string;
  import_config: string;
  description: string;
}

export interface Pagination {
  total_items: number;
  items_per_page: number;
  current_page: number;
  total_pages: number;
}
