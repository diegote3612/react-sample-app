import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GripVertical, FileText, X } from "lucide-react";
import { DroppedDescription } from "../interfaces/maker";

interface DescriptionComponentProps {
  description: DroppedDescription;
  onUpdate: (id: string, content: string) => void;
  onRemove: (id: string) => void;
}

const DescriptionComponent = ({
  description,
  onUpdate,
  onRemove,
}: DescriptionComponentProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: description.id,
    data: {
      type: "description",
      description,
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
      className={`p-4 mb-4 border-2 border-dashed border-green-200 hover:border-green-400 transition-colors ${
        isDragging ? "opacity-50" : ""
      }`}
    >
      <div className="flex items-start gap-3">
        <div {...attributes} {...listeners} className="cursor-grab mt-1">
          <GripVertical className="w-4 h-4 text-muted-foreground" />
        </div>
        <FileText className="w-4 h-4 text-green-600 mt-1" />
        <div className="flex-1">
          <Textarea
            value={description.content}
            onChange={(e) => onUpdate(description.id, e.target.value)}
            placeholder="Ingresa la descripción"
            className="border-none shadow-none p-0 resize-none focus-visible:ring-0"
            rows={3}
          />
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onRemove(description.id)}
          className="text-red-500 hover:text-red-700"
        >
          <X className="w-4 h-4" />
        </Button>
      </div>
    </Card>
  );
};

export default DescriptionComponent;
