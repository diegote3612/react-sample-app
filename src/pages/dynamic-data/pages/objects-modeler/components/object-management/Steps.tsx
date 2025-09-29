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

import { GeneralFormDataType, Step } from "../../interfaces/objectModeler";

import { isStepAccessible } from "../../utils/functions";

interface Props {
  steps: Step[];
  selectedStep: Step;
  generalForm: UseFormReturn<GeneralFormDataType>;
  setSelectedStep: (step: Step) => void;
}

const Steps = ({
  steps,
  selectedStep,
  generalForm,
  setSelectedStep,
}: Props) => {
  /**
   * Handles the click on a step
   * @param step - The step clicked
   * @param index - The index of the step
   */
  const handleStepClick = (step: Step, index: number) => {
    if (isStepAccessible(index, generalForm)) {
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
                      isStepAccessible(index, generalForm)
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
