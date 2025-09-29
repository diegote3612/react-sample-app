import { UseFormReturn } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { Language } from "../../utils/dictionary/language_en";
import { EventTypeFormDataType } from "../../interfaces/event-types";

import { Pencil, Plus } from "lucide-react";
import { EventType } from "@/services/interfaces/events.ts";
import EventTypeForm from "@/pages/system/pages/event-types/components/event-types-managment/EventTypeForm.tsx";

interface Props {
  type: "update" | "create";
  event?: EventType;
  dictionary: Language;
  eventTypeForm: UseFormReturn<EventTypeFormDataType>;
  handleSubmitEventTypeForm: (data: EventTypeFormDataType) => void;
  setSelectedEventType: React.Dispatch<React.SetStateAction<EventType | null>>;
  loadingSubmit?: boolean;
  setOpenEventTypeManagment: (open: boolean) => void;
  openEventTypeManagment: boolean;
}

const EventManagement = ({
  type,
  event,
  dictionary,
  eventTypeForm,
  setSelectedEventType,
  handleSubmitEventTypeForm,
  loadingSubmit,
  setOpenEventTypeManagment,
  openEventTypeManagment,
}: Props) => {
  const title =
    type === "update"
      ? dictionary.eventManagement.titleUpdate
      : dictionary.eventManagement.titleCreate;

  /**
   * Handle submit event type form
   * @param data - Event type form data
   */
  const handleSheetOpenChange = (isOpen: boolean) => {
    // Only allow closing if we're not in the middle of submitting
    if (!isOpen && loadingSubmit) {
      return;
    }
    setOpenEventTypeManagment(isOpen);
  };

  const cleanSelectedEventType = () => {
    setSelectedEventType(null);
    eventTypeForm.reset({ name: "", description: "" });
  };

  return (
    <Sheet open={openEventTypeManagment} onOpenChange={handleSheetOpenChange}>
      <SheetTrigger asChild>
        <Button
          id={`update-${event?._id}`}
          size={type == "update" ? "sm" : "default"}
          variant={type == "update" ? "outline" : "default"}
          className={type == "update" ? "rounded-full" : ""}
          onClick={
            type === "update"
              ? (e) => {
                  e.stopPropagation();
                  if (setSelectedEventType)
                    setSelectedEventType(event as EventType);
                }
              : cleanSelectedEventType
          }
        >
          {type == "update" ? (
            <Pencil />
          ) : (
            <div className="flex">
              <Plus size={16} />
              {dictionary.eventTypesTable.addEventType}
            </div>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent>
        <div onClick={(e) => e.stopPropagation()}>
          <SheetHeader className="pb-0">
            <SheetTitle>{title}</SheetTitle>
            <SheetDescription>
              {dictionary.eventManagement.description}
            </SheetDescription>
          </SheetHeader>
          <EventTypeForm
            eventTypeForm={eventTypeForm}
            dictionary={dictionary}
            setOpen={setOpenEventTypeManagment}
            handleSubmitGeneralInfoForm={handleSubmitEventTypeForm}
          />
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default EventManagement;
