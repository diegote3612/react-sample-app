import { useCallback, useEffect, useState, useMemo } from "react";
import { v4 as uuidv4 } from "uuid";
import {
  applyEdgeChanges,
  applyNodeChanges,
  Connection,
  Edge,
  EdgeChange,
  NodeChange,
  useReactFlow,
} from "@xyflow/react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { isEqual, some } from "lodash";

import { eventsService } from "@/services/events";
import { getDictionary } from "../utils/functions";
import { showToast } from "@/utils/functions/toastify";
import { useAuthStore } from "@/store/authStore";
import { useUiStore } from "@/store/uiStore";

import { NODE_TYPES, START_NODE } from "../utils/constants";
import { EventType } from "@/services/interfaces/events";
import {
  FlowNode,
  GeneralInfoForm,
  mapBackendToFlowData,
  mapFlowToBackendData,
} from "../interfaces/event-flow";

interface Props {
  eventFlowId?: string;
}

const useEventFlow = ({ eventFlowId }: Props) => {
  const { screenToFlowPosition } = useReactFlow();
  const [dragNodeType, setDragNodeType] = useState("");
  const queryClient = useQueryClient();

  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);

  const selectedTenant = useAuthStore((state) => state.selectedTenant);
  const selectedProject = useAuthStore((state) => state.selectedProject);

  const { isLoading: loadingEventFlow, data: eventFlowData } = useQuery({
    queryKey: ["eventFlow", eventFlowId],
    queryFn: () =>
      eventsService.getEventById(
        selectedTenant?.id ?? "",
        selectedProject?.id ?? "",
        eventFlowId!,
      ),
    enabled: !!eventFlowId,
  });

  const ensureStartNode = useCallback((nodes: FlowNode[]): FlowNode[] => {
    const hasStartNode = nodes.some(
      (node) => node.type === NODE_TYPES.START_NODE,
    );

    if (!hasStartNode) {
      return [START_NODE as FlowNode, ...nodes];
    }

    return nodes;
  }, []);

  const getInitialFlowData = () => {
    if (eventFlowData) {
      const flowData = mapBackendToFlowData(eventFlowData);

      return {
        nodes: ensureStartNode(flowData.nodes),
        edges: flowData.edges,
      };
    }

    return {
      nodes: [START_NODE as FlowNode],
      edges: [] as Edge[],
    };
  };

  const initialFlowData = getInitialFlowData();

  const [nodes, setNodes] = useState<FlowNode[]>(initialFlowData.nodes);
  const [edges, setEdges] = useState<Edge[]>(initialFlowData.edges);

  const [nodesCopy, setNodesCopy] = useState<FlowNode[]>(initialFlowData.nodes);
  const [edgesCopy, setEdgesCopy] = useState<Edge[]>(initialFlowData.edges);

  const [pendingNodeUpdates, setPendingNodeUpdates] = useState<
    Record<string, Partial<GeneralInfoForm>>
  >({});

  const [openActionSheet, setOpenActionSheet] = useState(false);
  const [openRuleSheet, setOpenRuleSheet] = useState(false);
  const [selectedNode, setSelectedNode] = useState<FlowNode | null>(null);

  const [showDeleteNodeModal, setShowDeleteNodeModal] = useState(false);
  const [confirmDeleteNode, setConfirmDeleteNode] = useState(false);
  const [showDeleteEdgeModal, setShowDeleteEdgeModal] = useState(false);
  const [confirmDeleteEdge, setConfirmDeleteEdge] = useState(false);
  const [elementsToDelete, setElementsToDelete] = useState<{
    nodes: FlowNode[];
    edges: Edge[];
  } | null>(null);

  const generalInfoFormSchema = z.object({
    label: z.string().nonempty("Label is required"),
    description: z.string().optional(),
  });

  const generalInfoActionForm = useForm<GeneralInfoForm>({
    resolver: zodResolver(generalInfoFormSchema),
    defaultValues: {
      label: "",
      description: "",
    },
  });

  const generalInfoRuleForm = useForm<GeneralInfoForm>({
    resolver: zodResolver(generalInfoFormSchema),
    defaultValues: {
      label: "",
      description: "",
    },
  });

  const updateEventFlowMutation = useMutation({
    mutationFn: (data: EventType) =>
      eventsService.updateEvent(
        selectedTenant?.id ?? "",
        selectedProject?.id ?? "",
        eventFlowId!,
        data,
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["eventFlow"] });
      showToast("success", dictionary.toast.createEvent.success);
      setPendingNodeUpdates({});
      setNodesCopy([...nodes]);
      setEdgesCopy([...edges]);
    },
    onError: (error) => {
      console.error("Error updating event flow:", error);
      showToast("error", dictionary.toast.createEvent.error);
    },
  });

  /**
   * Actualiza un nodo en memoria sin hacer llamada a la API
   */
  const handleNodeUpdate = useCallback(
    (nodeId: string, data: Partial<GeneralInfoForm>) => {
      setNodes((currentNodes) =>
        currentNodes.map((node) =>
          node.id === nodeId
            ? {
                ...node,
                data: {
                  ...node.data,
                  ...data,
                },
              }
            : node,
        ),
      );

      setPendingNodeUpdates((prev) => ({
        ...prev,
        [nodeId]: {
          ...prev[nodeId],
          ...data,
        },
      }));

      const nodeType = nodes.find((n) => n.id === nodeId)?.type;
      if (nodeType === NODE_TYPES.ACTION_NODE) {
        setOpenActionSheet(false);
      } else if (nodeType === NODE_TYPES.RULE_NODE) {
        setOpenRuleSheet(false);
      }
    },
    [nodes],
  );

  /**
   * Handles the submission of the action general info form
   */
  const handleSubmitActionGeneralInfo = useCallback(
    (data: GeneralInfoForm) => {
      if (!selectedNode) return;
      handleNodeUpdate(selectedNode.id, data);
    },
    [selectedNode, handleNodeUpdate],
  );

  /**
   * Handles the submission of the rule general info form
   */
  const handleSubmitRuleGeneralInfo = useCallback(
    (data: GeneralInfoForm) => {
      if (!selectedNode) return;
      handleNodeUpdate(selectedNode.id, data);
    },
    [selectedNode, handleNodeUpdate],
  );

  /**
   * Guarda todos los cambios pendientes en la base de datos
   */
  const handleSaveEventFlow = useCallback(() => {
    if (!eventFlowData) return;

    // Aplicar todos los cambios pendientes a los nodos
    const updatedNodes = nodes.map((node) => {
      const pendingUpdate = pendingNodeUpdates[node.id];
      if (pendingUpdate) {
        return {
          ...node,
          data: {
            ...node.data,
            ...pendingUpdate,
          },
        };
      }
      return node;
    });

    const eventFlowBody = mapFlowToBackendData(
      updatedNodes,
      edges,
      eventFlowData,
    );

    updateEventFlowMutation.mutate(eventFlowBody);
  }, [
    eventFlowData,
    nodes,
    edges,
    pendingNodeUpdates,
    updateEventFlowMutation,
  ]);

  const hasChanges = useMemo(() => {
    const hasNodeDataChanges = Object.keys(pendingNodeUpdates).length > 0;
    const hasPositionChanges =
      nodes.length !== nodesCopy.length ||
      edges.length !== edgesCopy.length ||
      some(nodes, (node, idx) => !isEqual(node, nodesCopy[idx])) ||
      some(edges, (edge, idx) => !isEqual(edge, edgesCopy[idx]));

    return hasNodeDataChanges || hasPositionChanges;
  }, [pendingNodeUpdates, nodes, edges, nodesCopy, edgesCopy]);

  /**
   * Handles changes to node properties in the flow diagram
   */
  const onNodesChange = useCallback(
    (changes: NodeChange<FlowNode>[]) => {
      const filteredChanges = changes.filter((change) => {
        if (change.type === "remove") {
          const nodeToRemove = nodes.find((node) => node.id === change.id);
          return nodeToRemove?.type !== NODE_TYPES.START_NODE;
        }
        return true;
      });

      setNodes((nds) => {
        const updatedNodes = applyNodeChanges(filteredChanges, nds);
        return ensureStartNode(updatedNodes);
      });
    },
    [nodes, ensureStartNode],
  );

  /**
   * Handles changes to edge properties in the flow diagram
   */
  const onEdgesChange = useCallback((changes: EdgeChange<Edge>[]) => {
    setEdges((eds) => {
      const updatedEdges = applyEdgeChanges(changes, eds);
      changes.forEach((change) => {
        if (change.type === "select") {
          const edgeId = change.id;
          const edgeIndex = updatedEdges.findIndex((e) => e.id === edgeId);
          if (edgeIndex !== -1) {
            updatedEdges[edgeIndex] = {
              ...updatedEdges[edgeIndex],
              style: {
                ...updatedEdges[edgeIndex].style,
                stroke: change.selected ? "var(--primary)" : undefined,
                strokeWidth: 1.5,
              },
            };
          }
        }
      });
      return updatedEdges;
    });
  }, []);

  /**
   * Creates a new edge connection between nodes
   */
  const onConnect = useCallback((params: Connection) => {
    setEdges((eds) => [
      ...eds,
      {
        id: uuidv4(),
        source: params.source!,
        sourceHandle: params.sourceHandle,
        target: params.target!,
        targetHandle: params.targetHandle,
        selected: true,
        style: {
          strokeWidth: 1.5,
          stroke: "var(--primary)",
        },
      },
    ]);
  }, []);

  /**
   * Handles the drag over event
   */
  const onDragOver = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  /**
   * Handles the dropping of a new node in the flow diagram
   */
  const onDrop = useCallback(
    (event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode: FlowNode = {
        id: uuidv4(),
        type: dragNodeType,
        position,
        data: {
          label: dragNodeType,
          activity_id: `activity_${uuidv4()}`,
          description: `New ${dragNodeType} node`,
        },
      };

      setNodes((nds) => {
        const nodesWithStart = ensureStartNode(nds);
        return [...nodesWithStart, newNode];
      });
      setSelectedNode(newNode);

      if (dragNodeType === NODE_TYPES.ACTION_NODE) {
        setOpenActionSheet(true);
      } else if (dragNodeType === NODE_TYPES.RULE_NODE) {
        setOpenRuleSheet(true);
      }
    },
    [screenToFlowPosition, dragNodeType, ensureStartNode],
  );

  /**
   * Handles the deletion of nodes and edges in the flow diagram
   */
  const onBeforeDelete = useCallback(
    async (elementsToBeDeleted: { nodes: FlowNode[]; edges: Edge[] }) => {
      const hasStartNode = elementsToBeDeleted.nodes.some(
        (node) => node.type === NODE_TYPES.START_NODE,
      );

      if (hasStartNode) {
        showToast("warning", "No se puede eliminar el nodo de inicio");
        return false;
      }

      if (elementsToBeDeleted.nodes.length) {
        setSelectedNode(elementsToBeDeleted.nodes[0]);
        setElementsToDelete(elementsToBeDeleted);
        setShowDeleteNodeModal(true);
        return false;
      }
      if (elementsToBeDeleted.edges.length) {
        setElementsToDelete(elementsToBeDeleted);
        setShowDeleteEdgeModal(true);
        return false;
      }
      return true;
    },
    [],
  );

  /**
   * Handles the double-click event on a node
   */
  const onNodeDoubleClick = useCallback(
    (_event: React.MouseEvent, node: FlowNode) => {
      if (node) {
        setSelectedNode({
          ...node,
          data: {
            ...node.data,
          },
        });
        if (node.type === NODE_TYPES.ACTION_NODE) {
          setOpenActionSheet(true);
        } else if (node.type === NODE_TYPES.RULE_NODE) {
          setOpenRuleSheet(true);
        }
        // No abrir sheet para el nodo de inicio ya que no es editable
      }
    },
    [setSelectedNode, setOpenActionSheet, setOpenRuleSheet],
  );

  /**
   * Handles the confirmation of node deletion
   */
  const handleConfirmDelete = useCallback(() => {
    if (!elementsToDelete) return;

    if (elementsToDelete.nodes.length) {
      // Remover también los cambios pendientes de los nodos eliminados
      const deletedNodeIds = elementsToDelete.nodes.map((node) => node.id);
      setPendingNodeUpdates((prev) => {
        const updated = { ...prev };
        deletedNodeIds.forEach((id) => delete updated[id]);
        return updated;
      });

      setNodes((nds) => {
        const filteredNodes = nds.filter(
          (node) => !elementsToDelete.nodes.find((n) => n.id === node.id),
        );
        return ensureStartNode(filteredNodes);
      });
    }

    if (elementsToDelete.edges.length) {
      setEdges((eds) =>
        eds.filter(
          (edge) => !elementsToDelete.edges.find((e) => e.id === edge.id),
        ),
      );
    }
    setElementsToDelete(null);
    setShowDeleteNodeModal(false);
    setShowDeleteEdgeModal(false);
  }, [elementsToDelete, ensureStartNode]);

  useEffect(() => {
    if (selectedNode?.type === NODE_TYPES.ACTION_NODE) {
      // Usar los datos actualizados en memoria si existen
      const pendingData = pendingNodeUpdates[selectedNode.id];
      const nodeData = pendingData
        ? { ...selectedNode.data, ...pendingData }
        : selectedNode.data;

      generalInfoActionForm.reset({
        label: nodeData.label || "",
        description: nodeData.description || "",
      });
    } else if (selectedNode?.type === NODE_TYPES.RULE_NODE) {
      const pendingData = pendingNodeUpdates[selectedNode.id];
      const nodeData = pendingData
        ? { ...selectedNode.data, ...pendingData }
        : selectedNode.data;

      generalInfoRuleForm.reset({
        label: nodeData.label || "",
        description: nodeData.description || "",
      });
    }
  }, [
    selectedNode,
    pendingNodeUpdates,
    generalInfoActionForm,
    generalInfoRuleForm,
  ]);

  useEffect(() => {
    if (eventFlowData) {
      const flowData = mapBackendToFlowData(eventFlowData);

      const nodesWithStart = ensureStartNode(flowData.nodes);

      setNodes(nodesWithStart);
      setEdges(flowData.edges);
      setNodesCopy(nodesWithStart);
      setEdgesCopy(flowData.edges);

      setPendingNodeUpdates({});
    }
  }, [eventFlowData, ensureStartNode]);

  useEffect(() => {
    if (!eventFlowId && nodes.length === 0) {
      setNodes([START_NODE as FlowNode]);
      setNodesCopy([START_NODE as FlowNode]);
    }
  }, [eventFlowId, nodes.length]);

  return {
    /* States */
    nodes,
    edges,
    nodesCopy,
    edgesCopy,
    loadingEventFlow,
    showDeleteNodeModal,
    confirmDeleteNode,
    showDeleteEdgeModal,
    confirmDeleteEdge,
    dragNodeType,
    elementsToDelete,
    openActionSheet,
    selectedNode,
    openRuleSheet,
    generalInfoActionForm,
    generalInfoRuleForm,
    hasChanges,
    loadingSaveFlow: updateEventFlowMutation.isPending,

    /* Functions States */
    setDragNodeType,
    setShowDeleteNodeModal,
    setConfirmDeleteNode,
    setShowDeleteEdgeModal,
    setConfirmDeleteEdge,
    setElementsToDelete,
    setOpenActionSheet,
    setOpenRuleSheet,

    /* Functions */
    onNodesChange,
    onEdgesChange,
    onDragOver,
    onDrop,
    onConnect,
    onBeforeDelete,
    handleConfirmDelete,
    handleSaveEventFlow,
    onNodeDoubleClick,
    handleSubmitActionGeneralInfo,
    handleSubmitRuleGeneralInfo,
    handleNodeUpdate,
  };
};

export default useEventFlow;
