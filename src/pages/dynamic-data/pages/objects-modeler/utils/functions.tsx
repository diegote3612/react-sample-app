import { UseFormReturn } from "react-hook-form";
import { ColumnDef } from "@tanstack/react-table";

import ln_en, { Language } from "./dictionary/language_en";
import ln_es from "./dictionary/language_es";

import EventFlowPreview from "../components/object-management/events-form/EventFlowPreview";

import { Edge, GeneralFormDataType, Table } from "../interfaces/objectModeler";
import { EventType } from "@/services/interfaces/events";
import { Checkbox } from "@/components/ui/checkbox";

/**
 * Returns the dictionary structure according to the current language
 * @param language - The language to use
 * @returns The dictionary of the app
 */
export const getDictionary = (language: string) => {
  switch (language) {
    case "es":
      return ln_es;
    case "en":
      return ln_en;
    default:
      return ln_es;
  }
};

/**
 * Transforms table data into React Flow nodes
 * @param tables Array of table data objects
 * @returns Array of React Flow node objects
 */
export const transformTablesToNodes = (tables: Table[]) => {
  return tables.map((table) => ({
    id: table.id,
    type: "objectNode",
    data: {
      name: table.name,
      display_name: table.display_name,
      label: table.name,
      columns: table.columns,
    },
    position: table.position,
  }));
};

/**
 * Transforms edge data into React Flow edges with proper markers
 * @param edges Array of edge data objects
 * @returns Array of React Flow edge objects
 */
export const transformDataToEdges = (edges: Edge[]): Edge[] => {
  return edges.map((edge) => {
    const { markerStart, markerEnd } = getMarkerType(edge);

    return {
      id: edge.id,
      source: edge.source,
      sourceHandle: edge.sourceHandle,
      target: edge.target,
      targetHandle: edge.targetHandle,
      selected: edge.selected,
      type: "edgeRelation",
      markerEnd,
      markerStart,
      relationType: edge.relationType,
    };
  });
};

/**
 * Returns the marker type for the edge according to the relation type
 * @param edge - The edge to get the marker type
 * @param isSelected - Whether the edge is selected
 * @returns The marker type for the edge
 */
export const getMarkerType = (edge: Edge, isSelected = false) => {
  let markerStart, markerEnd;
  const state = isSelected ? "selected" : "default";

  // Determine the correct marker based on the relationship
  switch (edge.relationType) {
    case "one-to-many":
      // Ensure "one" side is at the source and "many" side is at the target
      markerStart = `one-relation-marker-right-${state}`;
      markerEnd = `many-relation-marker-left-${state}`;
      break;
    case "many-to-one":
      // Inverse of one-to-many
      markerStart = `many-relation-marker-right-${state}`;
      markerEnd = `one-relation-marker-left-${state}`;
      break;
    case "one-to-one":
      markerStart = `one-relation-marker-right-${state}`;
      markerEnd = `one-relation-marker-left-${state}`;
      break;
    case "many-to-many":
      markerStart = `many-relation-marker-right-${state}`;
      markerEnd = `many-relation-marker-left-${state}`;
      break;
    default:
      // Default fallback
      markerStart = `one-relation-marker-right-${state}`;
      markerEnd = `many-relation-marker-left-${state}`;
  }

  return { markerStart, markerEnd };
};

/**
 * Gets the form associated with a specific step index
 * @param index - The index of the step
 * @param generalForm - The general information form
 * @returns The form associated with the step
 */
export const getFormByIndex = (
  index: number,
  generalForm: UseFormReturn<GeneralFormDataType>,
) => {
  switch (index) {
    case 0:
      return generalForm;
    default:
      return generalForm;
  }
};

/**
 * Determines if a specific step is accessible based on the validity of previous steps
 * @param stepIndex - The index of the step to check
 * @returns Whether the step is accessible
 */
export const isStepAccessible = (
  stepIndex: number,
  generalForm: UseFormReturn<GeneralFormDataType>,
): boolean => {
  if (stepIndex === 0) return true;

  for (let i = 0; i < stepIndex; i++) {
    const form = getFormByIndex(i, generalForm);
    if (
      !form ||
      !form.formState.isValid ||
      generalForm.watch("columns").length === 0
    ) {
      return false;
    }
  }
  return true;
};

/**
 * Returns the columns for the events flows table
 * @param dictionary - The dictionary to use
 * @returns The columns for the events flows table
 */
export const getEventsTableColumns = (
  dictionary: Language,
): ColumnDef<EventType>[] => {
  return [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() && "indeterminate")
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "name",
      header: dictionary.objectManagement.eventsForm.eventTable.columns.name,
      cell: ({ row }) => <div>{row.getValue("name")}</div>,
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const eventFlow = row.original;

        return (
          <div className="flex justify-end space-x-2">
            <EventFlowPreview eventFlow={eventFlow} />
          </div>
        );
      },
    },
  ];
};
