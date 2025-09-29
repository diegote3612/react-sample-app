import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { v4 as uuidv4 } from "uuid";
import { useNavigate } from "react-router";

import { eventsService } from "@/services/events";
import { getDictionary } from "../utils/functions";
import { showToast } from "@/utils/functions/toastify";
import { useAuthStore } from "@/store/authStore";
import { useUiStore } from "@/store/uiStore";

import { GeneralInfoFormDataType } from "../interfaces/event-flows";
import { EventType } from "@/services/interfaces/events";
import { EventTypeFormDataType } from "@/pages/system/pages/event-types/interfaces/event-types.ts";

const useEventsFlows = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const selectedTenant = useAuthStore((state) => state.selectedTenant);
  const selectedProject = useAuthStore((state) => state.selectedProject);
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);

  const [selectedEvent, setSelectedEvent] = useState<EventType | null>(null);
  const [searchFilter, setSearchFilter] = useState("");
  /* Pagination */
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageLimit, setPageLimit] = useState(10);

  /* Modal & Sheet States */
  const [isSheetActionOpen, setIsSheetActionOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const { isPending: loadingEventFlows, data: eventFlowsData } = useQuery({
    queryKey: ["event-types"],
    queryFn: () =>
      eventsService.listEvents(
        selectedTenant?.id ?? "",
        selectedProject?.id ?? "",
        currentPage,
        10,
      ),
  });

  const eventTypeFormSchema = z.object({
    name: z.string().nonempty(dictionary.eventsManagement.form.errors.name),
    icon: z.string().nonempty(dictionary.eventsManagement.form.errors.icon),
    hook_type: z
      .string()
      .nonempty(dictionary.eventsManagement.form.errors.hookType),
    description: z
      .string()
      .nonempty(dictionary.eventsManagement.form.errors.description),
  });

  const generalInfoForm = useForm<EventTypeFormDataType>({
    resolver: zodResolver(eventTypeFormSchema),
    defaultValues: {
      name: "",
      icon: "",
      hook_type: "",
      description: "",
    },
  });

  const saveEventFlowMutation = useMutation({
    mutationFn: (data: EventType) =>
      eventsService.createEvent(
        selectedTenant?.id ?? "",
        selectedProject?.id ?? "",
        data,
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["event-types"] });
      showToast("success", dictionary.toast.createEvent.success);
      navigate("/dynamic-data/events-modeler");
    },
    onError: (error) => {
      console.error("Error creating event flow:", error);
      showToast("error", dictionary.toast.createEvent.error);
    },
    onSettled: () => {
      setIsSheetActionOpen(false);
    },
  });

  const updateEventFlowMutation = useMutation({
    mutationFn: (data: EventType) =>
      eventsService.updateEvent(
        selectedTenant?.id ?? "",
        selectedProject?.id ?? "",
        selectedEvent?._id ?? "",
        data,
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["event-types"] });
      showToast("success", dictionary.toast.updateEvent.success);
      setSelectedEvent(null);
      navigate("/dynamic-data/events-modeler");
    },
    onError: (error) => {
      console.error("Error updating event flow:", error);
      showToast("error", dictionary.toast.updateEvent.error);
    },
    onSettled: () => {
      setIsSheetActionOpen(false);
    },
  });

  const deleteEventFlowMutation = useMutation({
    mutationFn: (eventId: string) =>
      eventsService.deleteEvent(
        selectedTenant?.id ?? "",
        selectedProject?.id ?? "",
        eventId,
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["event-types"] });
      showToast("success", dictionary.toast.deleteEvent.success);
    },
    onError: (error) => {
      console.error("Error deleting event flow:", error);
      showToast("error", dictionary.toast.deleteEvent.error);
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
      eventFlowsData &&
      currentPage < (eventFlowsData.pagination?.total_pages ?? 1)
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
   * Handle event row click.
   * Navigates to the event's units page.
   * @param eventID - The ID of the event to navigate to.
   */
  const handleEventRowClick = (eventID: string) => {
    navigate(`/dynamic-data/events-modeler/${eventID}`);
  };

  /**
   * Handle modal action (update|create) open/close.
   */
  const onSheetActionOpenChange = (open: boolean) => {
    setIsSheetActionOpen(open);
    if (!open) {
      setSelectedEvent(null);
      generalInfoForm.reset();
    } else if (!selectedEvent) {
      generalInfoForm.reset({
        name: "",
        description: "",
        hook_type: "",
        icon: "",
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
   * @param data - general info form data
   */
  const handleSubmitGeneralInfoForm = (
    generalInfoForm: GeneralInfoFormDataType,
  ) => {
    const eventBody: EventType = {
      ...selectedEvent,
      name: generalInfoForm.name,
      description: generalInfoForm.description,
      event_type: "system",
      hook_id: uuidv4(),
      status: "",
      project_id: selectedProject?.id ?? "",
      user_id: "user_id",
    };

    if (selectedEvent) {
      updateEventFlowMutation.mutate(eventBody);
    } else {
      saveEventFlowMutation.mutate(eventBody);
    }
  };

  /**
   * Handle delete event flow
   * @param eventId - event id
   */
  const handleDeleteEventFlow = () => {
    deleteEventFlowMutation.mutate(selectedEvent?._id || "");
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
    if (selectedEvent) {
      generalInfoForm.reset({
        name: selectedEvent.name,
        description: selectedEvent.description,
        hook_type: selectedEvent.event_type,
        icon: "",
      });
    }
  }, [selectedEvent]); // eslint-disable-line react-hooks/exhaustive-deps

  return {
    /* States */
    loadingEventFlows,
    eventFlowsData,
    generalInfoForm,
    currentPage,
    pageLimit,
    isSheetActionOpen,
    deleteModalOpen,
    searchFilter,
    selectedEvent,
    loadingSubmit:
      saveEventFlowMutation.isPending ||
      updateEventFlowMutation.isPending ||
      deleteEventFlowMutation.isPending,

    /* States Functions */
    setCurrentPage,
    setSelectedEvent,
    setPageLimit,

    /* Functions */
    handleSubmitGeneralInfoForm,
    handleDeleteEventFlow,
    handleEventRowClick,
    handleNextPage,
    handlePrevPage,
    handleSetPageLimit,
    onSheetActionOpenChange,
    onModalDeleteOpenChange,
    handleSearchTermChange,
  };
};

export default useEventsFlows;
