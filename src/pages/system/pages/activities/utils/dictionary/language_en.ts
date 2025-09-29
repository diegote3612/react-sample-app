const language_en = {
  title: "Activities",
  description:
    "You will have access to the registered activities, from any project.",

  activityManagement: {
    titleUpdate: "Edit activity",
    titleCreate: "Create activity",
    description: "Enter the activity data below.",
    save: "Save",

    form: {
      name: "Name",
      activity_type: "Activity type",
      description: "Description",
      actions: "Actions",

      errors: {
        name: "Name is required",
        activityType: "Activity type is required",
        description: "Description is required",
      },

      placeholders: {
        name: "Enter the activity name",
        activityType: "Enter the activity type",
        description: "Enter the activity description",
      },
    },
  },

  tableActions: {
    editActivity: "Edit activity",
    deleteActivity: "Delete activity",
    copyId: "Copy ID",
  },

  activitiesTable: {
    addActivity: "Add activty",
    searchActivity: "Search activty",
    noActivities: "No activities found",

    colums: {
      name: "Name",
    },

    deleteModal: {
      title: "Are you sure you want to delete this activity?",
      description:
        "By deleting this activity, all activities associated with it will be deleted. This action cannot be undone.",
      cancel: "Cancel",
      delete: "Delete",
    },
  },

  toast: {
    createActivity: {
      success: "Activity created successfully",
      error: "Error creating activity",
    },
    updateActivity: {
      success: "Activity updated successfully",
      error: "Error updating activity",
    },
    deleteActivity: {
      success: "Activity deleted successfully",
      error: "Error deleting activity",
    },
  },
};

export type Language = typeof language_en;

export default language_en;
