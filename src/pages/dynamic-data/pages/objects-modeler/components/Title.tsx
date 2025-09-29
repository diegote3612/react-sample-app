import { isEqual, some } from "lodash";

import { Button } from "@/components/ui/button";
import DragMenu from "./DragMenu";

import { useUiStore } from "@/store/uiStore";
import { getDictionary } from "../utils/functions";

import { Edge, Node } from "../interfaces/objectModeler";
import { Info } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip.tsx";

interface Props {
  nodes: Node[];
  nodesCopy: Node[];
  edges: Edge[];
  edgesCopy: Edge[];
  loadingObjectDataModel: boolean;
  setSelectedNode: (node: Node | null) => void;
  handleSaveGraphChanges: () => void;
}

const Title = ({
  nodes,
  nodesCopy,
  edges,
  edgesCopy,
  loadingObjectDataModel,
  setSelectedNode,
  handleSaveGraphChanges,
}: Props) => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);

  //  Limpia el campo "measured" antes de comparar
  const sanitizeNodes = (nodes: Node[]): Node[] =>
    nodes.map(({ ...rest }) => rest);

  const sanitizedNodes = sanitizeNodes(nodes);
  const sanitizedNodesCopy = sanitizeNodes(nodesCopy);

  const hasChanges =
    sanitizedNodes.length !== sanitizedNodesCopy.length ||
    edges.length !== edgesCopy.length ||
    some(
      sanitizedNodes,
      (node, idx) => !isEqual(node, sanitizedNodesCopy[idx]),
    ) ||
    some(edges, (edge, idx) => !isEqual(edge, edgesCopy[idx]));

  const onDragStart = (event: React.DragEvent<HTMLButtonElement>) => {
    setSelectedNode(null);
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div className="flex justify-between mb-6">
      <div className="flex justify-between items-center w-full mb-4">
        <div className="flex items-center gap-2">
          <h4 className="text-2xl font-semibold">{dictionary.title}</h4>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Info className="h-4 text-gray-500 cursor-pointer hover:text-blue-600 transition-colors" />
              </TooltipTrigger>
              <TooltipContent side="right" className="max-w-[220px]">
                {dictionary.tooltip.deleteObjectInfo}
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
        <Button
          id="save-changes"
          onClick={handleSaveGraphChanges}
          disabled={!hasChanges}
        >
          {dictionary.saveChanges}
        </Button>
      </div>
      {!loadingObjectDataModel && <DragMenu onDragStart={onDragStart} />}
    </div>
  );
};

export default Title;
