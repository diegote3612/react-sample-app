import { FilterField } from "../interfaces/reports";

export const MOCK_FIELDS: FilterField[] = [
  { value: "name", label: "Name", type: "string" },
  { value: "age", label: "Age", type: "number" },
  { value: "email", label: "Email", type: "string" },
  { value: "isActive", label: "Is Active", type: "boolean" },
  { value: "createdAt", label: "Created At", type: "date" },
  { value: "tags", label: "Tags", type: "array" },
  { value: "salary", label: "Salary", type: "number" },
  { value: "department", label: "Department", type: "string" },
];
