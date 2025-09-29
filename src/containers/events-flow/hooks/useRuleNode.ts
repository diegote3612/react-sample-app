import {
  FlowNode,
  GeneralInfoForm,
} from "@/containers/events-flow/interfaces/event-flow.ts";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";

interface Props {
  selectedNode: FlowNode | null;
  onNodeUpdate: (nodeId: string, data: Partial<GeneralInfoForm>) => void;
}

const useRuleNode = ({ selectedNode, onNodeUpdate }: Props) => {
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
   * Handles the submission of the rule general info form
   * @param data - The form data containing label and description
   */
  const handleSubmitRuleGeneralInfo = (data: GeneralInfoForm) => {
    if (!selectedNode) return;

    // Solo actualizar en memoria, no hacer llamada a API
    onNodeUpdate(selectedNode.id, data);
  };

  useEffect(() => {
    if (selectedNode?.type === "ruleNode") {
      generalInfoForm.reset({
        label: selectedNode.data.label || "",
        description: selectedNode.data.description || "",
      });
    }
  }, [selectedNode, generalInfoForm]);

  return {
    /* States */
    generalInfoRuleForm: generalInfoForm,
    loadingUpdateActionForm: false, // Ya no hay loading individual

    /* Functions */
    handleSubmitRuleGeneralInfo,
  };
};

export default useRuleNode;
