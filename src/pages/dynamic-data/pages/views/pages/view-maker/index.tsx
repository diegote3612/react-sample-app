import { DndContext, DragOverlay, closestCenter } from "@dnd-kit/core";

import FormMaker from "./components/FormMaker";
import LoadingSkeleton from "./components/LoadingSkeleton";
import NoObjectsAvailable from "./components/NoObjectsAvailable";
import ObjectCard from "./components/objects/ObjectCard";
import ObjectsList from "./components/objects/ObjectList";
import SortableField from "./components/SorteableField";

import useViewMaker from "./hooks/useViewMaker";
import TitleComponent from "./components/TitleComponent";
import DescriptionComponent from "./components/DescriptionComponent";
import SubmitComponent from "./components/SubmitComponent";

const ViewMakerPage = () => {
  const {
    loadingObjectDataModel,
    droppedItems,
    activeId,
    eventList,
    objects,
    objectsCopy,
    searchObjectTerm,
    dragInsertIndex,
    handleDragStart,
    handleDragOver,
    handleDragEnd,
    removeDroppedItem,
    updateItemContent,
    updateFieldValue,
    handleSaveForm,
    handleSearchObject,
    hideCards,
    setHideCards,
    selectedEvent,
    setSelectedEvent,
  } = useViewMaker();

  if (objectsCopy.length === 0 && !loadingObjectDataModel) {
    return <NoObjectsAvailable />;
  }

  if (loadingObjectDataModel) {
    return <LoadingSkeleton />;
  }

  // Find active items for drag overlay
  const activeObject = activeId
    ? objectsCopy.find((obj) => obj.id === activeId)
    : null;

  const activeField = activeId
    ? droppedItems
        .filter((item) => item.type === "object")
        .flatMap((item) => item.fields)
        .find((field) => field.id === activeId)
    : null;

  const activeFieldObjectId = activeField
    ? droppedItems.find(
        (item) =>
          item.type === "object" &&
          item.fields.some((field) => field.id === activeId),
      )?.id
    : null;

  const activeComponent = activeId
    ? droppedItems.find((item) => item.id === activeId)
    : null;

  const renderDragOverlay = () => {
    if (activeObject) {
      return <ObjectCard object={activeObject} />;
    }

    if (activeField && activeFieldObjectId) {
      return (
        <SortableField
          field={activeField}
          droppedObjectId={activeFieldObjectId}
        />
      );
    }

    if (activeComponent) {
      switch (activeComponent.type) {
        case "title":
          return (
            <TitleComponent
              title={activeComponent}
              onUpdate={() => {}}
              onRemove={() => {}}
            />
          );
        case "description":
          return (
            <DescriptionComponent
              description={activeComponent}
              onUpdate={() => {}}
              onRemove={() => {}}
            />
          );
        case "submit":
          return (
            <SubmitComponent
              submit={activeComponent}
              onUpdate={() => {}}
              onRemove={() => {}}
              onOpenModal={() => {}}
              selectedEvent={selectedEvent}
            />
          );
        default:
          return null;
      }
    }

    return null;
  };

  return (
    <DndContext
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="h-screen flex bg-background">
        <FormMaker
          droppedItems={droppedItems}
          onRemoveItem={removeDroppedItem}
          onUpdateContent={updateItemContent}
          onFieldUpdate={updateFieldValue}
          onSave={handleSaveForm}
          dragInsertIndex={dragInsertIndex}
          eventList={eventList}
          selectedEvent={selectedEvent}
          setSelectedEvent={setSelectedEvent}
        />
        <ObjectsList
          objects={objects}
          droppedItems={droppedItems}
          searchTerm={searchObjectTerm}
          onSearch={handleSearchObject}
          hideCards={hideCards}
          setHideCards={setHideCards}
        />
      </div>

      <DragOverlay>{renderDragOverlay()}</DragOverlay>
    </DndContext>
  );
};

export default ViewMakerPage;
