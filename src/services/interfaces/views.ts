export interface ViewsResponseType {
  code: string;
  data: ViewType[];
  pagination?: Pagination;
  error: boolean;
  message: string;
}

export interface ViewType {
  _id?: string;
  name: string;
  description: string;
  project_id: string;
  components?: Component[];
  objects?: Object[];
  hide_show_cards: boolean;
}

export interface Pagination {
  total_items: number;
  items_per_page: number;
  current_page: number;
  total_pages: number;
}

export interface Component {
  id: string;
  type: string;
  position: number;
  content?: string;
  fields?: Field[];
  object_name?: string;
  display_name?: string;
}

export interface Object {
  id: string;
  object_id: string;
  object_name: string;
  display_name: string;
  position: number;
  fields: Field[];
}

export interface Field {
  id: string;
  column_id: string;
  field_name: string;
  display_name: string;
  field_type: string;
  is_required: boolean;
  is_primary_key: boolean;
  position: number;
  length: string;
}
