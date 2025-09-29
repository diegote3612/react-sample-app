import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useEffect } from "react";

import { GeneralInfoForm, FlowNode } from "../interfaces/event-flow";

interface Props {
  selectedNode: FlowNode | null;
  onNodeUpdate: (nodeId: string, data: Partial<GeneralInfoForm>) => void;
}

const useActionNode = ({ selectedNode, onNodeUpdate }: Props) => {
  const generalInfoFormSchema = z.object({
    label: z.string().nonempty("Label is required"),
    description: z.string().optional(),
  });

  const generalInfoForm = useForm<GeneralInfoForm>({
    resolver: zodResolver(generalInfoFormSchema),
    defaultValues: {
      label: "",
      description: "",
    },
  });

  /**
   * Handles the submission of the action general info form
   * @param data - The form data containing label and description
   */
  const handleSubmitActionGeneralInfo = (data: GeneralInfoForm) => {
    if (!selectedNode) return;

    onNodeUpdate(selectedNode.id, data);
  };

  useEffect(() => {
    if (selectedNode?.type === "actionNode") {
      generalInfoForm.reset({
        label: selectedNode.data.label || "",
        description: selectedNode.data.description || "",
      });
    }
  }, [selectedNode, generalInfoForm]);

  return {
    /* States */
    generalInfoActionForm: generalInfoForm,
    loadingUpdateActionForm: false,

    /* Functions */
    handleSubmitActionGeneralInfo,
  };
};

export default useActionNode;
