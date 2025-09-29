const language_en = {
  title: "Event Flows",
  description:
    "Event flows are a way to automate tasks and processes in your application. You can create event flows to perform specific actions when certain events occur in your application.",

  eventFlowsTable: {
    addEventFlow: "Add Event Flow",
    searchEventFlow: "Search Event Flow",
    noEventFlows: "No event flows found",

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
      title: "Are you sure you want to delete this event flow?",
      description:
        "When you delete this event flow, all flows associated with it will be deleted. This action cannot be undone.",
      cancel: "Cancel",
      delete: "Delete",
    },
  },

  tableActions: {
    actions: "Actions",
    editEventFlow: "Edit event",
    deleteEventFlow: "Delete event",
    copyId: "Copy ID",
  },

  eventsManagement: {
    titleUpdate: "Edit event flow",
    titleCreate: "Create event flow",
    description: "Enter the event flow data below.",
    save: "Save",
    continue: "Continue",
    back: "Back",
    form: {
      name: "Name",
      description: "Description",
      icon: "Icon",
      hook_type: "Hook type",

      errors: {
        name: "Name is required",
        description: "Description is required",
        icon: "Icon is required",
        hookType: "Hook type is required",
      },

      placeholders: {
        name: "Enter the event flow name",
        description: "Enter the event flow description",
        icon: "Enter the event type icon",
        hookType: "Enter the event type hook type",
      },
    },
  },

  toast: {
    createEvent: {
      success: "Event flow created successfully",
      error: "Error creating event flow",
    },
    updateEvent: {
      success: "Event flow updated successfully",
      error: "Error updating event flow",
    },
    deleteEvent: {
      success: "Event flow deleted successfully",
      error: "Error deleting event flow",
    },
  },
};

export type Language = typeof language_en;

export default language_en;
