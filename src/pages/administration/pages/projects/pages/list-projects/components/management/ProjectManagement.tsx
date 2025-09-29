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

import { GeneralInfoFormDataType } from "../../interfaces/projects";
import { ProjectType } from "@/services/interfaces/projects";

interface Props {
  open: boolean;
  project?: ProjectType;
  dictionary: Language;
  generalInfoForm: UseFormReturn<GeneralInfoFormDataType>;
  loadingSubmit?: boolean;
  handleSubmitGeneralInfoForm: (
    generalInfoForm: GeneralInfoFormDataType,
  ) => void;
  onOpenChange: (open: boolean) => void;
}

const ProjectManagement = ({
  open,
  dictionary,
  loadingSubmit,
  generalInfoForm,
  handleSubmitGeneralInfoForm,
  onOpenChange,
}: Props) => {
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
          <SheetTitle>{dictionary.projectsManagement.titleCreate}</SheetTitle>
          <SheetDescription />
        </SheetHeader>
        <GeneralInfoForm
          generalInfoForm={generalInfoForm}
          dictionary={dictionary}
          handleSubmitGeneralInfoForm={handleSubmitGeneralInfoForm}
        />
      </SheetContent>
    </Sheet>
  );
};

export default ProjectManagement;
