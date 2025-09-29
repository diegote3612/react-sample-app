import { useRef } from "react";
import {
  Background,
  Controls,
  ReactFlow,
  ReactFlowProvider,
} from "@xyflow/react";
import { useParams } from "react-router";

import { Skeleton } from "@/components/ui/skeleton";

import ActionManagement from "./components/forms/action-node/ActionManagement";
import ActionNode from "./components/nodes/ActionNode";
import Breadcrumb from "./components/Breadcrumb";
import DeleteNodeModal from "./components/nodes/DeleteNodeModal";
import RuleNode from "./components/nodes/RuleNode";
import StartNode from "./components/nodes/StartNode";
import Title from "./components/Title";

import useEventFlow from "./hooks/useEventFlow";

import "@xyflow/react/dist/style.css";
import RuleManagement from "./components/forms/rule-node/RuleManagement";

interface Props {
  action: "manage" | "view";
  eventFlowId?: string;
}

function Flow({ action, eventFlowId }: Props) {
  const eventsFlowWrapper = useRef(null);

  const {
    openActionSheet,
    openRuleSheet,
    nodes,
    edges,
    showDeleteNodeModal,
    loadingEventFlow,
    generalInfoActionForm,
    generalInfoRuleForm,
    selectedNode,
    hasChanges,
    loadingSaveFlow,

    setDragNodeType,
    setShowDeleteNodeModal,
    setOpenActionSheet,
    setOpenRuleSheet,

    onNodesChange,
    onEdgesChange,
    onDragOver,
    onDrop,
    onConnect,
    handleConfirmDelete,
    onBeforeDelete,
    handleSaveEventFlow,
    onNodeDoubleClick,
    handleSubmitActionGeneralInfo,
    handleSubmitRuleGeneralInfo,
  } = useEventFlow({ eventFlowId });

  const nodeTypes = {
    startNode: StartNode,
    ruleNode: RuleNode,
    actionNode: ActionNode,
  };

  return (
    <div className="w-full h-[85%]">
      {action === "manage" && <Breadcrumb />}
      {loadingEventFlow ? (
        <div className="flex flex-col">
          <div>
            <Skeleton className="w-[200px] h-10 mb-4" />
          </div>
          <div className="w-full h-[60vh]">
            <Skeleton className="w-full h-full" />
          </div>
        </div>
      ) : (
        <>
          <Title
            action={action}
            hasChanges={hasChanges}
            setDragNodeType={setDragNodeType}
            handleSaveEventFlow={handleSaveEventFlow}
            loadingSaveFlow={loadingSaveFlow}
          />

          <div
            style={{ width: "100%", height: "100%" }}
            ref={eventsFlowWrapper}
          >
            <ReactFlow
              edges={edges}
              nodes={nodes}
              nodeTypes={nodeTypes}
              onBeforeDelete={action === "manage" ? onBeforeDelete : undefined}
              onEdgesChange={onEdgesChange}
              onNodesChange={onNodesChange}
              onDragOver={onDragOver}
              onDrop={onDrop}
              onConnect={onConnect}
              nodesDraggable={action === "manage"}
              nodesConnectable={action === "manage"}
              onNodeDoubleClick={onNodeDoubleClick}
              elementsSelectable={action === "manage"}
            >
              <Controls showInteractive={action === "manage"} />
              <Background gap={12} size={1} />
            </ReactFlow>
          </div>
        </>
      )}

      <ActionManagement
        open={openActionSheet}
        generalInfoActionForm={generalInfoActionForm}
        setOpen={setOpenActionSheet}
        handleSubmitActionGeneralInfo={handleSubmitActionGeneralInfo}
      />

      <RuleManagement
        open={openRuleSheet}
        setOpen={setOpenRuleSheet}
        generalInfoRuleForm={generalInfoRuleForm}
        handleSubmitRuleGeneralInfo={handleSubmitRuleGeneralInfo}
      />

      <DeleteNodeModal
        open={showDeleteNodeModal}
        onOpenChange={setShowDeleteNodeModal}
        onConfirmDelete={handleConfirmDelete}
        selectedNode={selectedNode}
      />
    </div>
  );
}

interface EventsModelerPageProps {
  action: "manage" | "view";
  eventFlowId?: string;
}

const EventsModelerPage = ({ action, eventFlowId }: EventsModelerPageProps) => {
  const { id } = useParams();

  const flowID = action === "view" ? eventFlowId : id;

  return (
    <ReactFlowProvider>
      <Flow action={action} eventFlowId={flowID} />
    </ReactFlowProvider>
  );
};

export default EventsModelerPage;
