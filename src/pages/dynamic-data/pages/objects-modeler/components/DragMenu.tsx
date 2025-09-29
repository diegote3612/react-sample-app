import { Button } from "@/components/ui/button";

import { useUiStore } from "@/store/uiStore";
import { getDictionary } from "../utils/functions";

interface Props {
  onDragStart: (event: React.DragEvent<HTMLButtonElement>) => void;
}

const DragMenu = ({ onDragStart }: Props) => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language).dragMenu;

  return (
    <div className="absolute top-50 right-20 z-20">
      <div className="w-50 flex flex-col justify-center bg-background border-1 p-4 rounded-lg shadow-md">
        <div className="mb-4 border-b-1">
          <span className="text-lg text-center font-semibold">
            {dictionary.title}
          </span>
        </div>
        <Button
          id="object-node-drag"
          variant="outline"
          draggable
          onDragStart={onDragStart}
        >
          {dictionary.object}
        </Button>
      </div>
    </div>
  );
};

export default DragMenu;
