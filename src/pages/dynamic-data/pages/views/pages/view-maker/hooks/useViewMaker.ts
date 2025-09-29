import { useState, useCallback, useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { DragEndEvent, DragOverEvent, DragStartEvent } from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";

import { useAuthStore } from "@/store/authStore";
import { objectDataService } from "@/services/object-data";

import { ObjectDataTableType } from "@/services/interfaces/object-data";
import {
  DroppedItem,
  DroppedObject,
  DroppedTitle,
  DroppedDescription,
  DroppedSubmit,
  FormData,
  DroppedObjectField,
} from "../interfaces/maker";
import { useParams } from "react-router";
import useViews from "@/pages/dynamic-data/pages/views/hooks/useViews.ts";
import { showToast } from "@/utils/functions/toastify.ts";
import { ViewType } from "@/services/interfaces/views.ts";
import { viewsService } from "@/services/views.ts";
import { eventsService } from "@/services/events.ts";
import { EventType } from "@/services/interfaces/events.ts";

const useViewMaker = () => {
  const selectedTenant = useAuthStore((state) => state.selectedTenant);
  const selectedProject = useAuthStore((state) => state.selectedProject);

  const [droppedItems, setDroppedItems] = useState<DroppedItem[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [objects, setObjects] = useState<ObjectDataTableType[]>([]);
  const [objectsCopy, setObjectsCopy] = useState<ObjectDataTableType[]>([]);
  const [searchObjectTerm, setSearchObjectTerm] = useState("");
  const [dragInsertIndex, setDragInsertIndex] = useState<number | null>(null);
  const [currentPage] = useState<number>(1);
  const [selectedEvent, setSelectedEvent] = useState<EventType | null>(null);

  // Nuevo estado para el toggle de hideCards
  const [hideCards, setHideCards] = useState<boolean>(false);

  const { group_id, id } = useParams();
  const queryClient = useQueryClient();
  const { viewsList } = useViews();

  const { isLoading: loadingObjectDataModel, data: objectDataModel } = useQuery(
    {
      queryKey: ["object-data-model-view-maker"],
      queryFn: () =>
        objectDataService.listObjectData(
          selectedTenant?.id || "",
          selectedProject?.id || "",
        ),
    },
  );

  const { data: eventList } = useQuery({
    queryKey: ["event-types-from-objects-modeler"],
    queryFn: () =>
      eventsService.listEvents(
        selectedTenant?.id ?? "",
        selectedProject?.id ?? "",
        currentPage,
        10,
      ),
  });

  const { isLoading: loadingView, data: viewData } = useQuery({
    queryKey: ["operatorView", group_id, id],
    queryFn: async () =>
      viewsService.getViewById(
        selectedTenant?.id || "",
        selectedProject?.id || "",
        group_id || "",
        id || "",
      ),
  });

  const handleDragStart = useCallback((event: DragStartEvent) => {
    setActiveId(event.active.id as string);
    setDragInsertIndex(null);
  }, []);

  // Usar la lógica de detección que funcionaba bien en la versión anterior
  const handleDragOver = useCallback(
    (event: DragOverEvent) => {
      const { active, over, delta } = event;

      if (!over) {
        setDragInsertIndex(null);
        return;
      }

      // Solo procesar si estamos arrastrando nuevos componentes/objetos
      if (
        !(
          active.data.current?.type === "component" ||
          active.data.current?.type === "object"
        )
      ) {
        setDragInsertIndex(null);
        return;
      }

      // Si arrastramos sobre el canvas vacío, insertar al final
      if (over.id === "canvas") {
        setDragInsertIndex(droppedItems.length);
        return;
      }

      // Si arrastramos sobre cualquier item existente
      const overIndex = droppedItems.findIndex((item) => item.id === over.id);
      if (overIndex !== -1) {
        // Usar el delta.y para determinar si insertar antes o después
        // Si delta.y es negativo (moviendo hacia arriba), insertar antes
        // Si delta.y es positivo (moviendo hacia abajo), insertar después
        const insertIndex = delta.y < 0 ? overIndex : overIndex + 1;
        setDragInsertIndex(Math.min(insertIndex, droppedItems.length));
        return;
      }

      setDragInsertIndex(null);
    },
    [droppedItems],
  );

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;
      setActiveId(null);
      const currentDragInsertIndex = dragInsertIndex; // Capturar el valor antes de resetear
      setDragInsertIndex(null);

      if (!over) return;

      // Función helper para insertar item en posición específica
      const insertItemAtPosition = (
        newItem: DroppedItem,
        insertIndex: number,
      ) => {
        setDroppedItems((prev) => {
          const newItems = [...prev];
          // Usar el insertIndex calculado
          const finalIndex = Math.min(Math.max(0, insertIndex), prev.length);
          newItems.splice(finalIndex, 0, newItem);
          return newItems.map((item, index) => ({
            ...item,
            position: index,
          }));
        });
      };

      // Dropping components to canvas
      if (over.id === "canvas" && active.data.current?.type === "component") {
        const componentType = active.data.current.componentType;

        // Check if submit button already exists
        if (componentType === "submit") {
          const hasSubmit = droppedItems.some((item) => item.type === "submit");
          if (hasSubmit) return;
        }

        let newItem: DroppedItem;
        // USAR el dragInsertIndex capturado o el final de la lista
        const insertIndex =
          currentDragInsertIndex !== null
            ? currentDragInsertIndex
            : droppedItems.length;

        switch (componentType) {
          case "title":
            newItem = {
              id: `title-${Date.now()}`,
              type: "title",
              position: insertIndex,
              content: "Nuevo Título",
            } as DroppedTitle;
            break;
          case "description":
            newItem = {
              id: `description-${Date.now()}`,
              type: "description",
              position: insertIndex,
              content: "Nueva descripción",
            } as DroppedDescription;
            break;
          case "submit":
            newItem = {
              id: `submit-${Date.now()}`,
              type: "submit",
              position: insertIndex,
              content: "Enviar",
            } as DroppedSubmit;
            break;
          default:
            return;
        }

        insertItemAtPosition(newItem, insertIndex);
        return;
      }

      // Dropping components on existing items (insert at calculated position)
      if (
        active.data.current?.type === "component" &&
        droppedItems.some((item) => item.id === over.id)
      ) {
        const componentType = active.data.current.componentType;

        // Usar dragInsertIndex si está disponible, sino insertar al final
        const insertIndex =
          currentDragInsertIndex !== null
            ? currentDragInsertIndex
            : droppedItems.length;

        // Check if submit button already exists
        if (componentType === "submit") {
          const hasSubmit = droppedItems.some((item) => item.type === "submit");
          if (hasSubmit) return;
        }

        let newItem: DroppedItem;

        switch (componentType) {
          case "title":
            newItem = {
              id: `title-${Date.now()}`,
              type: "title",
              position: insertIndex,
              content: "Nuevo Título",
            } as DroppedTitle;
            break;
          case "description":
            newItem = {
              id: `description-${Date.now()}`,
              type: "description",
              position: insertIndex,
              content: "Nueva descripción",
            } as DroppedDescription;
            break;
          case "submit":
            newItem = {
              id: `submit-${Date.now()}`,
              type: "submit",
              position: insertIndex,
              content: "Enviar",
            } as DroppedSubmit;
            break;
          default:
            return;
        }

        insertItemAtPosition(newItem, insertIndex);
        return;
      }

      // Dropping objects to canvas
      if (over.id === "canvas" && active.data.current?.type === "object") {
        const objectToAdd = active.data.current.object as ObjectDataTableType;

        const isAlreadyDropped = droppedItems.some(
          (item) =>
            item.type === "object" &&
            (item as DroppedObject).originalObject.id === objectToAdd.id,
        );

        if (!isAlreadyDropped) {
          // USAR el dragInsertIndex capturado o el final de la lista
          const insertIndex =
            currentDragInsertIndex !== null
              ? currentDragInsertIndex
              : droppedItems.length;

          const newDroppedObject: DroppedObject = {
            id: `dropped-${objectToAdd.id}-${Date.now()}`,
            type: "object",
            originalObject: objectToAdd,
            position: insertIndex,
            fields: objectToAdd.columns.map(
              (column, index): DroppedObjectField => ({
                id: `field-${column.id}-${objectToAdd.id}-${Date.now()}`,
                column_id: column.id,
                field_name: column.name,
                display_name: column.display_name,
                field_type: column.data_type,
                is_required: false,
                is_primary_key: column.is_primary_key || false,
                position: index,
                length: column.length ?? "",
              }),
            ),
          };

          insertItemAtPosition(newDroppedObject, insertIndex);
        }
        return;
      }

      // Dropping objects on existing items (insert at calculated position)
      if (
        active.data.current?.type === "object" &&
        droppedItems.some((item) => item.id === over.id)
      ) {
        const objectToAdd = active.data.current.object as ObjectDataTableType;

        // Usar dragInsertIndex si está disponible, sino insertar al final
        const insertIndex =
          currentDragInsertIndex !== null
            ? currentDragInsertIndex
            : droppedItems.length;

        const isAlreadyDropped = droppedItems.some(
          (item) =>
            item.type === "object" &&
            (item as DroppedObject).originalObject.id === objectToAdd.id,
        );

        if (!isAlreadyDropped) {
          const newDroppedObject: DroppedObject = {
            id: `dropped-${objectToAdd.id}-${Date.now()}`,
            type: "object",
            originalObject: objectToAdd,
            position: insertIndex,
            fields: objectToAdd.columns.map(
              (column, index): DroppedObjectField => ({
                id: `field-${column.id}-${objectToAdd.id}-${Date.now()}`,
                column_id: column.id,
                field_name: column.name,
                display_name: column.display_name,
                field_type: column.data_type,
                is_required: false,
                is_primary_key: column.is_primary_key || false,
                position: index,
                length: column.length ?? "",
              }),
            ),
          };
          insertItemAtPosition(newDroppedObject, insertIndex);
        }
        return;
      }
      if (
        (active.data.current?.type === "dropped" ||
          active.data.current?.type === "title" ||
          active.data.current?.type === "description" ||
          active.data.current?.type === "submit") &&
        (over.data.current?.type === "dropped" ||
          over.data.current?.type === "title" ||
          over.data.current?.type === "description" ||
          over.data.current?.type === "submit")
      ) {
        const activeIndex = droppedItems.findIndex(
          (item) => item.id === active.id,
        );
        const overIndex = droppedItems.findIndex((item) => item.id === over.id);

        if (activeIndex !== overIndex) {
          const reorderedItems = arrayMove(
            droppedItems,
            activeIndex,
            overIndex,
          );
          const updatedItems = reorderedItems.map((item, index) => ({
            ...item,
            position: index,
          }));
          setDroppedItems(updatedItems);
        }
        return;
      }

      // Reordering fields within the same object
      if (
        active.data.current?.type === "field" &&
        over.data.current?.type === "field"
      ) {
        const activeField = active.data.current.field as DroppedObjectField;
        const overField = over.data.current.field as DroppedObjectField;
        const activeObjectId = active.data.current.droppedObjectId as string;
        const overObjectId = over.data.current.droppedObjectId as string;

        if (activeObjectId === overObjectId) {
          setDroppedItems((prev) =>
            prev.map((item) => {
              if (item.type === "object" && item.id === activeObjectId) {
                const objectItem = item as DroppedObject;
                const activeIndex = objectItem.fields.findIndex(
                  (field) => field.id === activeField.id,
                );
                const overIndex = objectItem.fields.findIndex(
                  (field) => field.id === overField.id,
                );

                if (activeIndex !== overIndex) {
                  const reorderedFields = arrayMove(
                    objectItem.fields,
                    activeIndex,
                    overIndex,
                  );
                  const updatedFields = reorderedFields.map((field, index) => ({
                    ...field,
                    position: index,
                  }));

                  return {
                    ...objectItem,
                    fields: updatedFields,
                  };
                }
              }
              return item;
            }),
          );
        }
      }
    },
    [droppedItems, dragInsertIndex],
  );

  const removeDroppedItem = useCallback((id: string) => {
    setDroppedItems((prev) =>
      prev
        .filter((item) => item.id !== id)
        .map((item, index) => ({
          ...item,
          position: index,
        })),
    );
  }, []);

  const updateItemContent = useCallback((id: string, content: string) => {
    setDroppedItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, content } : item)),
    );
  }, []);

  const updateFieldValue = useCallback((fieldId: string, value: string) => {
    console.log(`Field ${fieldId} updated with value: ${value}`);
  }, []);

  const generateFormData = useCallback((): FormData => {
    const sortedItems = droppedItems.sort((a, b) => a.position - b.position);

    // Separar objetos de otros componentes
    const objectItems = sortedItems.filter(
      (item) => item.type === "object",
    ) as DroppedObject[];
    const allComponents = sortedItems.map((item) => {
      const baseComponent = {
        id: item.id,
        type: item.type,
        position: item.position,
        content:
          item.type === "title"
            ? (item as DroppedTitle).content
            : item.type === "description"
              ? (item as DroppedDescription).content
              : item.type === "submit"
                ? (item as DroppedSubmit).content
                : undefined,
      };

      if (item.type === "object") {
        const objItem = item as DroppedObject;
        return {
          ...baseComponent,
          object_id: objItem.originalObject.id,
          object_name: objItem.originalObject.name,
          display_name: objItem.originalObject.display_name,
          fields: objItem.fields.sort((a, b) => a.position - b.position),
        };
      }

      return baseComponent;
    });

    return {
      name: "",
      description: "",
      components: allComponents,
      // Mantener compatibilidad con estructura anterior
      objects: objectItems.map((objItem) => ({
        id: objItem.id,
        object_id: objItem.originalObject.id,
        object_name: objItem.originalObject.name,
        display_name: objItem.originalObject.display_name,
        position: objItem.position,
        fields: objItem.fields.sort((a, b) => a.position - b.position),
      })),
    };
  }, [droppedItems]);

  const handleSearchObject = useCallback(
    (term: string) => {
      setSearchObjectTerm(term);
      if (term.trim() === "") {
        setObjects(objectsCopy);
      } else {
        const filteredObjects = objectsCopy.filter(
          (obj) =>
            obj.name.toLowerCase().includes(term.toLowerCase()) ||
            obj.display_name.toLowerCase().includes(term.toLowerCase()),
        );
        setObjects(filteredObjects);
      }
    },
    [objectsCopy],
  );

  const updateView = useMutation({
    mutationFn: (data: ViewType) =>
      viewsService.updateView(
        selectedProject?.tenant_id,
        selectedProject?.id,
        group_id,
        id,
        data,
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["views"],
      });
      showToast("success", "Actualizado correctamente");
    },
    onError: (error) => {
      console.error("Error updating view", error);
      showToast("error", "Error actualizando");
    },
  });

  const handleSaveForm = () => {
    const formData = generateFormData();
    const viewToUpdate = viewsList?.data.find((view) => view._id === id);
    if (!viewToUpdate) {
      console.error("Vista no encontrada con id:", id);
      showToast("error", "No se encontró la vista a actualizar");
      return;
    }

    const payload: ViewType = {
      ...viewToUpdate,
      components: formData.components,
      objects: formData.objects,
      hide_show_cards: hideCards,
    };

    updateView.mutate(payload);
  };

  const convertViewDataToDroppedItems = useCallback(
    (viewData: ViewType): DroppedItem[] => {
      const items: DroppedItem[] = [];

      // Convertir componentes
      if (viewData.components) {
        viewData.components.forEach((component) => {
          switch (component.type) {
            case "title":
              items.push({
                id: component.id,
                type: "title",
                position: component.position,
                content: component.content,
              } as DroppedTitle);
              break;
            case "description":
              items.push({
                id: component.id,
                type: "description",
                position: component.position,
                content: component.content,
              } as DroppedDescription);
              break;
            case "submit":
              items.push({
                id: component.id,
                type: "submit",
                position: component.position,
                content: component.content,
              } as DroppedSubmit);
              break;
            case "object": {
              // Necesitamos encontrar el objeto original para crear el DroppedObject
              const originalObject = objects.find(
                (obj) => obj.id === component.id,
              );
              if (originalObject && component.fields) {
                items.push({
                  id: component.id,
                  type: "object",
                  originalObject: originalObject,
                  position: component.position,
                  fields: component.fields.map((field) => ({
                    id: field.id,
                    column_id: field.column_id,
                    field_name: field.field_name,
                    display_name: field.display_name,
                    field_type: field.field_type,
                    is_required: field.is_required,
                    is_primary_key: field.is_primary_key,
                    position: field.position,
                  })),
                } as DroppedObject);
              }
              break;
            }
          }
        });
      }

      // Convertir objetos (para compatibilidad con estructura anterior)
      if (viewData.objects) {
        viewData.objects.forEach((obj) => {
          // Solo agregar si no existe ya un componente con el mismo id
          if (!items.find((item) => item.id === obj.id)) {
            const originalObject = objects.find(
              (origObj) => origObj.id === obj.object_id,
            );
            if (originalObject) {
              items.push({
                id: obj.id,
                type: "object",
                originalObject: originalObject,
                position: obj.position,
                fields: obj.fields.map((field) => ({
                  id: field.id,
                  column_id: field.column_id,
                  field_name: field.field_name,
                  display_name: field.display_name,
                  field_type: field.field_type,
                  is_required: field.is_required,
                  is_primary_key: field.is_primary_key,
                  position: field.position,
                })),
              } as DroppedObject);
            }
          }
        });
      }

      // Ordenar por posición
      return items.sort((a, b) => a.position - b.position);
    },
    [objects],
  );

  useEffect(() => {
    if (objectDataModel) {
      setObjects(objectDataModel?.data.at(0)?.tables || []);
      setObjectsCopy(objectDataModel?.data.at(0)?.tables || []);
    }
  }, [objectDataModel]);

  useEffect(() => {
    if (viewData && objects.length > 0) {
      const initialDroppedItems = convertViewDataToDroppedItems(viewData);
      setDroppedItems(initialDroppedItems);

      // Recuperar el estado del toggle desde viewData
      if (viewData.hide_show_cards !== undefined) {
        setHideCards(viewData.hide_show_cards);
      }
    }
  }, [viewData, objects, convertViewDataToDroppedItems]);

  return {
    loadingView,
    viewData,
    loadingObjectDataModel,
    objectDataModel,
    droppedItems,
    activeId,
    objects,
    objectsCopy,
    searchObjectTerm,
    dragInsertIndex,
    eventList,
    selectedEvent,
    setSelectedEvent,
    // Exportar el estado y función del toggle
    hideCards,
    setHideCards,
    handleDragStart,
    handleDragOver,
    handleDragEnd,
    removeDroppedItem,
    updateItemContent,
    updateFieldValue,
    generateFormData,
    handleSaveForm,
    handleSearchObject,
  };
};

export default useViewMaker;
