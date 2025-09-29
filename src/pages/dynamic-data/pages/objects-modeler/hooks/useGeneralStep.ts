import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { useUiStore } from "@/store/uiStore";
import { getDictionary } from "../utils/functions";

import { GeneralFormDataType, Node } from "../interfaces/objectModeler";

interface Props {
  nodes: Node[];
  selectedNode: Node | null;
  setNodes: (nodes: Node[]) => void;
}

const useGeneralStep = ({ nodes, selectedNode, setNodes }: Props) => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);

  /* Forms */
  const generalFormSchema = z.object({
    name: z
      .string()
      .nonempty(dictionary.objectManagement.generalForm.errors.name),
    display_name: z
      .string()
      .nonempty(dictionary.objectManagement.generalForm.errors.displayName)
      .refine((val) => /^[A-Z]/.test(val.trim()), {
        message:
          dictionary.objectManagement.generalForm.errors.displayNameCapital,
      })
      .refine((val) => !val.includes("_"), {
        message:
          dictionary.objectManagement.generalForm.errors.displayNameUnderscore,
      }),
    columns: z.array(
      z.object({
        id: z
          .string()
          .nonempty(dictionary.objectManagement.generalForm.errors.columnId),
        name: z
          .string()
          .nonempty(dictionary.objectManagement.generalForm.errors.columnName),
        display_name: z
          .string()
          .nonempty(dictionary.objectManagement.generalForm.errors.displayName),
        data_type: z
          .string()
          .nonempty(dictionary.objectManagement.generalForm.errors.type),
        is_primary_key: z.boolean().optional(),
        length: z.string().optional(),
      }),
    ),
  });

  const generalForm = useForm<GeneralFormDataType>({
    resolver: zodResolver(generalFormSchema),
    defaultValues: {
      name: "",
      display_name: "",
      columns: [],
    },
  });

  const updateSelectedNodeData = (data: GeneralFormDataType) => {
    if (!selectedNode) return;
    const newNodes = nodes.map((node: Node) => {
      if (node.id === selectedNode.id) {
        return {
          ...node,
          data: {
            ...node.data,
            name: data.name,
            display_name: data.display_name,
            columns: data.columns,
          },
        };
      }
      return node;
    });
    setNodes(newNodes);
  };

  /**
   * Handle submit general object form
   * @param data - general object form data
   */
  const handleSubmitGeneralForm = (data: GeneralFormDataType) => {
    updateSelectedNodeData(data);
  };

  return {
    /* States */
    generalForm,

    /* Functions */
    handleSubmitGeneralForm,
  };
};

export default useGeneralStep;
