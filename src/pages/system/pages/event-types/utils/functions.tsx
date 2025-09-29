import { UseFormReturn } from "react-hook-form";
import { ColumnDef } from "@tanstack/react-table";

import DeleteModal from "../components/event-types-table/DeleteModal";
import EventManagement from "../components/event-types-table/EventManagement";

import ln_en, { Language } from "./dictionary/language_en";
import ln_es from "./dictionary/language_es";

import { EventTypeFormDataType } from "../interfaces/event-types";
import { EventType } from "@/services/interfaces/events.ts";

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
 * Returns the status label for the event type
 * @param status - The status of the event type
 * @param dictionary - The dictionary to use
 * @returns The status label for the event type
 */
export const getEventTypeStatusLabel = (
  status: string,
  dictionary: Language,
) => {
  switch (status) {
    case "done":
      return dictionary.eventTypesTable.status.done;

    case "in_progress":
      return dictionary.eventTypesTable.status.in_progress;

    case "inactive":
      return dictionary.eventTypesTable.status.inactive;

    default:
      return "-";
  }
};

/**
 * Returns the columns for the event types table
 * @param dictionary - The dictionary to use
 * @returns The columns for the event types table
 */
export const getEventTypesTableColumns = (
  dictionary: Language,
  eventTypeForm: UseFormReturn<EventTypeFormDataType>,
  handleSubmitEventTypeForm: (data: EventTypeFormDataType) => void,
  handleDeleteEventType: (eventTypeID: string) => void,
  setSelectedEventType: React.Dispatch<React.SetStateAction<EventType | null>>,
  openEventTypeManagment: boolean,
  setOpenEventTypeManagment: (open: boolean) => void,
  loadingSubmit?: boolean,
): ColumnDef<EventType>[] => [
  {
    accessorKey: "name",
    header: dictionary.eventTypesTable.colums.name,
  },
  {
    accessorKey: "status",
    header: dictionary.eventTypesTable.colums.status,
    cell: ({ row }) => {
      const event = row.original;

      return (
        <span className="font-semibold">
          {getEventTypeStatusLabel(event.status, dictionary)}
        </span>
      );
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const event = row.original;

      return (
        <div
          className="flex space-x-2 justify-end"
          onClick={(e) => e.stopPropagation()}
        >
          <EventManagement
            type="update"
            event={event}
            dictionary={dictionary}
            eventTypeForm={eventTypeForm}
            handleSubmitEventTypeForm={handleSubmitEventTypeForm}
            setSelectedEventType={setSelectedEventType}
            loadingSubmit={loadingSubmit}
            setOpenEventTypeManagment={setOpenEventTypeManagment}
            openEventTypeManagment={openEventTypeManagment}
          />
          <DeleteModal
            event={event}
            dictionary={dictionary}
            handleDeleteEventType={handleDeleteEventType}
          />
        </div>
      );
    },
  },
];
