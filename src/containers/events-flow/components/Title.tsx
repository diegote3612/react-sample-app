import { Button } from "@/components/ui/button";
import DragMenu from "./DragMenu";
import { useUiStore } from "@/store/uiStore";
import { getDictionary } from "../utils/functions";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip.tsx";
import { Info } from "lucide-react";

interface Props {
  action: "manage" | "view";
  hasChanges: boolean; // Recibir directamente el estado
  setDragNodeType: (type: string) => void;
  handleSaveEventFlow: () => void;
  loadingSaveFlow?: boolean; // Agregar loading
}

const Title = ({
  action,
  hasChanges, // Usar directamente
  setDragNodeType,
  handleSaveEventFlow,
  loadingSaveFlow = false,
}: Props) => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);

  return (
    <div className="flex justify-between">
      <div className="flex justify-between items-center w-full mb-4">
        <div className="flex items-center gap-2">
          <h4 className="text-2xl font-semibold">
            {action === "manage" ? dictionary.title : dictionary.viewTitle}
          </h4>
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
        {hasChanges && action === "manage" && (
          <Button
            id="save-changes"
            onClick={handleSaveEventFlow}
            disabled={loadingSaveFlow}
          >
            {loadingSaveFlow ? "Guardando..." : dictionary.saveChanges}
          </Button>
        )}
      </div>
      {action === "manage" && <DragMenu setDragNodeType={setDragNodeType} />}
    </div>
  );
};

export default Title;
