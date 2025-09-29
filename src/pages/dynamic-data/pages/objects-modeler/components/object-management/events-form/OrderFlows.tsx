import {
  DndContext,
  DragEndEvent,
  MouseSensor,
  TouchSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  closestCenter,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import { CSSProperties } from "react";

import { useUiStore } from "@/store/uiStore";
import { getDictionary } from "../../../utils/functions";

import { EventType } from "@/services/interfaces/events";

interface Props {
  selectedFlows: EventType[] | null;
  setSelectedFlows: (flows: EventType[] | null) => void;
}

const DraggableRow = ({ flow, index }: { flow: EventType; index: number }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: flow._id ?? "",
  });

  const style: CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`relative flex items-center p-3 border-b border-border bg-background ${
        isDragging ? "opacity-80 z-10" : "opacity-100 z-0"
      }`}
    >
      <div
        {...attributes}
        {...listeners}
        className="mr-2 cursor-grab touch-none"
      >
        ⋮⋮
      </div>
      <span className="font-semibold text-sm mr-2">{index + 1}.</span>
      <span className="text-sm">{flow.name}</span>
    </div>
  );
};

const OrderFlows = ({ selectedFlows, setSelectedFlows }: Props) => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);

  const sensors = useSensors(
    useSensor(MouseSensor, {}),
    useSensor(TouchSensor, {}),
    useSensor(KeyboardSensor, {}),
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!selectedFlows || !over || active.id === over.id) return;

    const oldIndex = selectedFlows.findIndex((flow) => flow._id === active.id);
    const newIndex = selectedFlows.findIndex((flow) => flow._id === over.id);

    if (oldIndex !== -1 && newIndex !== -1) {
      setSelectedFlows(arrayMove([...selectedFlows], oldIndex, newIndex));
    }
  };

  return (
    <div>
      <h6 className="text-sm font-semibold mb-4">
        {dictionary.objectManagement.eventsForm.orderFlows.label}
      </h6>
      {selectedFlows && selectedFlows.length > 0 ? (
        <div className="mt-4">
          <div className="rounded border">
            <DndContext
              collisionDetection={closestCenter}
              modifiers={[restrictToVerticalAxis]}
              onDragEnd={handleDragEnd}
              sensors={sensors}
            >
              <SortableContext
                items={selectedFlows
                  .map((flow) => flow._id)
                  .filter((id): id is string => id !== undefined)}
                strategy={verticalListSortingStrategy}
              >
                {selectedFlows.map((flow, index) => (
                  <DraggableRow key={flow._id} flow={flow} index={index} />
                ))}
              </SortableContext>
            </DndContext>
          </div>
        </div>
      ) : (
        <div className="text-sm italic">
          {dictionary.objectManagement.eventsForm.orderFlows.empty}
        </div>
      )}
    </div>
  );
};

export default OrderFlows;
