import { useDraggable } from "@dnd-kit/core";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import { useUiStore } from "@/store/uiStore";
import { getDictionary } from "../../utils/functions";

import { ObjectDataTableType } from "@/services/interfaces/object-data";
import { Database, Key, Plus, GripVertical } from "lucide-react";

interface ObjectCardProps {
  object: ObjectDataTableType;
}

const ObjectCard = ({ object }: ObjectCardProps) => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language).objectCard;

  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: object.id,
      data: {
        type: "object",
        object,
      },
    });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      }
    : undefined;

  return (
    <Card
      ref={setNodeRef}
      style={style}
      className={`cursor-grab hover:shadow-md transition-all duration-200 hover:scale-[1.02] group gap-y-3 ${
        isDragging ? "opacity-50" : ""
      }`}
      {...listeners}
      {...attributes}
    >
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <GripVertical className="w-4 h-4 text-muted-foreground" />
            <CardTitle className="text-base group-hover:text-primary transition-colors">
              {object.display_name}
            </CardTitle>
          </div>
          <Badge variant="secondary" className="text-xs">
            <Database className="w-3 h-3 mr-1" />
            {object.columns.length} {dictionary.fields}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="space-y-3">
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-2">
              {dictionary.fields}:
            </p>
            <div className="flex flex-wrap gap-1">
              {object.columns.slice(0, 3).map((column) => (
                <Badge key={column.id} variant="outline" className="text-xs">
                  {column.display_name}
                  {column.is_primary_key && <Key className="w-3 h-3 ml-1" />}
                </Badge>
              ))}
              {object.columns.length > 3 && (
                <Badge variant="secondary" className="text-xs">
                  +{object.columns.length - 3} {dictionary.moreFields}
                </Badge>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t">
            <span className="text-xs text-muted-foreground font-mono">
              {object.name}
            </span>
            <div className="opacity-0 group-hover:opacity-100 transition-opacity">
              <Plus className="w-4 h-4 text-muted-foreground" />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ObjectCard;
