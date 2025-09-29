const language_en = {
  title: "Views",
  description:
    "Views are a way to organize and visualize data in your application. You can create views to display specific information in a customized way according to your needs.",

  viewsTable: {
    addView: "Add view",
    searchView: "Search view",
    noViews: "No views found",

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
      title: "Are you sure you want to delete this view?",
      description:
        "By deleting this view, all elements associated with it will be removed. This action cannot be undone.",
      cancel: "Cancel",
      delete: "Delete",
    },
  },

  viewsManagement: {
    titleUpdate: "Edit view",
    titleCreate: "Create view",
    description: "Enter the view data below.",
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
        name: "Enter the view name",
        description: "Enter the view description",
      },
    },
  },

  tableActions: {
    actions: "Actions",
    editView: "Edit View",
    deleteView: "Delete View",
    copyId: "Copy ID",
  },

  toast: {
    createView: {
      success: "View created successfully",
      error: "Error creating view",
    },
    updateView: {
      success: "View updated successfully",
      error: "Error updating view",
    },
    deleteView: {
      success: "View deleted successfully",
      error: "Error deleting view",
    },
  },
};

export type Language = typeof language_en;

export default language_en;
