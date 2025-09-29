import { useEffect, useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { getDictionary } from "../utils/functions";
import { showToast } from "@/utils/functions/toastify";
import { useUiStore } from "@/store/uiStore";
import { activitiesService } from "@/services/activites";

import { ActivitiesFormDataType } from "../interfaces/activities";
import { ActivityType } from "@/services/interfaces/activities";

const useActivities = () => {
  const queryClient = useQueryClient();

  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);

  const [openActivityManagement, setOpenActivityManagement] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState<ActivityType | null>(
    null,
  );
  const [searchFilter, setSearchFilter] = useState("");

  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageLimit, setPageLimit] = useState(10);

  const [isSheetActionOpen, setIsSheetActionOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const activityFormSchema = z.object({
    id: z.string().optional(),
    name: z.string().nonempty(dictionary.activityManagement.form.errors.name),
    activity_type: z
      .string()
      .nonempty(dictionary.activityManagement.form.errors.activityType),
    description: z
      .string()
      .nonempty(dictionary.activityManagement.form.errors.description),
  });

  const activityForm = useForm<ActivitiesFormDataType>({
    resolver: zodResolver(activityFormSchema),
    defaultValues: {
      name: "",
      activity_type: "",
      description: "",
    },
  });

  const { data: activitiesData, isLoading: loadingActivities } = useQuery({
    queryKey: ["activities"],
    queryFn: () => activitiesService.listActivities(),
  });

  const createActivity = useMutation({
    mutationFn: (data: ActivityType) => activitiesService.createActivity(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["activities"],
      });
      showToast("success", dictionary.toast.createActivity.success);
    },
    onError: (error) => {
      console.error("Error creating activity:", error);
      showToast("error", dictionary.toast.createActivity.error);
    },
    onSettled: () => {
      setIsSheetActionOpen(false);
    },
  });

  const updateActivity = useMutation({
    mutationFn: (data: ActivityType) =>
      activitiesService.updateActivity(data._id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["activities"],
      });
      showToast("success", dictionary.toast.updateActivity.success);
    },
    onError: (error) => {
      console.error("Error updating activity:", error);
      showToast("error", dictionary.toast.updateActivity.error);
    },
    onSettled: () => {
      setIsSheetActionOpen(false);
    },
  });

  const deleteActivity = useMutation({
    mutationFn: (activityId: string) =>
      activitiesService.deleteActivity(activityId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["activities"],
      });
      setSelectedActivity(null);
      showToast("success", dictionary.toast.deleteActivity.success);
    },
    onError: (error) => {
      console.error("Error deleting activity:", error);
      showToast("error", dictionary.toast.deleteActivity.error);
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
      activitiesData &&
      currentPage < (activitiesData.pagination?.total_pages ?? 1)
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
   * Handle modal action (update|create) open/close.
   */
  const onSheetActionOpenChange = (open: boolean) => {
    setIsSheetActionOpen(open);
    if (!open) {
      setSelectedActivity(null);
      activityForm.reset();
    } else if (!selectedActivity) {
      activityForm.reset({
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
   * Handle submit activity form
   * @param activityFormData - activity form data
   */
  const handleSubmitActivity = (activityFormData: ActivitiesFormDataType) => {
    console.log(activityFormData);
    const activityBody: ActivityType = {
      ...selectedActivity,
      name: activityFormData.name,
      activity_type: activityFormData.activity_type,
      description: activityFormData.description,
      function: "cipher_data_func",
      parameters: [],
    };

    if (selectedActivity) {
      updateActivity.mutate(activityBody);
      setSelectedActivity(null);
    } else {
      createActivity.mutate(activityBody);
    }
  };

  /**
   * Handle delete event flow
   */
  const handleDeleteEventFlow = () => {
    deleteActivity.mutate(selectedActivity?._id || "");
  };

  /**
   * Handle delete activity
   * @param activityId - activity id
   */
  const handleDeleteActivity = (activityId: string) => {
    deleteActivity.mutate(activityId);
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
    if (selectedActivity) {
      activityForm.reset({
        name: selectedActivity.name,
        activity_type: selectedActivity.activity_type,
        description: selectedActivity.description,
      });
    }
  }, [selectedActivity]); // eslint-disable-line react-hooks/exhaustive-deps

  return {
    /* States */
    loadingActivities,
    activityForm,
    loadingSubmit:
      createActivity.isPending ||
      updateActivity.isPending ||
      deleteActivity.isPending,
    openActivityManagement,
    currentPage,
    pageLimit,
    isSheetActionOpen,
    deleteModalOpen,
    selectedActivity,

    /* States Functions */
    updateActivity,
    activitiesData,
    setCurrentPage,
    setOpenActivityManagement,
    setSelectedActivity,
    searchFilter,
    setPageLimit,
    createActivity,

    /* Functions */
    handleSubmitActivity,
    handleDeleteActivity,
    handleNextPage,
    handlePrevPage,
    handleSetPageLimit,
    handleDeleteEventFlow,
    handleSearchTermChange,
    onModalDeleteOpenChange,
    onSheetActionOpenChange,
  };
};

export default useActivities;
