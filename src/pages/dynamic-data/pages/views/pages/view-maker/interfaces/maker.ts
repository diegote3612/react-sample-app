import { ObjectDataTableType } from "@/services/interfaces/object-data";

export interface DroppedObjectField {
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

export interface DroppedObject {
  id: string;
  type: "object";
  originalObject: ObjectDataTableType;
  position: number;
  fields: DroppedObjectField[];
}

export interface DroppedTitle {
  id: string;
  type: "title";
  position: number;
  content: string;
}

export interface DroppedDescription {
  id: string;
  type: "description";
  position: number;
  content: string;
}

export interface DroppedSubmit {
  id: string;
  type: "submit";
  position: number;
  content: string;
}

export type DroppedItem =
  | DroppedObject
  | DroppedTitle
  | DroppedDescription
  | DroppedSubmit;

export interface FormData {
  id?: string;
  name: string;
  description?: string;
  components: Array<{
    id: string;
    type: "object" | "title" | "description" | "submit";
    position: number;
    content?: string;
    object_id?: string;
    object_name?: string;
    display_name?: string;
    fields?: DroppedObjectField[];
  }>;
  objects: {
    id: string;
    object_id: string;
    object_name: string;
    display_name: string;
    position: number;
    fields: DroppedObjectField[];
  }[];
}
