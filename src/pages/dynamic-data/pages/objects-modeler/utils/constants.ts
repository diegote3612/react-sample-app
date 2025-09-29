import { Edge } from "../interfaces/objectModeler";

export const mockEdges: Edge[] = [
  {
    id: "xy-edge__users-tableid-handle-right-posts-tableuser_id-handle-left",
    source: "users-table",
    sourceHandle: "id-handle-right",
    target: "posts-table",
    targetHandle: "user_id-handle-left",
    relationType: "one-to-many",
  },
  {
    id: "follows_following",
    source: "follows-table",
    sourceHandle: "following_user_id-handle-right",
    target: "users-table",
    targetHandle: "id-handle-left",
    relationType: "many-to-one",
  },
  {
    id: "follows_followed",
    source: "follows-table",
    sourceHandle: "followed_user_id-handle-right",
    target: "users-table",
    targetHandle: "id-handle-left",
    relationType: "many-to-one",
  },
];

export const STEPS_IDS = {
  GENERAL: "general",
  EVENTS: "events",
};

export const columnDataTypes = [
  {
    id: "integer",
    label: "Integer",
    hasLengthOrPrecision: false,
  },
  {
    id: "smallint",
    label: "Smallint",
    hasLengthOrPrecision: false,
  },
  {
    id: "bigint",
    label: "Bigint",
    hasLengthOrPrecision: false,
  },
  {
    id: "decimal",
    label: "Decimal",
    hasLengthOrPrecision: true,
  },
  {
    id: "numeric",
    label: "Numeric",
    hasLengthOrPrecision: true,
  },
  {
    id: "float",
    label: "Float",
    hasLengthOrPrecision: true,
  },
  {
    id: "real",
    label: "Real",
    hasLengthOrPrecision: false,
  },
  {
    id: "double_precision",
    label: "Double precision",
    hasLengthOrPrecision: false,
  },
  {
    id: "char",
    label: "Char",
    hasLengthOrPrecision: true,
  },
  {
    id: "combo_box",
    label: "Combo Box",
    hasLengthOrPrecision: false,
  },
  {
    id: "varchar",
    label: "Varchar",
    hasLengthOrPrecision: true,
  },
  {
    id: "text",
    label: "Text",
    hasLengthOrPrecision: false,
  },
  {
    id: "textarea",
    label: "Textarea",
    hasLengthOrPrecision: false,
  },
  {
    id: "boolean",
    label: "Boolean",
    hasLengthOrPrecision: false,
  },
  {
    id: "date",
    label: "Date",
    hasLengthOrPrecision: false,
  },
  {
    id: "time",
    label: "Time",
    hasLengthOrPrecision: false,
  },
  {
    id: "timestamp",
    label: "Timestamp",
    hasLengthOrPrecision: true,
  },
  {
    id: "timestamptz",
    label: "Timestamptz",
    hasLengthOrPrecision: true,
  },
  {
    id: "interval",
    label: "Interval",
    hasLengthOrPrecision: true,
  },
  {
    id: "binary",
    label: "Binary",
    hasLengthOrPrecision: true,
  },
  {
    id: "varbinary",
    label: "Varbinary",
    hasLengthOrPrecision: true,
  },
  {
    id: "blob",
    label: "Blob",
    hasLengthOrPrecision: false,
  },
  {
    id: "json",
    label: "Json",
    hasLengthOrPrecision: false,
  },
  {
    id: "jsonb",
    label: "Jsonb",
    hasLengthOrPrecision: false,
  },
  {
    id: "uuid",
    label: "Uuid",
    hasLengthOrPrecision: false,
  },
  {
    id: "enum",
    label: "Enum",
    hasLengthOrPrecision: false,
  },
  {
    id: "array",
    label: "Array",
    hasLengthOrPrecision: false,
  },
  {
    id: "money",
    label: "Money",
    hasLengthOrPrecision: false,
  },
  {
    id: "serial",
    label: "Serial",
    hasLengthOrPrecision: false,
  },
  {
    id: "bigserial",
    label: "Bigserial",
    hasLengthOrPrecision: false,
  },
  {
    id: "bit",
    label: "Bit",
    hasLengthOrPrecision: true,
  },
  {
    id: "varbit",
    label: "Varbit",
    hasLengthOrPrecision: true,
  },
  {
    id: "cidr",
    label: "Cidr",
    hasLengthOrPrecision: false,
  },
  {
    id: "inet",
    label: "Inet",
    hasLengthOrPrecision: false,
  },
  {
    id: "macaddr",
    label: "Macaddr",
    hasLengthOrPrecision: false,
  },
  {
    id: "xml",
    label: "Xml",
    hasLengthOrPrecision: false,
  },
];
