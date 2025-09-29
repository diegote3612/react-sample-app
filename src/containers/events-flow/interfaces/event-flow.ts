import { Node as ReactFlowNode, Edge } from "@xyflow/react";
import {
  EventNodeType,
  EventEdgeType,
  EventType,
} from "@/services/interfaces/events";

export interface GeneralInfoForm {
  label: string;
  description?: string;
}

// Extender el tipo de React Flow para incluir los datos del backend
export interface FlowNode extends ReactFlowNode {
  data: {
    label: string;
    activity_id: string;
    description: string;
    [key: string]: any; // eslint-disable-line @typescript-eslint/no-explicit-any
  };
}

// Funciones de mapeo

/**
 * Convierte un nodo del backend (EventNodeType) a un nodo de React Flow
 */
export const mapBackendNodeToFlowNode = (
  backendNode: EventNodeType,
): FlowNode => {
  return {
    id: backendNode.id,
    type: backendNode.type,
    position: backendNode.position,
    data: {
      label: backendNode.data.label,
      activity_id: backendNode.data.activity_id,
      description: backendNode.data.description,
      // Agregar otros campos que necesites
    },
  };
};

/**
 * Convierte un nodo de React Flow a un nodo del backend (EventNodeType)
 */
export const mapFlowNodeToBackendNode = (flowNode: FlowNode): EventNodeType => {
  return {
    id: flowNode.id,
    type: flowNode.type || "default",
    position: flowNode.position,
    data: {
      activity_id: flowNode.data.activity_id || "default_activity",
      description: flowNode.data.description || "",
      label: flowNode.data.label || "",
    },
  };
};

/**
 * Convierte un edge del backend (EventEdgeType) a un edge de React Flow
 */
export const mapBackendEdgeToFlowEdge = (backendEdge: EventEdgeType): Edge => {
  return {
    id: backendEdge.id,
    source: backendEdge.source,
    sourceHandle: backendEdge.sourceHandle,
    target: backendEdge.target,
    targetHandle: backendEdge.targetHandle,
    // Agregar estilos por defecto si es necesario
    style: {
      strokeWidth: 1.5,
    },
  };
};

/**
 * Convierte un edge de React Flow a un edge del backend (EventEdgeType)
 */
export const mapFlowEdgeToBackendEdge = (flowEdge: Edge): EventEdgeType => {
  return {
    id: flowEdge.id,
    source: flowEdge.source || "",
    sourceHandle: flowEdge.sourceHandle || "",
    target: flowEdge.target || "",
    targetHandle: flowEdge.targetHandle || "",
  };
};

/**
 * Convierte los datos del backend a formato React Flow
 */
export const mapBackendToFlowData = (
  eventData: EventType,
): { nodes: FlowNode[]; edges: Edge[] } => {
  const nodes: FlowNode[] =
    eventData.nodes?.map(mapBackendNodeToFlowNode) || [];
  const edges: Edge[] = eventData.edges?.map(mapBackendEdgeToFlowEdge) || [];

  return { nodes, edges };
};

/**
 * Convierte los datos de React Flow a formato backend
 */
export const mapFlowToBackendData = (
  nodes: FlowNode[],
  edges: Edge[],
  eventData: EventType,
): EventType => {
  return {
    ...eventData,
    nodes: nodes.map(mapFlowNodeToBackendNode),
    edges: edges.map(mapFlowEdgeToBackendEdge),
  };
};
