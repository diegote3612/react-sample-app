import React from "react";
import { UseFormReturn } from "react-hook-form";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

import { isStepAccessible } from "../../utils/functions";

import {
  GeneralInfoFormDataType,
  RolesFormDataType,
  Step,
} from "../../interfaces/templates";

interface Props {
  steps: Step[];
  selectedStep: Step;
  generalInfoForm: UseFormReturn<GeneralInfoFormDataType>;
  rolesForm: UseFormReturn<RolesFormDataType>;
  setSelectedStep: (step: Step) => void;
}

const Steps = ({
  steps,
  selectedStep,
  generalInfoForm,
  rolesForm,
  setSelectedStep,
}: Props) => {
  /**
   * Handles the click on a step
   * @param step - The step clicked
   * @param index - The index of the step
   */
  const handleStepClick = (step: Step, index: number) => {
    if (isStepAccessible(index, generalInfoForm, rolesForm)) {
      setSelectedStep(step);
    }
  };

  return (
    <div>
      <Breadcrumb className="px-4 my-2">
        <BreadcrumbList>
          {steps.map((step, index) => (
            <React.Fragment key={step.id}>
              {index > 0 && <BreadcrumbSeparator />}
              <BreadcrumbItem>
                {step.id === selectedStep.id ? (
                  <BreadcrumbPage>{step.title}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink
                    className={
                      isStepAccessible(index, generalInfoForm, rolesForm)
                        ? ""
                        : "opacity-50 cursor-not-allowed"
                    }
                    onClick={() => handleStepClick(step, index)}
                  >
                    {step.title}
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </React.Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
};

export default Steps;
