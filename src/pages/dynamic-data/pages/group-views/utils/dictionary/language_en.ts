const language_en = {
  title: "Group Views",
  description:
    "Group Views are a way to organize and visualize data in your application. You can create group views to display specific information in a customized way according to your needs.",

  groupViewsTable: {
    addGroupView: "Add group view",
    searchGroupView: "Search group view",
    noGroupViews: "No group views found",

    colums: {
      name: "Name",
      status: "Status",
    },

    status: {
      done: "COMPLETED",
      in_progress: "IN PROGRESS",
      inactive: "INACTIVE",
    },

    deleteModal: {
      title: "Are you sure you want to delete this group view?",
      description:
        "By deleting this group view, all elements associated with it will be removed. This action cannot be undone.",
      cancel: "Cancel",
      delete: "Delete",
    },
  },

  tableActions: {
    actions: "Actions",
    editGroupView: "Edit Group View",
    deleteGroupView: "Delete Group View",
    copyId: "Copy ID",
  },

  groupViewsManagement: {
    titleUpdate: "Edit group view",
    titleCreate: "Create group view",
    description: "Enter the group view data below.",
    save: "Save",
    continue: "Continue",
    back: "Back",
    form: {
      name: "Name",
      description: "Description",

      errors: {
        name: "Name is required",
        nameNoSpaces: "Name cannot contain spaces",
        description: "Description is required",
      },

      placeholders: {
        name: "Enter the group view name",
        description: "Enter the group view description",
      },
    },
  },

  toast: {
    createGroupView: {
      success: "Group view created successfully",
      error: "Error creating group view",
    },
    updateGroupView: {
      success: "Group view updated successfully",
      error: "Error updating group view",
    },
    deleteGroupView: {
      success: "Group view deleted successfully",
      error: "Error deleting group view",
    },
  },
};

export type Language = typeof language_en;

export default language_en;
