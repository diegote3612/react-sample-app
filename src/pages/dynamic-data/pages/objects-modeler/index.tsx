import { useRef } from "react";
import {
  Background,
  Controls,
  ReactFlow,
  ReactFlowProvider,
} from "@xyflow/react";

import { Skeleton } from "@/components/ui/skeleton";

import DeleteNodeModal from "./components/nodes/DeleteNodeModal";
import EdgeRelation from "./components/edges/EdgeRelation";
import ManyRelationMarker from "./components/markers/ManyRelationMarker";
import ObjectManagement from "./components/object-management/ObjectManagement";
import ObjectNode from "./components/nodes/ObjectNode";
import OneRelationMarker from "./components/markers/OneRelationMarker";
import Title from "./components/Title";

import useObjectModeler from "./hooks/useObjectModeler";

import "@xyflow/react/dist/style.css";

function Flow() {
  const reactFlowWrapper = useRef(null);

  const {
    nodes,
    nodesCopy,
    edges,
    edgesCopy,
    showDeleteNodeModal,
    showCreateObject,
    selectedNode,
    generalForm,
    loadingEventFlows,
    eventFlowsData,
    loadingObjectDataModel,
    objectDataModel,
    selectedStep,
    steps,
    setSelectedStep,
    setShowDeleteNodeModal,
    setShowCreateObject,
    setSelectedNode,
    setNodes,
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
  } = useObjectModeler();

  const nodeTypes = {
    objectNode: ObjectNode,
  };

  const edgesTypes = {
    edgeRelation: EdgeRelation,
  };

  return (
    <div className="w-full h-[85%]">
      <Title
        nodes={nodes}
        nodesCopy={nodesCopy}
        edges={edges}
        edgesCopy={edgesCopy}
        loadingObjectDataModel={loadingObjectDataModel}
        setSelectedNode={setSelectedNode}
        handleSaveGraphChanges={handleSaveGraphChanges}
      />
      {loadingObjectDataModel ? (
        <div style={{ width: "100%", height: "100%" }}>
          <Skeleton
            className="w-full h-full"
            style={{ width: "100%", height: "100%" }}
          />
        </div>
      ) : (
        <div style={{ width: "100%", height: "100%" }} ref={reactFlowWrapper}>
          <OneRelationMarker />
          <ManyRelationMarker />
          <ReactFlow
            edges={edges}
            edgeTypes={edgesTypes}
            nodes={nodes}
            nodeTypes={nodeTypes}
            onBeforeDelete={onBeforeDelete}
            onConnect={onConnect}
            onDragOver={onDragOver}
            onDrop={onDrop}
            onEdgesChange={onEdgesChange}
            onNodesChange={onNodesChange}
            onNodeDoubleClick={onNodeDoubleClick}
          >
            <Controls />
            <Background gap={12} size={1} />
          </ReactFlow>
        </div>
      )}
      <DeleteNodeModal
        open={showDeleteNodeModal}
        onOpenChange={setShowDeleteNodeModal}
        onConfirmDelete={handleConfirmDelete}
        selectedNode={selectedNode}
      />
      <ObjectManagement
        nodes={nodes}
        objectDataModel={objectDataModel}
        showCreateObject={showCreateObject}
        selectedNode={selectedNode}
        generalForm={generalForm}
        loadingEventFlows={loadingEventFlows}
        eventFlowsData={eventFlowsData}
        selectedStep={selectedStep}
        steps={steps}
        setSelectedStep={setSelectedStep}
        setShowCreateObject={setShowCreateObject}
        setNodes={setNodes}
        handleSubmitGeneralForm={handleSubmitGeneralForm}
        handleSaveObjectData={handleSaveObjectData}
      />
    </div>
  );
}

const ObjectsModelerPage = () => {
  return (
    <ReactFlowProvider>
      <Flow />
    </ReactFlowProvider>
  );
};

export default ObjectsModelerPage;
