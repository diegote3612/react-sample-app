import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { getDictionary } from "../utils/functions";
import { objectDataService } from "@/services/object-data";
import { showToast } from "@/utils/functions/toastify";
import { useAuthStore } from "@/store/authStore";
import { useUiStore } from "@/store/uiStore";
import useEventsFlowStep from "./useEventsFlowStep";
import useObjectsFlow from "./useObjectsFlow";

import {
  ObjectDataTableType,
  ObjectDataType,
} from "@/services/interfaces/object-data";
import { EventType } from "@/services/interfaces/events";
import { Node } from "../interfaces/objectModeler";

const useObjectModeler = () => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);

  const queryClient = useQueryClient();
  const selectedTenant = useAuthStore((state) => state.selectedTenant);
  const selectedProject = useAuthStore((state) => state.selectedProject);

  /* Object management states */
  const [showCreateObject, setShowCreateObject] = useState(false);
  const steps = dictionary.objectManagement.steps;
  const [selectedStep, setSelectedStep] = useState(steps[0]);

  const { loadingEventFlows, eventFlowsData } = useEventsFlowStep();

  const {
    nodes,
    nodesCopy,
    edgesCopy,
    edges,
    showDeleteNodeModal,
    confirmDeleteNode,
    showDeleteEdgeModal,
    confirmDeleteEdge,
    selectedNode,
    loadingObjectDataModel,
    objectDataModel,
    generalForm,
    setNodes,
    setConfirmDeleteNode,
    setShowDeleteNodeModal,
    setConfirmDeleteEdge,
    setShowDeleteEdgeModal,
    setSelectedNode,
    onNodesChange,
    onEdgesChange,
    onConnect,
    onBeforeDelete,
    onDragOver,
    onDrop,
    onNodeDoubleClick,
    handleConfirmDelete,
    handleSubmitGeneralForm,
  } = useObjectsFlow({
    setShowCreateObject,
  });

  const saveObjectDataMutation = useMutation({
    mutationFn: (data: ObjectDataType) =>
      objectDataService.createObjectData(
        selectedTenant?.id ?? "",
        selectedProject?.id ?? "",
        data,
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["object-data-from-objects-modeler"],
      });
      queryClient.invalidateQueries({
        queryKey: ["object-data-model"],
      });
      showToast("success", dictionary.toast.createObjectDataModeler.success);
    },
    onError: () => {
      console.error("Error creating object data");
      showToast("error", dictionary.toast.createObjectDataModeler.error);
    },
  });

  const updateObjectDataMutation = useMutation({
    mutationFn: (data: ObjectDataType) =>
      objectDataService.updateObjectData(
        selectedTenant?.id ?? "",
        selectedProject?.id ?? "",
        objectDataModel?.data[0]?.id ?? "",
        data,
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["object-data-from-objects-modeler"],
      });
      queryClient.invalidateQueries({
        queryKey: ["object-data-model"],
      });
      showToast("success", dictionary.toast.updateObjectDataModeler.success);
    },
    onError: () => {
      console.error("Error updating object data");
      showToast("error", dictionary.toast.updateObjectDataModeler.error);
    },
  });

  const handleSaveObjectData = async (
    selectedFlows: EventType[],
    selectedNode: Node | null,
  ) => {
    const prevTables =
      Array.isArray(objectDataModel?.data) && objectDataModel.data.length > 0
        ? (objectDataModel.data[0]?.tables ?? [])
        : [];

    const tables: ObjectDataTableType[] = (() => {
      if (!selectedNode) return prevTables;

      const idx = prevTables.findIndex((t) => t.id === selectedNode.id);
      if (idx !== -1) {
        // Si existe, actualiza el nodo
        return prevTables.map((t, i) =>
          i === idx
            ? {
                id: t.id,
                name: generalForm.getValues().name,
                display_name: generalForm.getValues().display_name,
                columns: generalForm.getValues().columns,
                position: t.position,
                homologation_o1: t.homologation_o1,
                events: selectedFlows
                  .map((flow) => flow._id)
                  .filter((id): id is string => id !== undefined),
              }
            : t,
        );
      } else {
        // Si no existe, lo añade
        return [
          ...prevTables,
          {
            id: selectedNode.id,
            name: generalForm.getValues().name,
            display_name: generalForm.getValues().display_name,
            columns: generalForm.getValues().columns,
            position: selectedNode.position,
            events: selectedFlows
              .map((flow) => flow._id)
              .filter((id): id is string => id !== undefined),
          },
        ];
      }
    })();

    const objectBody: ObjectDataType = {
      project_id: selectedProject?.id || "",
      user_id: "user_id",
      tables,
      edges: edges.map((edge) => ({
        id: edge.id,
        relationType: edge?.relationType || "one-to-one",
        source: edge?.source || "",
        sourceHandle: edge?.sourceHandle || "",
        target: edge?.target || "",
        targetHandle: edge?.targetHandle || "",
      })),
    };

    if (!objectDataModel?.data?.length) {
      saveObjectDataMutation.mutate(objectBody);
      setShowCreateObject(false);
      setSelectedStep(steps[0]);
    } else {
      updateObjectDataMutation.mutate(objectBody);
      setShowCreateObject(false);
      setSelectedStep(steps[0]);
    }
  };

  /**
   * Function to handle saving graph changes
   * @description This function updates the object data model with the current nodes and edges.
   */
  const handleSaveGraphChanges = () => {
    if (!objectDataModel?.data?.length) return;

    const prevTables = objectDataModel.data[0]?.tables ?? [];

    const updatedTables = prevTables
      .filter((table) => nodes.some((n) => n.id === table.id))
      .map((table) => {
        const node = nodes.find((n) => n.id === table.id);
        return node ? { ...table, position: node.position } : table;
      });

    // Actualiza edges
    const objectBody: ObjectDataType = {
      ...objectDataModel.data[0],
      tables: updatedTables,
      edges: edges.map((edge) => ({
        id: edge.id,
        relationType: edge?.relationType || "one-to-one",
        source: edge?.source || "",
        sourceHandle: edge?.sourceHandle || "",
        target: edge?.target || "",
        targetHandle: edge?.targetHandle || "",
      })),
    };

    updateObjectDataMutation.mutate(objectBody);
  };

  return {
    /* States */
    nodes,
    nodesCopy,
    edges,
    edgesCopy,
    showDeleteNodeModal,
    confirmDeleteNode,
    showDeleteEdgeModal,
    confirmDeleteEdge,
    showCreateObject,
    selectedNode,
    generalForm,
    loadingEventFlows,
    eventFlowsData,
    loadingObjectDataModel,
    objectDataModel,
    selectedStep,
    steps,

    /* Setters */
    setConfirmDeleteNode,
    setShowDeleteNodeModal,
    setConfirmDeleteEdge,
    setShowDeleteEdgeModal,
    setShowCreateObject,
    setSelectedNode,
    setNodes,
    setSelectedStep,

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
    handleSaveObjectData,
    handleSaveGraphChanges,
  };
};

export default useObjectModeler;
