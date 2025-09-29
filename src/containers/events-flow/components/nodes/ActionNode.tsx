import { Handle, NodeProps, Position } from "@xyflow/react";

import { Play, Zap } from "lucide-react";
import { FlowNode } from "../../interfaces/event-flow";

const ActionNode = (props: NodeProps<FlowNode>) => {
  return (
    <div
      className={`border-1 rounded-sm ${
        props.selected ? "border-primary border-2" : "border-muted-foreground"
      } w-60 bg-background relative shadow-lg p-4`}
    >
      <Handle
        id="action-input"
        type="target"
        position={Position.Left}
        className={`${props.selected ? "opacity-100" : "opacity-20"}`}
        style={{
          width: 12,
          height: 12,
          zIndex: 10,
          top: 26,
          background: "var(--primary)",
        }}
      />

      <div className="flex gap-2 justify-start items-center mb-2">
        <Zap color="var(--primary)" />
        <h1 className="text-base font-semibold">{props.data.label}</h1>
      </div>

      <div className="border-1 p-2 border-muted-foreground rounded-sm">
        <div className="flex justify-between items-center">
          <div className="flex justify-start items-center gap-2">
            <Play color="var(--primary)" size={15} />
            <span className="text-xs font-medium">Ejecutar acción</span>
          </div>
          <Handle
            id="action-output"
            type="source"
            position={Position.Right}
            className={`${props.selected ? "opacity-100" : "opacity-20"}`}
            style={{
              width: 12,
              height: 12,
              zIndex: 10,
              top: 65,
              background: "var(--primary)",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default ActionNode;
