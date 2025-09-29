import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { getDictionary } from "../utils/functions";
import { useUiStore } from "@/store/uiStore";

import { EventTypeFormDataType } from "../interfaces/event-types";
import { eventTypesService } from "@/services/event-types";
import { useAuthStore } from "@/store/authStore.ts";
import { showToast } from "@/utils/functions/toastify.ts";
import { EventType } from "@/services/interfaces/events.ts";
import { useEffect, useState } from "react";

const useEventTypes = () => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);
  const selectedProject = useAuthStore((state) => state.selectedProject);
  const queryClient = useQueryClient();
  const [selectedEventType, setSelectedEventType] = useState<EventType | null>(
    null,
  );

  const [openEventTypeManagment, setOpenEventTypeManagement] = useState(false);

  const eventTypeFormSchema = z.object({
    name: z.string().nonempty(dictionary.eventManagement.form.errors.name),
    icon: z.string().nonempty(dictionary.eventManagement.form.errors.icon),
    hook_type: z
      .string()
      .nonempty(dictionary.eventManagement.form.errors.hookType),
    description: z
      .string()
      .nonempty(dictionary.eventManagement.form.errors.description),
  });

  const eventTypeForm = useForm<EventTypeFormDataType>({
    resolver: zodResolver(eventTypeFormSchema),
    defaultValues: {
      name: "",
      icon: "",
      hook_type: "",
      description: "",
    },
  });

  const handleDeleteEventType = (eventTypeID: string) => {
    console.error(eventTypeID);
    deleteEventType.mutate(eventTypeID);
  };

  const { data: eventTypesData, isLoading: loadingEventTypes } = useQuery({
    queryKey: ["event-types"],
    queryFn: () =>
      eventTypesService.listEventTypes(
        selectedProject?.tenant_id,
        selectedProject?.id,
      ),
  });

  const createEventType = useMutation({
    mutationFn: (data: EventType) =>
      eventTypesService.createEventType(
        selectedProject?.tenant_id,
        selectedProject?.id,
        data,
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["event-types"],
      });
      showToast("success", dictionary.toast.createEventType.success);
    },
    onError: (error) => {
      console.error("Error creating event-type:", error);
      showToast("error", dictionary.toast.createEventType.error);
    },
  });

  const updateEventType = useMutation({
    mutationFn: (data: EventType) =>
      eventTypesService.updateEventType(
        selectedProject?.tenant_id,
        selectedProject?.id,
        data._id,
        data,
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["event-types"],
      });
      showToast("success", dictionary.toast.updateEventType.success);
    },
    onError: (error) => {
      console.error("Error updating event type:", error);
      showToast("error", dictionary.toast.updateEventType.error);
    },
  });

  const deleteEventType = useMutation({
    mutationFn: (eventTypeID: string) =>
      eventTypesService.deleteEventType(
        selectedProject?.tenant_id,
        selectedProject?.id,
        eventTypeID,
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["event-types"],
      });
      setSelectedEventType(null);
      showToast("success", dictionary.toast.deleteEventType.success);
    },
    onError: (error) => {
      console.error("Error deleting event type:", error);
      showToast("error", dictionary.toast.deleteEventType.error);
    },
  });

  /**
   * Handle submit event type form
   * @param data - Event type form data
   */
  const handleSubmitEventTypeForm = (data: EventTypeFormDataType) => {
    const eventTypeBody: EventType = {
      ...selectedEventType,
      name: data.name,
      description: data.description,
      event_type: data.hook_type,
      version: undefined,
      hook_id: "b0559ef0-d3d6-41e6-95ab-f30381a26a82",
      project_id: selectedProject?.id ?? "",
      nodes: [],
      status: "",
      timer: undefined,
      user_id: undefined,
    };

    if (selectedEventType) {
      updateEventType.mutate(eventTypeBody);
    } else {
      createEventType.mutate(eventTypeBody);
    }
  };

  useEffect(() => {
    if (selectedEventType) {
      eventTypeForm.reset({
        name: selectedEventType.name,
        description: selectedEventType.description,
        hook_type: selectedEventType.event_type,
        icon: "",
      });
    }
  }, [selectedEventType]); // eslint-disable-line react-hooks/exhaustive-deps

  return {
    /* States */
    loadingSubmit: createEventType.isPending,
    loadingEventTypes,
    eventTypeForm,
    openEventTypeManagment,

    /* state Functions */
    updateEventType,
    eventTypesData,
    setSelectedEventType,
    setOpenEventTypeManagement,
    createEventType,

    /* Functions */
    handleSubmitEventTypeForm,
    handleDeleteEventType,
  };
};

export default useEventTypes;
