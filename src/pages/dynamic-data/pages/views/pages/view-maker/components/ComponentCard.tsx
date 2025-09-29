import { useDraggable } from "@dnd-kit/core";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GripVertical } from "lucide-react";

interface ComponentCardProps {
  id: string;
  type: "title" | "description" | "submit";
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  isDisabled?: boolean;
}

const ComponentCard = ({
  id,
  type,
  icon,
  title,
  description,
  color,
  isDisabled = false,
}: ComponentCardProps) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id,
      data: {
        type: "component",
        componentType: type,
      },
      disabled: isDisabled,
    });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        zIndex: 9999,
        position: "fixed" as const,
      }
    : undefined;

  return (
    <Card
      ref={setNodeRef}
      style={style}
      className={`cursor-grab hover:shadow-md transition-all duration-200 hover:scale-[1.02] group gap-y-3 ${
        isDragging ? "opacity-50 shadow-2xl" : ""
      }`}
      {...(!isDisabled && { ...listeners, ...attributes })}
    >
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <GripVertical className="w-4 h-4 text-muted-foreground" />
            <CardTitle className="text-base group-hover:text-primary transition-colors">
              {title}
            </CardTitle>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <div className="flex items-center gap-3">
          {!isDisabled && (
            <GripVertical className="w-4 h-4 text-muted-foreground" />
          )}
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center ${color}`}
          >
            {icon}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              {isDisabled && (
                <Badge variant="secondary" className="text-xs">
                  Agregado
                </Badge>
              )}
            </div>
            <p className="text-xs text-muted-foreground">{description}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ComponentCard;
