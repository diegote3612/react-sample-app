export interface EventsResponseType {
  code: string;
  data: EventType[];
  pagination?: Pagination;
  error: boolean;
  message: string;
}

export interface EventType {
  _id?: string;
  name: string;
  description: string;
  edges?: EventEdgeType[];
  event_type: string;
  hook_id: string;
  status: string;
  nodes?: EventNodeType[];
  project_id: string;
  timer?: EventTimerType;
  user_id?: string;
  version?: EventVersionType;
}

export interface EventEdgeType {
  id: string;
  source: string;
  sourceHandle: string;
  target: string;
  targetHandle: string;
}

export interface EventNodeType {
  data: {
    activity_id: string;
    description: string;
    label: string;
  };
  id: string;
  position: {
    x: number;
    y: number;
  };
  type?: string;
}

export interface EventTimerType {
  cron_expression: string;
}

export interface EventVersionType {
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
