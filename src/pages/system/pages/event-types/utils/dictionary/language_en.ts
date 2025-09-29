const language_en = {
  title: "Event types",
  description:
    "You will have access to the registered events, from any project.",

  eventManagement: {
    titleUpdate: "Edit event type",
    titleCreate: "Create event type",
    description: "Enter the event type data below.",
    save: "Save",

    form: {
      name: "Name",
      icon: "Icon",
      hook_type: "Hook type",
      description: "Description",

      errors: {
        name: "Name is required",
        icon: "Icon is required",
        hookType: "Hook type is required",
        description: "Description is required",
      },

      placeholders: {
        name: "Enter the event type name",
        icon: "Enter the event type icon",
        hookType: "Enter the event type hook type",
        description: "Enter the event type description",
      },
    },
  },

  toast: {
    createEventType: {
      success: "Event type created successfully",
      error: "Error creating event type",
    },
    updateEventType: {
      success: "Event type updated successfully",
      error: "Error updating event type",
    },
    deleteEventType: {
      success: "Event type deleted successfully",
      error: "Error deleting event type",
    },
  },

  eventTypesTable: {
    addEventType: "Add event type",
    searchEventType: "Search event type",
    noEventTypes: "No event types found",

    colums: {
      name: "Name",
      status: "Status",
    },

    status: {
      done: "DONE",
      in_progress: "IN PROGRESS",
      inactive: "INACTIVE",
    },

    deleteModal: {
      title: "Are you sure you want to delete this event type?",
      description:
        "By deleting this event type, all events associated with it will be deleted. This action cannot be undone.",
      cancel: "Cancel",
      delete: "Delete",
    },
  },
};

export type Language = typeof language_en;

export default language_en;
