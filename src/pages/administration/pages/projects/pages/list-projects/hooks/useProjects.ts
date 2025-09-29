import { useForm } from "react-hook-form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { getDictionary } from "../utils/functions";
import { projectsService } from "@/services/projects";
import { showToast } from "@/utils/functions/toastify";
import { useAuthStore } from "@/store/authStore";
import { useUiStore } from "@/store/uiStore";

import { GeneralInfoFormDataType } from "../interfaces/projects";
import { ProjectType } from "@/services/interfaces/projects";

const useProjects = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const selectedTenant = useAuthStore((state) => state.selectedTenant);
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);

  const [selectedProject, setSelectedProject] = useState<ProjectType | null>(
    null,
  );
  const [searchFilter, setSearchFilter] = useState("");

  /* Pagination */
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageLimit, setPageLimit] = useState(10);

  /* Modal & Sheet States */
  const [isSheetActionOpen, setIsSheetActionOpen] = useState(false);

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

  const { isPending: loadingProjects, data: projectsData } = useQuery({
    queryKey: ["projects", currentPage, selectedTenant],
    queryFn: () =>
      projectsService.listProjects(selectedTenant?.id ?? "", currentPage, 10),
  });

  const createProjectMutation = useMutation({
    mutationFn: (data: ProjectType) =>
      projectsService.createProject(selectedTenant?.id ?? "", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      queryClient.invalidateQueries({ queryKey: ["projects", currentPage] });
      generalInfoForm.reset();
      showToast("success", dictionary.toast.createProject.success);
    },
    onError: (error) => {
      console.error("Error creating projects:", error);
      showToast("error", dictionary.toast.createProject.error);
    },
    onSettled: () => {
      setIsSheetActionOpen(false);
    },
  });

  /**
   * Handle next page navigation.
   */
  const handleNextPage = () => {
    if (
      projectsData &&
      currentPage < (projectsData.pagination?.total_pages ?? 1)
    ) {
      setCurrentPage(currentPage + 1);
    }
  };

  /**
   * Handle previous page navigation.
   */
  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  /**
   * Handle setting the page limit and resetting to the first page.
   * @param limit - The new page limit to set.
   */
  const handleSetPageLimit = (limit: number) => {
    setPageLimit(limit);
    setCurrentPage(1);
  };

  /**
   * Handle search term change.
   * @param term - The new search term.
   */
  const handleSearchTermChange = (term: string) => {
    setSearchFilter((prev) => {
      if (prev !== term) {
        setCurrentPage(1);
      }
      return term;
    });
  };

  /**
   * Handle page change
   * @param page - new page number
   */
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  /**
   * Handle submit general info form
   * @param generalInfoForm - general info form data
   */
  const handleSubmitGeneralInfoForm = (
    generalInfoForm: GeneralInfoFormDataType,
  ) => {
    const projectBody: ProjectType = {
      name: generalInfoForm.name,
      description: generalInfoForm.description,
    };

    createProjectMutation.mutate(projectBody);
  };

  /**
   * Handle select project row
   * @param projectID - project object
   */
  const handleSelectProjectRow = (projectID: string) => {
    navigate(`/administration/projects/${projectID}`);
  };

  /**
   * Handle modal action (update|create) open/close.
   */
  const onSheetActionOpenChange = (open: boolean) => {
    setIsSheetActionOpen(open);
    if (!open) {
      setSelectedProject(null);
      generalInfoForm.reset();
    } else if (!selectedProject) {
      generalInfoForm.reset({
        name: "",
        description: "",
      });
    }
  };

  return {
    /* States */
    loadingProjects,
    projectsData,
    generalInfoForm,
    totalItems: projectsData?.pagination.total_items,
    totalPages: projectsData?.pagination.total_pages,
    currentPage,
    loadingSubmit: createProjectMutation.isPending,
    selectedProject,
    searchFilter,
    pageLimit,
    isSheetActionOpen,

    /* States Functions */
    setSelectedProject,
    setPageLimit,
    setCurrentPage,
    /* Functions */
    handleSubmitGeneralInfoForm,
    handlePageChange,
    handleSelectProjectRow,
    handleNextPage,
    handlePrevPage,
    handleSetPageLimit,
    handleSearchTermChange,
    onSheetActionOpenChange,
  };
};

export default useProjects;
