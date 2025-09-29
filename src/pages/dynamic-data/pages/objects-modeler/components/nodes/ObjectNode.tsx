import { Handle, NodeProps, Position } from "@xyflow/react";
import { KeyIcon } from "lucide-react";
import { Node } from "../../interfaces/objectModeler";

export interface ObjectNode extends Node {
  data: {
    name: string;
    display_name: string;
    label: string;
    columns: {
      id: string;
      name: string;
      display_name: string;
      data_type: string;
      is_primary_key?: boolean;
      is_foreign_key?: boolean;
      length?: string;
    }[];
  };
}

const ObjectNode = (props: NodeProps<ObjectNode>) => {
  return (
    <div
      className={`border-1 ${
        props.selected ? "border-primary border-2" : "border-muted-foreground"
      }  rounded-sm w-52 bg-background relative shadow-lg`}
    >
      <div className="border-b-1 border-muted-foreground mb-2 p-2 text-center bg-sidebar-border rounded-t-sm">
        <strong>{props.data.display_name}</strong>
      </div>

      {props?.data?.columns?.map(
        (
          column: {
            id: string;
            name: string;
            data_type: string;
            display_name: string;
            is_primary_key?: boolean;
            is_foreign_key?: boolean;
            length?: string;
          },
          index: number,
        ) => (
          <div key={index} className="hover:bg-input px-2 relative mb-1">
            <div className="grid grid-cols-12 gap-4 items-center">
              <div className="col-span-1">
                {column.is_primary_key && <KeyIcon size={12} />}
              </div>
              <div className="col-span-7">
                <span className="text-xs">{column.display_name}</span>
              </div>
              <div className="col-span-4">
                <span className="text-[10px] opacity-70 dark:opacity-70">
                  {column.data_type}
                </span>
              </div>
            </div>

            <Handle
              id={`${column.id}-handle-right`}
              type="source"
              position={Position.Right}
              className={`absolute transform -translate-y-1/2 ${
                props.selected ? "opacity-100" : "opacity-20"
              }`}
              style={{
                width: 8,
                height: 8,
                zIndex: 10,
                top: 17,
                right: 2,
                background: "var(--primary)",
              }}
            />
            <Handle
              id={`${column.id}-handle-left`}
              type="target"
              position={Position.Left}
              className={`absolute transform -translate-y-1/2 ${
                props.selected ? "opacity-100" : "opacity-20"
              }`}
              style={{
                width: 8,
                height: 8,
                zIndex: 10,
                top: 17,
                left: 2,
                background: "var(--primary)",
              }}
            />
          </div>
        ),
      )}
    </div>
  );
};

export default ObjectNode;
