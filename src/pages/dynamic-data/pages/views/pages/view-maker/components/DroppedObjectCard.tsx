import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { SortableContext, rectSortingStrategy } from "@dnd-kit/sortable";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import SortableField from "./SorteableField";

import { GripVertical, X } from "lucide-react";
import { DroppedObject } from "../interfaces/maker";

interface DroppedObjectCardProps {
  droppedObject: DroppedObject;
  onRemove: (id: string) => void;
  onFieldUpdate?: (fieldId: string, value: string) => void;
}

const DroppedObjectCard = ({
  droppedObject,
  onRemove,
  onFieldUpdate,
}: DroppedObjectCardProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: droppedObject.id,
    data: {
      type: "dropped",
      droppedObject,
    },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const handleRemove = () => {
    onRemove(droppedObject.id);
  };

  return (
    <Card
      ref={setNodeRef}
      style={style}
      className={`mb-4 ${isDragging ? "opacity-50" : ""}`}
    >
      <CardHeader className="pb-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div {...attributes} {...listeners} className="cursor-grab">
              <GripVertical className="w-4 h-4 text-muted-foreground" />
            </div>
            <CardTitle className="text-lg">
              {droppedObject.originalObject.display_name}
            </CardTitle>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                <X className="w-4 h-4" />
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Eliminar Objeto</DialogTitle>
                <DialogDescription>
                  ¿Estás seguro de que quieres eliminar "
                  {droppedObject.originalObject.display_name}" del formulario?
                  Esta acción no se puede deshacer.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Cancelar</Button>
                </DialogClose>
                <DialogClose asChild>
                  <Button variant="destructive" onClick={handleRemove}>
                    Eliminar
                  </Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>

      <CardContent>
        <SortableContext
          items={droppedObject.fields.map((field) => field.id)}
          strategy={rectSortingStrategy}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {droppedObject.fields
              .sort((a, b) => a.position - b.position)
              .map((field) => (
                <SortableField
                  key={field.id}
                  field={field}
                  droppedObjectId={droppedObject.id}
                  onFieldUpdate={onFieldUpdate}
                />
              ))}
          </div>
        </SortableContext>
      </CardContent>
    </Card>
  );
};

export default DroppedObjectCard;
