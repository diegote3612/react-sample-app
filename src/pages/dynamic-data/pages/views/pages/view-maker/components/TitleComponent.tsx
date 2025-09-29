import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GripVertical, Type, X } from "lucide-react";
import { DroppedTitle } from "../interfaces/maker";

interface TitleComponentProps {
  title: DroppedTitle;
  onUpdate: (id: string, content: string) => void;
  onRemove: (id: string) => void;
}

const TitleComponent = ({ title, onUpdate, onRemove }: TitleComponentProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: title.id,
    data: {
      type: "title",
      title,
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
      className={`p-4 mb-4 border-2 border-dashed border-blue-200 hover:border-blue-400 transition-colors ${
        isDragging ? "opacity-50" : ""
      }`}
    >
      <div className="flex items-center gap-3">
        <div {...attributes} {...listeners} className="cursor-grab">
          <GripVertical className="w-4 h-4 text-muted-foreground" />
        </div>
        <Type className="w-4 h-4 text-blue-600" />
        <div className="flex-1">
          <Input
            type="text"
            value={title.content}
            onChange={(e) => onUpdate(title.id, e.target.value)}
            placeholder="Ingresa el título"
            className="text-lg font-semibold border-none shadow-none p-0 focus-visible:ring-0"
          />
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onRemove(title.id)}
          className="text-red-500 hover:text-red-700"
        >
          <X className="w-4 h-4" />
        </Button>
      </div>
    </Card>
  );
};

export default TitleComponent;
