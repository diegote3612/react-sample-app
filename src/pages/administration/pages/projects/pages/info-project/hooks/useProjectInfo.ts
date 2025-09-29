import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { getDictionary } from "../utils/functions";
import { projectsService } from "@/services/projects";
import { showToast } from "@/utils/functions/toastify";
import { useAuthStore } from "@/store/authStore";
import { useUiStore } from "@/store/uiStore";

import { ProjectType } from "@/services/interfaces/projects";
import { GeneralInfoFormDataType } from "../../list-projects/interfaces/projects";

const useProjectInfo = () => {
  const { id: projectID } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const selectedTenant = useAuthStore((state) => state.selectedTenant);

  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);

  const { isPending: loadingProjectInfo, data: projectInfo } = useQuery({
    queryKey: ["project", projectID],
    queryFn: () =>
      projectsService.getProjectById(selectedTenant?.id ?? "", projectID ?? ""),
  });

  const generalInfoFormSchema = z.object({
    id: z.string().optional(),
    name: z.string().nonempty(dictionary.projectsManagement.form.errors.name),
    description: z
      .string()
      .nonempty(dictionary.projectsManagement.form.errors.description),
  });

  const generalInfoForm = useForm<GeneralInfoFormDataType>({
    resolver: zodResolver(generalInfoFormSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  });

  const updateProjectMutation = useMutation({
    mutationFn: (project: ProjectType) =>
      projectsService.updateProject(
        selectedTenant?.id ?? "",
        projectID ?? "",
        project,
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["project", projectID] });
      showToast("success", dictionary.toast.updateProject.success);
    },
    onError: (error) => {
      console.error("Error updating project:", error);
      showToast("error", dictionary.toast.updateProject.error);
    },
  });

  const deleteProjectMutation = useMutation({
    mutationFn: (projectID: string) =>
      projectsService.deleteProject(selectedTenant?.id ?? "", projectID),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      navigate("/administration/projects");
      showToast("success", dictionary.toast.deleteProject.success);
    },
    onError: (error) => {
      console.error("Error deleting project:", error);
      showToast("error", dictionary.toast.deleteProject.error);
    },
  });

  /**
   * Handle submit general info form
   * @param data - general info form data
   */
  const handleSubmitGeneralInfoForm = (
    generalInfoForm: GeneralInfoFormDataType,
  ) => {
    const projectBody: ProjectType = {
      name: generalInfoForm.name,
      description: generalInfoForm.description,
    };

    updateProjectMutation.mutate(projectBody);
  };

  /**
   * Handle delete project
   * @param projectID - project id
   */
  const handleDeleteProject = (projectID: string) => {
    deleteProjectMutation.mutate(projectID);
  };

  useEffect(() => {
    generalInfoForm.reset({
      id: projectInfo?.id,
      name: projectInfo?.name,
      description: projectInfo?.description,
    });
  }, [loadingProjectInfo]); // eslint-disable-line react-hooks/exhaustive-deps

  return {
    /* States */
    loadingProjectInfo,
    projectInfo,
    generalInfoForm,
    loadingDelete: deleteProjectMutation.isPending,
    loadingSubmit: updateProjectMutation.isPending,

    /* Functions States */

    /* Functions */
    handleSubmitGeneralInfoForm,
    handleDeleteProject,
  };
};

export default useProjectInfo;
