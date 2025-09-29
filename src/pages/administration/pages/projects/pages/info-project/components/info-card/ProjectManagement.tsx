import { useState } from "react";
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

import GeneralInfoForm from "./GeneralInfoForm";

import { getDictionary } from "../../utils/functions";
import { useUiStore } from "@/store/uiStore";

import { ProjectType } from "@/services/interfaces/projects";
import { GeneralInfoFormDataType } from "../../interfaces/projects";

interface Props {
  project?: ProjectType;
  generalInfoForm: UseFormReturn<GeneralInfoFormDataType>;
  loadingSubmit?: boolean;
  handleSubmitGeneralInfoForm: (
    generalInfoForm: GeneralInfoFormDataType,
  ) => void;
}

const ProjectManagement = ({
  project,
  loadingSubmit,
  generalInfoForm,
  handleSubmitGeneralInfoForm,
}: Props) => {
  const lang = useUiStore((state) => state.language);
  const dictionary = getDictionary(lang);
  const [open, setOpen] = useState(false);

  // Si es edición, crea formularios únicos

  const handleSheetOpenChange = (isOpen: boolean) => {
    // Only allow closing if we're not in the middle of submitting
    if (!isOpen && loadingSubmit) {
      return;
    }
    setOpen(isOpen);
  };

  return (
    <Sheet open={open} onOpenChange={handleSheetOpenChange}>
      <SheetTrigger asChild>
        <Button id={`edit-${project?.id}`} variant="outline">
          {dictionary.infoCard.edit}
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader className="pb-0">
          <SheetTitle>{dictionary.projectsManagement.titleUpdate}</SheetTitle>
          <SheetDescription />
        </SheetHeader>
        <GeneralInfoForm
          generalInfoForm={generalInfoForm}
          setOpen={setOpen}
          handleSubmitGeneralInfoForm={handleSubmitGeneralInfoForm}
        />
      </SheetContent>
    </Sheet>
  );
};

export default ProjectManagement;
