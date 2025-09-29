import { v4 as uuidv4 } from "uuid";
import { Node } from "@xyflow/react";

export const NODE_TYPES = {
  START_NODE: "startNode",
  ACTION_NODE: "actionNode",
  RULE_NODE: "ruleNode",
};

export const START_NODE: Node = {
  id: uuidv4(),
  data: {
    label: "Start",
  },
  position: {
    x: 75,
    y: 250,
  },
  type: NODE_TYPES.START_NODE,
  measured: {
    width: 240,
    height: 108,
  },
  selected: false,
  dragging: false,
};
