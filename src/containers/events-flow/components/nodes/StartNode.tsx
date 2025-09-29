import { Handle, Node, NodeProps, Position } from "@xyflow/react";

import { CirclePlay } from "lucide-react";

export interface ObjectNode extends Node {
  data: {
    name: string;
  };
}

const StartNode = (props: NodeProps<ObjectNode>) => {
  return (
    <div
      className={`border-1 rounded-r-3xl ${
        props.selected ? "border-primary border-2" : "border-muted-foreground"
      }  rounded-sm w-60 bg-background relative shadow-lg p-4`}
    >
      <div className="flex gap-2 justify-start items-center mb-2">
        <CirclePlay color="var(--primary)" />
        <h1 className="text-base font-semibold">Nodo de inicio</h1>
      </div>
      <div className="border-1 p-2 border-muted-foreground rounded-sm">
        <span className="text-xs">Tu flujo de eventos empieza aquí</span>

        <Handle
          id={"start-handle"}
          type="source"
          position={Position.Right}
          className={` ${props.selected ? "opacity-100" : "opacity-20"}`}
          style={{
            width: 12,
            height: 12,
            zIndex: 10,

            background: "var(--primary)",
          }}
        />
      </div>
    </div>
  );
};

export default StartNode;
