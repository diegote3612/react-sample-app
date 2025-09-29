export interface ReportsResponseType {
  code: string;
  data: ReportType[];
  pagination: Pagination;
  error: boolean;
  message: string;
}

export interface ReportType {
  id: string;
  transaction_id: string;
  origin_product_number: string;
  destination_product_number: string;
  token: string;
  value: number;
  type: string;
  status: string;
  branch: string;
  date: string;
}

export interface Pagination {
  total_items: number;
  items_per_page: number;
  current_page: number;
  total_pages: number;
}
