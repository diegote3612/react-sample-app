import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { GripVertical, Key } from "lucide-react";
import { DroppedObjectField } from "../interfaces/maker";

interface SortableFieldProps {
  field: DroppedObjectField;
  droppedObjectId: string;
  onFieldUpdate?: (fieldId: string, value: string) => void;
}

const SortableField = ({
  field,
  droppedObjectId,
  onFieldUpdate,
}: SortableFieldProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: field.id,
    data: {
      type: "field",
      field,
      droppedObjectId,
    },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`p-3 border rounded-lg bg-background ${
        isDragging ? "opacity-50 z-50" : ""
      }`}
    >
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <div {...attributes} {...listeners} className="cursor-grab">
            <GripVertical className="w-3 h-3 text-muted-foreground" />
          </div>
          <Label
            htmlFor={`${droppedObjectId}-${field.column_id}`}
            className="text-xs font-medium flex-1"
          >
            {field.display_name}
          </Label>
          {field.is_primary_key && (
            <Badge variant="outline" className="text-xs h-4 px-1">
              <Key className="w-2 h-2 mr-1" />
              PK
            </Badge>
          )}
        </div>
        <Input
          id={`${droppedObjectId}-${field.column_id}`}
          type={field.field_type === "number" ? "number" : "text"}
          disabled={true}
          placeholder={`Enter ${field.display_name.toLowerCase()}`}
          className="w-full text-xs"
          onChange={(e) => onFieldUpdate?.(field.id, e.target.value)}
        />
      </div>
    </div>
  );
};

export default SortableField;
