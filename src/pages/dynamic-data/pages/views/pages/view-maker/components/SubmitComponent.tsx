import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GripVertical, Send, X, Zap } from "lucide-react";
import { DroppedSubmit } from "../interfaces/maker";
import { EventType } from "@/services/interfaces/events.ts";

interface SubmitComponentProps {
  submit: DroppedSubmit;
  onUpdate: (id: string, content: string) => void;
  onRemove: (id: string) => void;
  onOpenModal: () => void; // Función para abrir el modal
  selectedEvent: EventType | null;
}

const SubmitComponent = ({
  submit,
  onUpdate,
  onRemove,
  onOpenModal,
  selectedEvent,
}: SubmitComponentProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: submit.id,
    data: {
      type: "submit",
      submit,
    },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <Card
      ref={setNodeRef}
      style={style}
      className={`p-4 mb-4 border-2 border-dashed border-purple-200 hover:border-purple-400 transition-colors ${
        isDragging ? "opacity-50" : ""
      }`}
    >
      <div className="flex items-center gap-3">
        <div {...attributes} {...listeners} className="cursor-grab">
          <GripVertical className="w-4 h-4 text-muted-foreground" />
        </div>
        <Send className="w-4 h-4 text-purple-600" />
        <div className="flex-1 flex items-center gap-2">
          <span className="text-sm text-muted-foreground">
            Texto del botón:
          </span>
          <Input
            type="text"
            value={submit.content}
            onChange={(e) => onUpdate(submit.id, e.target.value)}
            placeholder="Enviar"
            className="max-w-32"
          />
          <Button className="ml-2">{submit.content || "Enviar"}</Button>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onOpenModal}
          title="Configurar evento"
        >
          <Zap color={selectedEvent ? "blue" : "gray"}></Zap>
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onRemove(submit.id)}
          className="text-red-500 hover:text-red-700"
        >
          <X className="w-4 h-4" />
        </Button>
      </div>
    </Card>
  );
};

export default SubmitComponent;
