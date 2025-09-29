import { useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { getDictionary } from "../utils/functions";
import { templatesService } from "@/services/templates";
import { useUiStore } from "@/store/uiStore";

import {
  GeneralInfoFormDataType,
  RolesFormDataType,
} from "../interfaces/templates";

const useTemplates = () => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language).templateManagement.form;

  const generalInfoFormSchema = z.object({
    name: z.string().nonempty(dictionary.errors.name),
    import_config: z.string().optional(),
    description: z.string().nonempty(dictionary.errors.description),
    private: z.boolean(),
  });

  const rolesSchema = z.object({
    roles: z.array(z.string()).refine((value) => value.some((item) => item), {
      message: dictionary.errors.roles,
    }),
  });

  const generalInfoForm = useForm<GeneralInfoFormDataType>({
    resolver: zodResolver(generalInfoFormSchema),
    defaultValues: {
      name: "",
      import_config: "",
      description: "",
      private: false,
    },
  });

  const rolesForm = useForm<RolesFormDataType>({
    resolver: zodResolver(rolesSchema),
    defaultValues: {
      roles: [],
    },
  });

  const { isPending: loadingTemplates, data: templatesData } = useQuery({
    queryKey: ["templates"],
    queryFn: templatesService.listTemplates,
  });

  /**
   * Handle submit general info template form
   * @param data - general info template form data
   */
  const handleSubmitGeneralInfoForm = (data: GeneralInfoFormDataType) => {
    console.log(data);
  };

  /**
   * Handle submit roles template form
   * @param data - roles template form data
   */
  const handleSubmitRolesForm = (data: RolesFormDataType) => {
    console.log(data);
  };

  return {
    /* States */
    loadingTemplates,
    templatesData,
    generalInfoForm,
    rolesForm,

    /* Mutations */

    /* Functions */
    handleSubmitGeneralInfoForm,
    handleSubmitRolesForm,
  };
};

export default useTemplates;
