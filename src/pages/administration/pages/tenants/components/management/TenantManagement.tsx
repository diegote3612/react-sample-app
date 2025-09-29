import { useEffect, useState } from "react";
import { useForm, UseFormReturn } from "react-hook-form";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import Steps from "./Steps";
import GeneralInfoForm from "./GeneralInfoForm";
import RolesForm from "./RolesForm";

import { Language } from "../../utils/dictionary/language_en";
import {
  GeneralInfoFormDataType,
  RolesFormDataType,
} from "../../interfaces/tenants";
import { TenantType } from "@/services/interfaces/tenants";
import { STEPS_IDS } from "../../utils/constants";

interface Props {
  open: boolean;
  type: "update" | "create";
  tenant?: TenantType;
  dictionary: Language;
  generalInfoForm?: UseFormReturn<GeneralInfoFormDataType>;
  rolesForm?: UseFormReturn<RolesFormDataType>;
  loadingSubmit?: boolean;
  handleSubmitRolesForm: (
    generalInfoForm: GeneralInfoFormDataType,
    rolesForm: RolesFormDataType,
    tenant?: TenantType,
  ) => void;
  onOpenChange: (open: boolean) => void;
}

const TenantManagement = ({
  open,
  tenant,
  type,
  dictionary,
  generalInfoForm,
  loadingSubmit,
  rolesForm,
  handleSubmitRolesForm,
  onOpenChange,
}: Props) => {
  const steps = dictionary.tenantsManagement.form.steps;
  const [selectedStep, setSelectedStep] = useState(steps[0]);

  // Si es edición, crea formularios únicos
  const isUpdate = type === "update";

  const updateGeneralForm = useForm<GeneralInfoFormDataType>({
    defaultValues: {
      name: tenant?.name || "",
      display_name: tenant?.display_name || "",
      description: tenant?.description || "",
    },
  });

  const updateRolesForm = useForm<RolesFormDataType>({
    defaultValues: {
      roles: tenant?.privileges?.map((p) => p.role_grantee) || [],
    },
  });

  const usedGeneralForm = isUpdate ? updateGeneralForm : generalInfoForm!;
  const usedRolesForm = isUpdate ? updateRolesForm : rolesForm!;

  useEffect(() => {
    if (isUpdate && tenant) {
      updateGeneralForm.reset({
        id: tenant.id,
        name: tenant.name,
        display_name: tenant.display_name,
        description: tenant.description,
      });
      updateRolesForm.reset({
        roles: tenant.privileges?.map((p) => p.role_grantee) || [],
      });
    }
  }, [tenant]); // eslint-disable-line react-hooks/exhaustive-deps

  const title = isUpdate
    ? dictionary.tenantsManagement.titleUpdate
    : dictionary.tenantsManagement.titleCreate;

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
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription />
        </SheetHeader>
        <Steps
          steps={steps}
          selectedStep={selectedStep}
          generalInfoForm={usedGeneralForm}
          rolesForm={usedRolesForm}
          setSelectedStep={setSelectedStep}
        />
        {selectedStep.id === STEPS_IDS.GENERAL && (
          <GeneralInfoForm
            generalInfoForm={usedGeneralForm}
            dictionary={dictionary}
            setSelectedStep={setSelectedStep}
          />
        )}
        {selectedStep.id === STEPS_IDS.ROLES && (
          <RolesForm
            tenant={tenant}
            generalInfoForm={usedGeneralForm}
            rolesForm={usedRolesForm}
            dictionary={dictionary}
            setSelectedStep={setSelectedStep}
            loadingSubmit={loadingSubmit}
            handleSubmitRolesForm={handleSubmitRolesForm}
          />
        )}
      </SheetContent>
    </Sheet>
  );
};

export default TenantManagement;
