export type ComparisonOperator = "eq" | "neq" | "gt" | "gte" | "lt" | "lte";
export type TextOperator =
  | "contains"
  | "not_contains"
  | "starts_with"
  | "ends_with";
export type ArrayOperator = "in" | "not_in";
export type BooleanOperator = "is_true" | "is_false";
export type NullOperator = "is_null" | "not_null";

export type FilterOperator =
  | ComparisonOperator
  | TextOperator
  | ArrayOperator
  | BooleanOperator
  | NullOperator;

export type LogicalOperator = "AND" | "OR";

export interface FilterCondition {
  id: string;
  field: string;
  operator: FilterOperator;
  value: any; // eslint-disable-line @typescript-eslint/no-explicit-any
}

export interface FilterField {
  value: string;
  label: string;
  type: "string" | "number" | "boolean" | "date" | "array";
}
