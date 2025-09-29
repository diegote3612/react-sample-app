import { Edge as ReactFlowEdge, Node as ReactFlowNode } from "@xyflow/react";

export interface Edge extends ReactFlowEdge {
  relationType?: string;
}

export interface Node extends ReactFlowNode {
  type: string;
  data: {
    name: string;
    display_name: string;
    label: string;
    columns: Column[];
    events?: string[];
  };
  measured?: {
    width: number;
    height: number;
  };
}

// Column structure
export interface Column {
  id: string;
  name: string;
  display_name: string;
  hide_column?: boolean;
  data_type: string;
  is_primary_key?: boolean;
  is_foreign_key?: boolean;
  length?: string;
}

// Table structure used in mockTables
export interface Table {
  id: string;
  name: string;
  display_name: string;
  columns: Column[];
  position: {
    x: number;
    y: number;
  };
}

// Edge structure used in mockEdges
export interface TableEdge extends ReactFlowEdge {
  relationType: "one-to-one" | "one-to-many" | "many-to-one" | "many-to-many";
}

export interface Step {
  id: string;
  title: string;
}

export interface GeneralFormDataType {
  name: string;
  display_name: string;
  columns: Column[];
}
