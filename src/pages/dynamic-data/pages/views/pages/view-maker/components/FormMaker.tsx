import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useState } from "react";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import DroppedObjectCard from "./DroppedObjectCard";

import { getDictionary } from "../utils/functions";
import { useUiStore } from "@/store/uiStore";

import { FileText, Save } from "lucide-react";
import {
  DroppedItem,
  DroppedObject,
  DroppedTitle,
  DroppedDescription,
  DroppedSubmit,
} from "../interfaces/maker";
import TitleComponent from "./TitleComponent";
import DescriptionComponent from "./DescriptionComponent";
import SubmitComponent from "./SubmitComponent";
import RelationEventModal from "@/pages/dynamic-data/pages/views/pages/view-maker/components/RelationEventModal.tsx";
import { EventsResponseType, EventType } from "@/services/interfaces/events.ts";

interface FormMakerProps {
  droppedItems: DroppedItem[];
  onRemoveItem: (id: string) => void;
  onUpdateContent: (id: string, content: string) => void;
  onFieldUpdate?: (fieldId: string, value: string) => void;
  onSave: () => void;
  dragInsertIndex?: number | null;
  eventList: EventsResponseType | undefined;
  selectedEvent: EventType | null;
  setSelectedEvent: React.Dispatch<React.SetStateAction<EventType | null>>;
}

const FormMaker = ({
  droppedItems,
  onRemoveItem,
  onUpdateContent,
  onFieldUpdate,
  onSave,
  dragInsertIndex,
  eventList,
  setSelectedEvent,
  selectedEvent,
}: FormMakerProps) => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language).formMaker;

  const { isOver, setNodeRef } = useDroppable({
    id: "canvas",
  });

  const [isOpenModal, setIsOpenModal] = useState(false);

  const hasItems = droppedItems.length > 0;

  const handleOpenModal = () => {
    setIsOpenModal(true);
  };

  const handleCloseModal = () => {
    setIsOpenModal(false);
  };

  const renderComponent = (item: DroppedItem) => {
    switch (item.type) {
      case "title":
        return (
          <TitleComponent
            key={item.id}
            title={item as DroppedTitle}
            onUpdate={onUpdateContent}
            onRemove={onRemoveItem}
          />
        );
      case "description":
        return (
          <DescriptionComponent
            key={item.id}
            description={item as DroppedDescription}
            onUpdate={onUpdateContent}
            onRemove={onRemoveItem}
          />
        );
      case "submit":
        return (
          <SubmitComponent
            key={item.id}
            submit={item as DroppedSubmit}
            onUpdate={onUpdateContent}
            onRemove={onRemoveItem}
            onOpenModal={handleOpenModal}
            selectedEvent={selectedEvent}
          />
        );
      case "object":
        return (
          <DroppedObjectCard
            key={item.id}
            droppedObject={item as DroppedObject}
            onRemove={onRemoveItem}
            onFieldUpdate={onFieldUpdate}
          />
        );
      default:
        return null;
    }
  };

  // Componente para mostrar el indicador de inserción - MEJORADO
  const DropIndicator = ({ show }: { show: boolean }) => {
    if (!show) return null;

    return (
      <div className="h-1 mx-4 mb-4 mt-2 rounded-full bg-blue-500 shadow-lg animate-pulse transition-all duration-200 relative">
        {/* Círculos en los extremos para mayor visibilidad */}
        <div className="absolute -left-1 -top-0.5 w-2 h-2 bg-blue-500 rounded-full"></div>
        <div className="absolute -right-1 -top-0.5 w-2 h-2 bg-blue-500 rounded-full"></div>
      </div>
    );
  };

  const renderItemsWithIndicators = () => {
    const sortedItems = droppedItems.sort((a, b) => a.position - b.position);
    const result = [];

    for (let i = 0; i < sortedItems.length; i++) {
      // Mostrar indicador antes del item si es la posición de inserción
      if (dragInsertIndex === i) {
        result.push(<DropIndicator key={`indicator-${i}`} show={true} />);
      }

      // Envolver cada componente con SortableItemWrapper para drag and drop
      result.push(renderComponent(sortedItems[i]));
    }

    // Mostrar indicador al final si es la posición de inserción
    if (dragInsertIndex === sortedItems.length) {
      result.push(
        <DropIndicator key={`indicator-${sortedItems.length}`} show={true} />,
      );
    }

    return result;
  };

  return (
    <div className="flex-1 p-6 border-r">
      {hasItems && (
        <div className="mb-4 flex justify-end">
          <Button onClick={onSave} className="gap-2">
            <Save className="w-4 h-4" />
            Save Form
          </Button>
        </div>
      )}

      <div
        ref={setNodeRef}
        className={`h-full ${
          !hasItems ? "flex items-center justify-center" : ""
        } ${isOver ? "bg-muted/50" : ""}`}
      >
        {!hasItems ? (
          <Card className="w-96 border-dashed border-2">
            <CardContent className="pt-6">
              <div className="text-center space-y-4">
                <div className="w-24 h-24 mx-auto bg-muted rounded-lg flex items-center justify-center">
                  <FileText className="w-12 h-12 text-muted-foreground" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold">{dictionary.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    Arrastra componentes y objetos para construir tu formulario
                  </p>
                </div>
                <Badge variant="outline" className="bg-background">
                  {dictionary.dropZoneReady}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="max-w-5xl mx-auto h-[calc(100vh-120px)] overflow-y-auto px-10 pb-20">
            <SortableContext
              items={droppedItems.map((item) => item.id)}
              strategy={verticalListSortingStrategy}
            >
              <div className="space-y-0">{renderItemsWithIndicators()}</div>
            </SortableContext>
          </div>
        )}

        {isOpenModal && (
          <RelationEventModal
            onClose={handleCloseModal}
            eventList={eventList}
            selectedEvent={selectedEvent}
            setSelectedEvent={setSelectedEvent}
          />
        )}
      </div>
    </div>
  );
};

export default FormMaker;
