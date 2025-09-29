import { useEffect, useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";

import { getDictionary } from "../utils/functions";
import { showToast } from "@/utils/functions/toastify";
import { useAuthStore } from "@/store/authStore";
import { useUiStore } from "@/store/uiStore";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { groupViewsService } from "@/services/group-views.ts";

import { GeneralInfoFormDataType } from "../interfaces/group-views";
import { GroupViewType } from "@/services/interfaces/group-views";

const useGroupViews = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  // const selectedTenant = useAuthStore((state) => state.selectedTenant);
  const selectedProject = useAuthStore((state) => state.selectedProject);

  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);

  const [openGroupViewManagement, setOpenGroupViewManagement] = useState(false);
  const [selectedGroupView, setSelectedGroupView] =
    useState<GroupViewType | null>(null);

  const [searchFilter, setSearchFilter] = useState("");
  /* Pagination */
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageLimit, setPageLimit] = useState(10);
  /* Modal & Sheet States */
  const [isSheetActionOpen, setIsSheetActionOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const generalInfoFormSchema = z.object({
    id: z.string().optional(),
    name: z.string().nonempty(dictionary.groupViewsManagement.form.errors.name),
    description: z
      .string()
      .nonempty(dictionary.groupViewsManagement.form.errors.description),
  });

  const generalInfoForm = useForm<GeneralInfoFormDataType>({
    resolver: zodResolver(generalInfoFormSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  });

  // Commented: Original backend query
  // const { isPending: loadingGroupViews, data: groupViewsData } = useQuery({
  //   queryKey: ["group-views"],
  //   queryFn: () =>
  //     groupViewsService.listGroupViews(
  //       selectedTenant?.id ?? "",
  //       selectedProject?.id ?? "",
  //       currentPage,
  //       10
  //     ),
  // });

  const { data: groupsViewsList, isLoading: loadingGroupViews } = useQuery({
    queryKey: ["group-views"],
    queryFn: () =>
      groupViewsService.listGroupViews(
        selectedProject?.tenant_id,
        selectedProject?.id,
      ),
  });

  const createGroupView = useMutation({
    mutationFn: (data: GroupViewType) =>
      groupViewsService.createGroupView(
        selectedProject?.tenant_id,
        selectedProject?.id,
        data,
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["group-views"],
      });
      showToast("success", dictionary.toast.createGroupView.success);
    },
    onError: (error) => {
      console.error("Error creating group-view:", error);
      showToast("error", dictionary.toast.createGroupView.error);
    },
    onSettled: () => {
      setIsSheetActionOpen(false);
    },
  });

  const updateGroupView = useMutation({
    mutationFn: (data: GroupViewType) =>
      groupViewsService.updateGroupView(
        selectedProject?.tenant_id,
        selectedProject?.id,
        data._id,
        data,
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["group-views"],
      });
      showToast("success", dictionary.toast.updateGroupView.success);
    },
    onError: (error) => {
      console.error("Error updating group view:", error);
      showToast("error", dictionary.toast.updateGroupView.error);
      window.location.reload();
    },
    onSettled: () => {
      setIsSheetActionOpen(false);
    },
  });

  const deleteGroupView = useMutation({
    mutationFn: (groupViewID: string) =>
      groupViewsService.deleteGroupView(
        selectedProject?.tenant_id,
        selectedProject?.id,
        groupViewID,
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["group-views"],
      });
      setSelectedGroupView(null);
      showToast("success", dictionary.toast.deleteGroupView.success);
    },
    onError: (error) => {
      console.error("Error deleting group view:", error);
      showToast("error", dictionary.toast.deleteGroupView.error);
    },
    onSettled: () => {
      setDeleteModalOpen(false);
    },
  });

  /**
   * Handle next page navigation.
   */
  const handleNextPage = () => {
    if (
      groupsViewsList &&
      currentPage < (groupsViewsList.pagination?.total_pages ?? 1)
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
   * Handle groupView row click.
   * Navigates to the event's units page.
   * @param groupViewID - The ID of the group to navigate to.
   */
  const handleGroupViewRowClick = (groupViewID: string) => {
    navigate(`/dynamic-data/group-views/${groupViewID}/views`);
  };

  /**
   * Handle modal action (update|create) open/close.
   */
  const onSheetActionOpenChange = (open: boolean) => {
    setIsSheetActionOpen(open);
    if (!open) {
      setSelectedGroupView(null);
      generalInfoForm.reset();
    } else if (!selectedGroupView) {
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
   * Handle submit general info form
   * @param generalInfoForm - general info form data
   */
  const handleSubmitGeneralInfoForm = (
    generalInfoForm: GeneralInfoFormDataType,
  ) => {
    const groupViewBody: GroupViewType = {
      ...selectedGroupView,
      name: generalInfoForm.name,
      description: generalInfoForm.description,
      project_id: selectedProject?.id ?? "proj123456", // Default project ID for mock
    };

    if (selectedGroupView) {
      updateGroupView.mutate(groupViewBody);
      setSelectedGroupView(null);
    } else {
      createGroupView.mutate(groupViewBody);
    }
  };

  /**
   * Handle delete group view
   */
  const handleDeleteGroupView = () => {
    deleteGroupView.mutate(selectedGroupView?._id || "");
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

  useEffect(() => {
    if (selectedGroupView) {
      generalInfoForm.reset({
        id: selectedGroupView._id,
        name: selectedGroupView.name,
        description: selectedGroupView.description,
      });
    }
  }, [selectedGroupView]); // eslint-disable-line react-hooks/exhaustive-deps

  return {
    /* States */
    loadingGroupViews,
    generalInfoForm,
    loadingSubmit:
      createGroupView.isPending ||
      updateGroupView.isPending ||
      deleteGroupView.isPending,
    openGroupViewManagement,
    searchFilter,
    pageLimit,
    isSheetActionOpen,
    deleteModalOpen,
    selectedGroupView,
    currentPage,

    /* States Functions */
    updateGroupView,
    groupsViewsList,
    setCurrentPage,
    setPageLimit,
    setOpenGroupViewManagement,
    setSelectedGroupView,
    createGroupView,

    /* Functions */
    handleSubmitGeneralInfoForm,
    handleDeleteGroupView,
    handleNextPage,
    handlePrevPage,
    handleSetPageLimit,
    handleGroupViewRowClick,
    onSheetActionOpenChange,
    onModalDeleteOpenChange,
    handleSearchTermChange,
  };
};

export default useGroupViews;
