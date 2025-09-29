import { Handle, Node, NodeProps, Position } from "@xyflow/react";

import { CircleCheck, CircleX, GitBranch } from "lucide-react";
import { FlowNode } from "@/containers/events-flow/interfaces/event-flow.ts";

export interface ObjectNode extends Node {
  data: {
    name: string;
    condition?: string;
  };
}

const RuleNode = (props: NodeProps<FlowNode>) => {
  return (
    <div
      className={`border-1 rounded-sm ${
        props.selected ? "border-primary border-2" : "border-muted-foreground"
      } w-60 bg-background relative shadow-lg p-4`}
    >
      <Handle
        id="rule-input"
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
        <GitBranch color="var(--primary)" />
        <h1 className="text-base font-semibold">{props.data.label}</h1>
      </div>

      <div className="border-1 p-2 border-muted-foreground rounded-sm mb-2">
        <div className="flex justify-between items-center">
          <div className="flex justify-start items-center gap-2">
            <CircleCheck color="var(--chart-2)" size={15} />
            <span className="text-xs font-medium">IF</span>
          </div>
          <Handle
            id="if-handle"
            type="source"
            position={Position.Right}
            className={`${props.selected ? "opacity-100" : "opacity-20"}`}
            style={{
              width: 12,
              height: 12,
              zIndex: 10,
              top: 65,
              background: "var(--chart-2)",
            }}
          />
        </div>
      </div>

      <div className="border-1 p-2 border-muted-foreground rounded-sm">
        <div className="flex justify-between items-center">
          <div className="flex justify-start items-center gap-2">
            <CircleX color="var(--chart-4)" size={15} />
            <span className="text-xs font-medium">ELSE</span>
          </div>
          <Handle
            id="else-handle"
            type="source"
            position={Position.Right}
            className={`${props.selected ? "opacity-100" : "opacity-20"}`}
            style={{
              width: 12,
              height: 12,
              zIndex: 10,
              top: 108,
              background: "var(--chart-4)",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default RuleNode;
