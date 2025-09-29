import { Button } from "@/components/ui/button";

import { NODE_TYPES } from "../utils/constants";
import { ChevronDown, GitBranch, Zap } from "lucide-react";
import { useState } from "react";

interface Props {
  setDragNodeType: (type: string) => void;
}

const DragMenu = ({ setDragNodeType }: Props) => {
  /**
   * Function to handle the drag start event
   * @param event - The drag event
   */
  const [modalOpen, setModalOpen] = useState(false);
  const onDragStart = (
    event: React.DragEvent<HTMLButtonElement>,
    nodeType: string,
  ) => {
    setDragNodeType(nodeType);
    event.dataTransfer.effectAllowed = "move";
  };

  const handleOpenModal = () => {
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
  };

  return (
    <div className="absolute top-50 right-12 z-20">
      <div className="w-42 flex flex-col justify-center bg-background border-1 p-4 rounded-lg shadow-md">
        <div className={`flex ${modalOpen ? "mb-4 border-b-1" : ""}`}>
          <span className="text-lg text-center font-semibold">Agregar</span>
          <Button
            variant="ghost"
            className="ml-9 mt-[-5px]"
            onClick={modalOpen ? handleCloseModal : handleOpenModal}
          >
            <ChevronDown
              size="20"
              className={`transition-transform duration-300 ease-in-out ${
                modalOpen ? "rotate-180" : "rotate-0"
              }`}
            />
          </Button>
        </div>
        {modalOpen && (
          <div className="flex flex-col">
            <Button
              id="event-node-drag"
              className="mb-3"
              variant="outline"
              draggable
              onDragStart={(event) =>
                onDragStart(event, NODE_TYPES.ACTION_NODE)
              }
            >
              <Zap color="var(--primary)" />
              Api
            </Button>
            <Button
              id="rule-node-drag"
              variant="outline"
              draggable
              onDragStart={(event) => onDragStart(event, NODE_TYPES.RULE_NODE)}
            >
              <GitBranch color="var(--primary)" />
              Condicional
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DragMenu;
