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

import Steps from "./Steps";
import GeneralInfoForm from "./GeneralInfoForm";
import RolesForm from "./RolesForm";

import { Language } from "../../utils/dictionary/language_en";

import { Pencil, Plus } from "lucide-react";
import {
  GeneralInfoFormDataType,
  RolesFormDataType,
} from "../../interfaces/templates";
import { TemplateType } from "@/services/interfaces/templates";
import { STEPS_IDS } from "../../utils/constants";

interface Props {
  type: "update" | "create";
  template?: TemplateType;
  dictionary: Language;
  generalInfoForm: UseFormReturn<GeneralInfoFormDataType>;
  rolesForm: UseFormReturn<RolesFormDataType>;
  handleSubmitGeneralInfoForm: (data: GeneralInfoFormDataType) => void;
  handleSubmitRolesForm: (data: RolesFormDataType) => void;
}

const TemplateManagement = ({
  type,
  template,
  dictionary,
  generalInfoForm,
  rolesForm,
  handleSubmitGeneralInfoForm,
  handleSubmitRolesForm,
}: Props) => {
  const steps = dictionary.templateManagement.form.steps;

  const [open, setOpen] = useState(false);
  const [selectedStep, setSelectedStep] = useState(steps[0]);

  const title =
    type === "update"
      ? dictionary.templateManagement.titleUpdate
      : dictionary.templateManagement.titleCreate;

  /**
   *  Handles the change of the open state of the sheet
   * @param isOpen
   */
  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);

    if (!isOpen) {
      generalInfoForm.reset();
      rolesForm.reset();
      setSelectedStep(steps[0]);
    }
  };

  return (
    <Sheet open={open} onOpenChange={handleOpenChange}>
      <SheetTrigger asChild>
        <Button
          id={`update-${template?.id}`}
          size={type == "update" ? "sm" : "default"}
          variant={type == "update" ? "outline" : "default"}
          className={type == "update" ? "rounded-full" : ""}
        >
          {type == "update" ? (
            <Pencil />
          ) : (
            <div className="flex">
              <Plus size={16} />
              {dictionary.templatesTable.addTemplate}
            </div>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader className="pb-0">
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription />
        </SheetHeader>
        <Steps
          steps={steps}
          selectedStep={selectedStep}
          generalInfoForm={generalInfoForm}
          rolesForm={rolesForm}
          setSelectedStep={setSelectedStep}
        />
        {selectedStep.id === STEPS_IDS.GENERAL && (
          <GeneralInfoForm
            generalInfoForm={generalInfoForm}
            dictionary={dictionary}
            setSelectedStep={setSelectedStep}
            handleSubmitGeneralInfoForm={handleSubmitGeneralInfoForm}
          />
        )}
        {selectedStep.id === STEPS_IDS.ROLES && (
          <RolesForm
            generalInfoForm={generalInfoForm}
            rolesForm={rolesForm}
            dictionary={dictionary}
            setOpen={setOpen}
            setSelectedStep={setSelectedStep}
            handleSubmitRolesForm={handleSubmitRolesForm}
          />
        )}
      </SheetContent>
    </Sheet>
  );
};

export default TemplateManagement;
