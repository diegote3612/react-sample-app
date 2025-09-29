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
import { GeneralInfoFormDataType } from "../../interfaces/views";

interface Props {
  open: boolean;
  type: "create" | "edit";
  dictionary: Language;
  generalInfoForm: UseFormReturn<GeneralInfoFormDataType>;
  loadingSubmit?: boolean;
  loadingView?: boolean;
  setOpenViewManagement: (open: boolean) => void;
  handleSubmitGeneralInfoForm: (
    generalInfoForm: GeneralInfoFormDataType,
  ) => void;
  onOpenChange: (open: boolean) => void;
}

const ViewManagement = ({
  type,
  open,
  dictionary,
  loadingSubmit,
  generalInfoForm,
  setOpenViewManagement,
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
            <SheetTitle>{dictionary.viewsManagement.titleCreate}</SheetTitle>
            <SheetDescription />
          </SheetHeader>
          <GeneralInfoForm
            generalInfoForm={generalInfoForm}
            dictionary={dictionary}
            setOpen={setOpenViewManagement}
            handleSubmitGeneralInfoForm={handleSubmitGeneralInfoForm}
          />
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default ViewManagement;
