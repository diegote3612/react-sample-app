import { UseFormReturn } from "react-hook-form";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import GeneralInfoForm from "./GeneralInfoForm";
import { Language } from "../../utils/dictionary/language_en";

import { GeneralInfoFormDataType } from "../../interfaces/event-flows";
import { EventTypeFormDataType } from "@/pages/system/pages/event-types/interfaces/event-types.ts";

interface Props {
  open: boolean;
  type: "create" | "edit";
  dictionary: Language;
  generalInfoForm: UseFormReturn<EventTypeFormDataType>;
  loadingSubmit?: boolean;
  handleSubmitGeneralInfoForm: (
    generalInfoForm: GeneralInfoFormDataType,
  ) => void;
  onOpenChange: (open: boolean) => void;
}

const EventManagement = ({
  open,
  type,
  dictionary,
  loadingSubmit,
  generalInfoForm,
  handleSubmitGeneralInfoForm,
  onOpenChange,
}: Props) => {
  console.log(type);

  return (
    <Sheet
      open={open}
      onOpenChange={(open) => {
        // Prevent closing when loading
        if (!open && loadingSubmit) {
          return;
        }
        onOpenChange(open);
      }}
    >
      <SheetContent
        onPointerDownOutside={(e) => {
          // Prevent closing when clicking outside during loading
          if (loadingSubmit) {
            e.preventDefault();
          }
        }}
        onEscapeKeyDown={(e) => {
          // Prevent closing with Escape key during loading
          if (loadingSubmit) {
            e.preventDefault();
          }
        }}
      >
        <div onClick={(e) => e.stopPropagation()}>
          <SheetHeader className="pb-0">
            <SheetTitle>{dictionary.eventsManagement.titleCreate}</SheetTitle>
            <SheetDescription />
          </SheetHeader>
          <GeneralInfoForm
            generalInfoForm={generalInfoForm}
            dictionary={dictionary}
            handleSubmitGeneralInfoForm={handleSubmitGeneralInfoForm}
          />
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default EventManagement;
