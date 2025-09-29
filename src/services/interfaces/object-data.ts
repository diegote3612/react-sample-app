export interface ObjectDataResponseType {
  code: string;
  data: ObjectDataType[];
  error: boolean;
  message: string;
  pagination?: Pagination;
}

export interface ObjectDataType {
  id?: string;
  edges?: ObjectDataEdgeType[];
  project_id: string;
  tables?: ObjectDataTableType[];
  user_id: string;
  version?: ObjectDataVersionType;
}

export interface ObjectDataEdgeType {
  id: string;
  relationType: string;
  source: string;
  sourceHandle: string;
  target: string;
  targetHandle: string;
}

export interface ObjectDataTableType {
  id: string;
  name: string;
  display_name: string;
  columns: ObjectDataColumnType[];
  events?: string[];
  homologation_o1?: ObjectDataHomologationType[];
  position: {
    x: number;
    y: number;
  };
}

export interface ObjectDataColumnType {
  data_type: string;
  default?: string;
  display_name: string;
  id: string;
  is_foreign_key?: boolean;
  is_indexed?: boolean;
  is_primary_key?: boolean;
  hide_column?: boolean;
  length?: string;
  name: string;
  not_null?: boolean;
  position?: {
    x: number;
    y: number;
  };
  unique?: boolean;
}

export interface ObjectDataHomologationType {
  column: string;
  variable: string;
}

export interface ObjectDataVersionType {
  author: string;
  created_at: string;
  date_published: string;
  id: string;
  is_published: boolean;
  message: string;
  name: string;
  notes: string;
  tag_version: string;
  updated_at: string;
  user_published: string;
}

export interface Pagination {
  total_items: number;
  items_per_page: number;
  current_page: number;
  total_pages: number;
}
