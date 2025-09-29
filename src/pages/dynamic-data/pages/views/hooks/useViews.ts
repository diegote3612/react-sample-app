import { useEffect, useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { getDictionary } from "../utils/functions";
import { showToast } from "@/utils/functions/toastify";
import { useAuthStore } from "@/store/authStore";
import { useUiStore } from "@/store/uiStore";
import { viewsService } from "@/services/views.ts";

import { ViewType } from "@/services/interfaces/views";
import { GeneralInfoFormDataType } from "../interfaces/views";

const useViews = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const selectedProject = useAuthStore((state) => state.selectedProject);

  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);

  const [openViewManagement, setOpenViewManagement] = useState(false);
  const [selectedView, setSelectedView] = useState<ViewType | null>(null);
  const { group_id } = useParams();
  const [searchFilter, setSearchFilter] = useState("");
  /* Pagination */
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageLimit, setPageLimit] = useState(10);

  /* Modal & Sheet States */
  const [isSheetActionOpen, setIsSheetActionOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const generalInfoFormSchema = z.object({
    id: z.string().optional(),
    name: z.string().nonempty(dictionary.viewsManagement.form.errors.name),
    description: z
      .string()
      .nonempty(dictionary.viewsManagement.form.errors.description),
  });

  const generalInfoForm = useForm<GeneralInfoFormDataType>({
    resolver: zodResolver(generalInfoFormSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  });

  // Commented: Original backend query
  // const { isPending: loadingViews, data: viewsData } = useQuery({
  //   queryKey: ["views"],
  //   queryFn: () =>
  //     viewsService.listViews(
  //       selectedTenant?.id ?? "",
  //       selectedProject?.id ?? "",
  //       currentPage,
  //       10
  //     ),
  // });

  const { data: viewsList, isLoading: loadingViews } = useQuery({
    queryKey: ["views"],
    queryFn: () =>
      viewsService.listViews(
        selectedProject?.tenant_id,
        selectedProject?.id,
        group_id,
      ),
  });

  const createView = useMutation({
    mutationFn: (data: ViewType) =>
      viewsService.createView(
        selectedProject?.tenant_id,
        selectedProject?.id,
        group_id,
        data,
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["views"],
      });
      showToast("success", dictionary.toast.createView.success);
    },
    onError: (error) => {
      console.error("Error creating view", error);
      showToast("error", dictionary.toast.createView.error);
    },
    onSettled: () => {
      setIsSheetActionOpen(false);
    },
  });

  const updateView = useMutation({
    mutationFn: (data: ViewType) =>
      viewsService.updateView(
        selectedProject?.tenant_id,
        selectedProject?.id,
        group_id,
        data._id,
        data,
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["views"],
      });
      showToast("success", dictionary.toast.updateView.success);
    },
    onError: (error) => {
      console.error("Error updating view", error);
      showToast("error", dictionary.toast.updateView.error);
    },
    onSettled: () => {
      setIsSheetActionOpen(false);
    },
  });

  const deleteView = useMutation({
    mutationFn: (viewID: string) =>
      viewsService.deleteView(
        selectedProject?.tenant_id,
        selectedProject?.id,
        group_id,
        viewID,
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["views"],
      });
      setSelectedView(null);
      showToast("success", dictionary.toast.deleteView.success);
    },
    onError: (error) => {
      console.error("Error deleting view", error);
      showToast("error", dictionary.toast.deleteView.error);
    },
    onSettled: () => {
      setDeleteModalOpen(false);
    },
  });

  /**
   * Handle next page navigation.
   */
  const handleNextPage = () => {
    if (viewsList && currentPage < (viewsList.pagination?.total_pages ?? 1)) {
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
   * Handle view row click.
   * Navigates to the event's units page.
   * @param groupViewID - The ID of the group to navigate to.
   * @param viewID - The ID of the view to navigate to.
   */
  const handleViewRowClick = (groupViewID: string, viewID: string) => {
    navigate(`/dynamic-data/group-views/${groupViewID}/views/maker/${viewID}`);
  };

  /**
   * Handle modal action (update|create) open/close.
   */
  const onSheetActionOpenChange = (open: boolean) => {
    setIsSheetActionOpen(open);
    if (!open) {
      setSelectedView(null);
      generalInfoForm.reset();
    } else if (!selectedView) {
      generalInfoForm.reset({
        name: "",
        description: "",
      });
    }
  };

  /**
   * Handle modal delete open/close.
   */
  const onModalDeleteOpenChange = (open: boolean) => {
    setDeleteModalOpen(open);
  };

  /**
   * Handle delete event flow
   */
  const handleDeleteGroupView = () => {
    deleteView.mutate(selectedView?._id || "");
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
   * Handle submit general info form
   * @param generalInfoForm - general info form data
   */
  const handleSubmitGeneralInfoForm = (
    generalInfoForm: GeneralInfoFormDataType,
  ) => {
    const viewBody: ViewType = {
      ...selectedView,
      name: generalInfoForm.name,
      description: generalInfoForm.description,
      project_id: selectedProject?.id ?? "proj123456",
      hide_show_cards: false,
    };

    if (selectedView) {
      updateView.mutate(viewBody);
      setSelectedView(null);
    } else {
      createView.mutate(viewBody);
    }
  };

  /**
   * Handle delete view
   */
  const handleDeleteView = () => {
    deleteView.mutate(selectedView?._id || "");
  };

  useEffect(() => {
    if (selectedView) {
      generalInfoForm.reset({
        id: selectedView._id,
        name: selectedView.name,
        description: selectedView.description,
      });
    }
  }, [selectedView]); // eslint-disable-line react-hooks/exhaustive-deps

  return {
    /* States */
    loadingViews,
    generalInfoForm,
    loadingSubmit: createView.isPending,
    openViewManagement,
    searchFilter,
    pageLimit,
    isSheetActionOpen,
    deleteModalOpen,
    selectedView,
    currentPage,
    group_id,

    /* States Functions */
    viewsList,
    createView,
    setCurrentPage,
    setSearchFilter,
    setPageLimit,
    setOpenViewManagement,
    setSelectedView,

    /* Functions */
    handleSubmitGeneralInfoForm,
    handleDeleteView,
    handleNextPage,
    handlePrevPage,
    handleSetPageLimit,
    handleViewRowClick,
    onSheetActionOpenChange,
    onModalDeleteOpenChange,
    handleDeleteGroupView,
    handleSearchTermChange,
  };
};

export default useViews;
