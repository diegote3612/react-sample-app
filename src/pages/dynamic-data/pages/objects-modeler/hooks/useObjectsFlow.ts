import { useCallback, useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { useQuery } from "@tanstack/react-query";
import {
  applyEdgeChanges,
  applyNodeChanges,
  Connection,
  EdgeChange,
  NodeChange,
  useReactFlow,
} from "@xyflow/react";

import useGeneralStep from "./useGeneralStep";
import { useAuthStore } from "@/store/authStore";
import { objectDataService } from "@/services/object-data";
import {
  getMarkerType,
  transformDataToEdges,
  transformTablesToNodes,
} from "../utils/functions";

import { Edge, Node } from "../interfaces/objectModeler";

interface Props {
  setShowCreateObject: (show: boolean) => void;
}

const useObjectsFlow = ({ setShowCreateObject }: Props) => {
  const selectedTenant = useAuthStore((state) => state.selectedTenant);
  const selectedProject = useAuthStore((state) => state.selectedProject);

  const { isLoading: loadingObjectDataModel, data: objectDataModel } = useQuery(
    {
      queryKey: ["object-data-model"],
      queryFn: () =>
        objectDataService.listObjectData(
          selectedTenant?.id || "",
          selectedProject?.id || "",
        ),
    },
  );

  const initialNodes: Node[] = transformTablesToNodes(
    (objectDataModel?.data && objectDataModel.data[0]?.tables) || [],
  );
  const initialEdges: Edge[] = transformDataToEdges(
    (objectDataModel?.data && objectDataModel.data[0]?.edges) || [],
  );

  /* React flow core states */
  const [nodes, setNodes] = useState<Node[]>(initialNodes);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [edges, setEdges] = useState(initialEdges);

  const [nodesCopy, setNodesCopy] = useState<Node[]>(initialNodes);
  const [edgesCopy, setEdgesCopy] = useState<Edge[]>(initialEdges);

  /* Delete states */
  const [showDeleteNodeModal, setShowDeleteNodeModal] = useState(false);
  const [confirmDeleteNode, setConfirmDeleteNode] = useState(false);
  const [showDeleteEdgeModal, setShowDeleteEdgeModal] = useState(false);
  const [confirmDeleteEdge, setConfirmDeleteEdge] = useState(false);
  const [elementsToDelete, setElementsToDelete] = useState<{
    nodes: Node[];
    edges: Edge[];
  } | null>(null);

  const { screenToFlowPosition } = useReactFlow();

  const { generalForm, handleSubmitGeneralForm } = useGeneralStep({
    nodes,
    selectedNode,
    setNodes,
  });

  /**
   * Handles changes to node properties in the flow diagram
   * @param changes - Array of node change objects describing the modifications to apply
   * @returns A state setter function that updates the nodes state with the applied changes
   */
  const onNodesChange = useCallback((changes: NodeChange<Node>[]) => {
    return setNodes((nds) => {
      const updatedNodes = applyNodeChanges(changes, nds);
      return updatedNodes;
    });
  }, []);

  /**
   * Handles changes to edge properties in the flow diagram
   * @param changes - Array of edge change objects describing the modifications to apply
   * @returns A state setter function that updates the edges state with the applied changes
   */
  const onEdgesChange = useCallback((changes: EdgeChange<Edge>[]) => {
    return setEdges((eds) => {
      const updatedEdges = applyEdgeChanges(changes, eds);

      // Check for selection changes
      changes.forEach((change) => {
        if (change.type === "select") {
          const edgeId = change.id;
          const edgeIndex = updatedEdges.findIndex((e) => e.id === edgeId);

          if (edgeIndex !== -1) {
            const edge = updatedEdges[edgeIndex];
            const isSelected = change.selected;

            // Update markers based on selection state
            const { markerStart, markerEnd } = getMarkerType(edge, isSelected);

            // Create a new edge object with updated markers
            updatedEdges[edgeIndex] = {
              ...edge,
              markerStart,
              markerEnd,
            };
          }
        }
      });

      return updatedEdges;
    });
  }, []);

  /**
   * Creates a new edge connection between nodes
   * @param params - Connection parameters containing source and target information
   * @returns A state setter function that adds the new edge to the existing edges
   */
  const onConnect = useCallback((params: Connection) => {
    return setEdges((eds) => {
      const newEdge: Edge = {
        id: `${params.source}-${params.sourceHandle}-${params.target}-${params.targetHandle}`,
        source: params.source,
        sourceHandle: params.sourceHandle,
        target: params.target,
        targetHandle: params.targetHandle,
        relationType: "one-to-one",
        selected: true,
        type: "edgeRelation",
        markerStart: "one-relation-marker-right-default",
        markerEnd: "one-relation-marker-left-default",
        style: {
          strokeWidth: 1.5,
        },
      };

      return [...eds, newEdge];
    });
  }, []);

  /**
   * Handles the deletion of nodes and edges in the flow diagram
   * @param elementsToBeDeleted - Object containing nodes and edges to be deleted
   * @returns A boolean indicating whether the deletion should proceed
   */
  const onBeforeDelete = useCallback(
    async (elementsToBeDeleted: { nodes: Node[]; edges: Edge[] }) => {
      if (elementsToBeDeleted.nodes.length) {
        setSelectedNode(elementsToBeDeleted.nodes[0]);
        setElementsToDelete(elementsToBeDeleted);
        setShowDeleteNodeModal(true);
        return false;
      }
      if (elementsToBeDeleted.edges.length) {
        setSelectedNode(elementsToBeDeleted.nodes[0]);
        setElementsToDelete(elementsToBeDeleted);
        setShowDeleteEdgeModal(true);
        return false;
      }
      return true;
    },
    [],
  );

  /**
   * Handles the confirmation of node deletion
   * @returns A state setter function that updates the nodes and edges state by removing the deleted elements
   */
  const handleConfirmDelete = useCallback(() => {
    if (!elementsToDelete) return;

    if (elementsToDelete.nodes.length) {
      setNodes((nds) =>
        nds.filter(
          (node) => !elementsToDelete.nodes.find((n) => n.id === node.id),
        ),
      );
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
  }, [elementsToDelete]);

  /**
   * Handles the confirmation of edge deletion
   * @returns A state setter function that updates the edges state by removing the deleted edges
   */
  const onDragOver = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  /**
   * Handles the dropping of a new node in the flow diagram
   * @param event - Drag event containing the position of the drop
   * @returns A state setter function that adds the new node to the existing nodes
   */
  const onDrop = useCallback(
    (event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      setShowCreateObject(true);

      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode: Node = {
        id: uuidv4(),
        type: "objectNode",
        position,
        data: {
          name: "",
          display_name: "new-object",
          label: "object",
          columns: [],
        },
      };

      generalForm.reset({
        name: "",
        display_name: "",
        columns: [],
      });

      setNodes((nds) => nds.concat(newNode));
      setSelectedNode(newNode);
    },
    [screenToFlowPosition, setNodes], // eslint-disable-line react-hooks/exhaustive-deps
  );

  /**
   * Handles the double-click event on a node
   * @param _event - Mouse event triggered by the double-click
   * @param node - The node that was double-clicked
   */
  const onNodeDoubleClick = useCallback(
    (_event: React.MouseEvent, node: Node) => {
      if (node) {
        setSelectedNode({
          ...node,
          data: {
            ...node.data,
            events:
              objectDataModel?.data?.[0]?.tables?.find(
                (table) => table.id === node.id,
              )?.events ?? [],
          },
        });
        generalForm.reset({
          name: node.data.name,
          display_name: node.data.display_name,
          columns: node.data.columns,
        });
        setShowCreateObject(true);
      }
    },
    [objectDataModel, generalForm, setShowCreateObject],
  );

  useEffect(() => {
    if (
      Array.isArray(objectDataModel?.data) &&
      objectDataModel.data.length > 0 &&
      objectDataModel.data[0]?.tables
    ) {
      const newNodes = transformTablesToNodes(
        objectDataModel.data[0].tables || [],
      );
      const newEdges = transformDataToEdges(
        objectDataModel.data[0].edges || [],
      );
      setNodes(newNodes);
      setNodesCopy(newNodes);
      setEdges(newEdges);
      setEdgesCopy(newEdges);
    }
  }, [objectDataModel]);

  return {
    /* States */
    nodes,
    edges,
    showDeleteNodeModal,
    confirmDeleteNode,
    showDeleteEdgeModal,
    confirmDeleteEdge,
    selectedNode,
    loadingObjectDataModel,
    objectDataModel,
    nodesCopy,
    edgesCopy,
    generalForm,

    /* Functions States */
    setNodes,
    setConfirmDeleteNode,
    setShowDeleteNodeModal,
    setConfirmDeleteEdge,
    setShowDeleteEdgeModal,
    setSelectedNode,

    /* Functions */
    onNodesChange,
    onEdgesChange,
    onConnect,
    onBeforeDelete,
    onDragOver,
    onDrop,
    onNodeDoubleClick,
    handleConfirmDelete,
    handleSubmitGeneralForm,
  };
};

export default useObjectsFlow;
