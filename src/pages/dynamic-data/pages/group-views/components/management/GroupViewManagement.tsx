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
import { GeneralInfoFormDataType } from "../../interfaces/group-views";

interface Props {
  open: boolean;
  type: "create" | "edit";
  dictionary: Language;
  generalInfoForm: UseFormReturn<GeneralInfoFormDataType>;
  loadingSubmit?: boolean;
  setOpenGroupViewManagement: (open: boolean) => void;
  handleSubmitGeneralInfoForm: (
    generalInfoForm: GeneralInfoFormDataType,
  ) => void;
  onOpenChange: (open: boolean) => void;
}

const GroupViewManagement = ({
  open,
  type,
  dictionary,
  loadingSubmit,
  generalInfoForm,
  setOpenGroupViewManagement,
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
        <SheetHeader className="pb-0">
          <SheetTitle>{dictionary.groupViewsManagement.titleCreate}</SheetTitle>
          <SheetDescription />
        </SheetHeader>
        <GeneralInfoForm
          generalInfoForm={generalInfoForm}
          dictionary={dictionary}
          setOpen={setOpenGroupViewManagement}
          handleSubmitGeneralInfoForm={handleSubmitGeneralInfoForm}
        />
      </SheetContent>
    </Sheet>
  );
};

export default GroupViewManagement;
