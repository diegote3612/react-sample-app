import { ColumnDef } from "@tanstack/react-table";

import ln_en, { Language } from "./dictionary/language_en";
import ln_es from "./dictionary/language_es";
import { ReportType } from "@/services/interfaces/reports";
import { FilterOperator } from "../interfaces/reports";

/**
 * Returns the dictionary structure according to the current language
 * @param language - The language to use
 * @returns The dictionary of the app
 */
export const getDictionary = (language: string) => {
  switch (language) {
    case "es":
      return ln_es;
    case "en":
      return ln_en;
    default:
      return ln_es;
  }
};

/**
 * Returns the columns for the reports table
 * @param dictionary - The dictionary to use
 * @returns The columns for the reports table
 */
export const getReportsTableColumns = (
  dictionary: Language,
): ColumnDef<ReportType>[] => [
  {
    accessorKey: "transaction_id",
    header: dictionary.reportsTable.columns.transaction_id,
  },
  {
    accessorKey: "origin_product_number",
    header: dictionary.reportsTable.columns.origin_product_number,
  },
  {
    accessorKey: "destination_product_number",
    header: dictionary.reportsTable.columns.destination_product_number,
  },
  {
    accessorKey: "token",
    header: dictionary.reportsTable.columns.token,
  },
  {
    accessorKey: "value",
    header: dictionary.reportsTable.columns.value,
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("value"));
      const formatted = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(amount);
      return formatted;
    },
  },
  {
    accessorKey: "type",
    header: dictionary.reportsTable.columns.type,
  },
  {
    accessorKey: "status",
    header: dictionary.reportsTable.columns.status,
    cell: ({ row }) => {
      const status = row.getValue("status") as string;
      const statusClasses = {
        active: "bg-green-100 text-green-800",
        inactive: "bg-red-100 text-red-800",
        pending: "bg-yellow-100 text-yellow-800",
      };
      return (
        <span
          className={`px-2 py-1 rounded-full text-xs font-medium ${
            statusClasses[status.toLowerCase() as keyof typeof statusClasses] ||
            "bg-gray-100 text-gray-800"
          }`}
        >
          {status}
        </span>
      );
    },
  },
  {
    accessorKey: "branch",
    header: dictionary.reportsTable.columns.branch,
  },
  {
    accessorKey: "date",
    header: dictionary.reportsTable.columns.date,
    cell: ({ row }) => {
      const date = new Date(row.getValue("date"));
      return date.toLocaleDateString();
    },
  },
];

export const getOperatorsByFieldType = (
  fieldType: string,
): { value: FilterOperator; label: string }[] => {
  const baseOperators = [
    { value: "eq" as FilterOperator, label: "Equals" },
    { value: "neq" as FilterOperator, label: "Not Equals" },
  ];

  switch (fieldType) {
    case "string":
      return [
        ...baseOperators,
        { value: "contains", label: "Contains" },
        { value: "not_contains", label: "Does not contain" },
        { value: "starts_with", label: "Starts with" },
        { value: "ends_with", label: "Ends with" },
        { value: "is_null", label: "Is null" },
        { value: "not_null", label: "Is not null" },
      ];
    case "number":
    case "date":
      return [
        ...baseOperators,
        { value: "gt", label: "Greater than" },
        { value: "gte", label: "Greater than or equal" },
        { value: "lt", label: "Less than" },
        { value: "lte", label: "Less than or equal" },
        { value: "is_null", label: "Is null" },
        { value: "not_null", label: "Is not null" },
      ];
    case "boolean":
      return [
        { value: "is_true", label: "Is true" },
        { value: "is_false", label: "Is false" },
        { value: "is_null", label: "Is null" },
        { value: "not_null", label: "Is not null" },
      ];
    case "array":
      return [
        { value: "in", label: "Contains any" },
        { value: "not_in", label: "Does not contain" },
        { value: "is_null", label: "Is null" },
        { value: "not_null", label: "Is not null" },
      ];
    default:
      return baseOperators;
  }
};
