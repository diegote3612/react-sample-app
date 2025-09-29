import { UseFormReturn } from "react-hook-form";
import { ColumnDef } from "@tanstack/react-table";

import DeleteModal from "../components/templates-table/DeleteModal";
import TemplateManagement from "../components/management/TemplateManagement";

import {
  GeneralInfoFormDataType,
  RolesFormDataType,
} from "../interfaces/templates";
import ln_en, { Language } from "./dictionary/language_en";
import ln_es from "./dictionary/language_es";
import { TemplateType } from "@/services/interfaces/templates";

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
 * Gets the form associated with a specific step index
 * @param index - The index of the step
 * @param generalInfoForm - The general information form
 * @param rolesForm - The roles form
 * @returns The form associated with the step
 */
export const getFormByIndex = (
  index: number,
  generalInfoForm: UseFormReturn<GeneralInfoFormDataType>,
  rolesForm: UseFormReturn<RolesFormDataType>,
) => {
  switch (index) {
    case 0:
      return generalInfoForm;
    case 1:
      return rolesForm;
    default:
      return generalInfoForm;
  }
};

/**
 * Determines if a specific step is accessible based on the validity of previous steps
 * @param stepIndex - The index of the step to check
 * @param generalInfoForm - The general information form
 * @param rolesForm - The roles form
 * @returns Whether the step is accessible
 */
export const isStepAccessible = (
  stepIndex: number,
  generalInfoForm: UseFormReturn<GeneralInfoFormDataType>,
  rolesForm: UseFormReturn<RolesFormDataType>,
): boolean => {
  if (stepIndex === 0) return true;

  for (let i = 0; i < stepIndex; i++) {
    const form = getFormByIndex(i, generalInfoForm, rolesForm);
    if (!form || !form.formState.isValid) {
      return false;
    }
  }
  return true;
};

/**
 * Returns the columns for the templates table
 * @param dictionary - The dictionary to use
 * @returns The columns for the templates table
 */
export const getTemplatesTableColumns = (
  dictionary: Language,
  generalInfoForm: UseFormReturn<GeneralInfoFormDataType>,
  rolesForm: UseFormReturn<RolesFormDataType>,
  handleSubmitGeneralInfoForm: (data: GeneralInfoFormDataType) => void,
  handleSubmitRolesForm: (data: RolesFormDataType) => void,
): ColumnDef<TemplateType>[] => [
  {
    accessorKey: "name",
    header: dictionary.templatesTable.columns.name,
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const template = row.original;

      return (
        <div className="flex space-x-2 justify-end">
          <TemplateManagement
            type="update"
            template={template}
            dictionary={dictionary}
            generalInfoForm={generalInfoForm}
            rolesForm={rolesForm}
            handleSubmitGeneralInfoForm={handleSubmitGeneralInfoForm}
            handleSubmitRolesForm={handleSubmitRolesForm}
          />
          <DeleteModal template={template} dictionary={dictionary} />
        </div>
      );
    },
  },
];
