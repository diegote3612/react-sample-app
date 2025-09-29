import {
  BaseEdge,
  EdgeLabelRenderer,
  EdgeProps,
  getSmoothStepPath,
  useReactFlow,
} from "@xyflow/react";

import RelationDropdown from "./RelationDropdown";

import { Edge } from "../../interfaces/objectModeler";

const EdgeRelation = ({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  markerEnd,
  markerStart,
  selected,
}: EdgeProps) => {
  const { setEdges } = useReactFlow();
  const [edgePath, labelX, labelY] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  // Get relationType from the edge
  const edge = useReactFlow().getEdge(id) as Edge;
  const relationType = edge?.relationType || "one-to-many";

  // Handle relation type change
  const handleRelationChange = (newRelationType: string) => {
    setEdges((edges) =>
      edges.map((e) => {
        if (e.id === id) {
          return {
            ...e,
            relationType: newRelationType,
            selected: false,
          };
        }
        return e;
      }),
    );
  };

  // Handle edge deletion
  const handleDelete = () => {
    setEdges((edges) => edges.filter((e) => e.id !== id));
  };

  return (
    <>
      <BaseEdge
        path={edgePath}
        markerEnd={markerEnd}
        markerStart={markerStart}
        style={{
          stroke: selected ? "var(--primary)" : "",
          strokeWidth: 1.5,
        }}
      />
      <EdgeLabelRenderer>
        <div
          style={{
            position: "absolute",
            transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
            pointerEvents: "all",
          }}
        >
          {selected && (
            <RelationDropdown
              position={{ x: 0, y: 0 }}
              onRelationChange={handleRelationChange}
              onDelete={handleDelete}
              currentRelationType={relationType}
              autoOpen={false}
            />
          )}
        </div>
      </EdgeLabelRenderer>
    </>
  );
};

export default EdgeRelation;
