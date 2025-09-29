import { STEPS_IDS } from "../constants";

const language_en = {
  title: "Templates",
  description:
    "You will have access to the registered templates, from any project.",

  templateManagement: {
    titleUpdate: "Edit template",
    titleCreate: "Create template",
    description: "Enter the template data below.",
    save: "Save",
    continue: "Continue",
    back: "Back",
    form: {
      name: "Name",
      import_config: "Import configuration (optional)",
      description: "Description",
      private: "Private",
      roles: "Roles",
      searchRoles: "Search roles",
      selectRoles: "Select roles",
      selectAll: "Select all",

      errors: {
        name: "Name is required",
        description: "Description is required",
        roles: "You must select at least one role",
      },

      placeholders: {
        name: "Enter the template name",
        import_config: "Import the template configuration",
        description: "Enter the template description",
      },

      steps: [
        {
          id: STEPS_IDS.GENERAL,
          title: "Info. general",
        },
        {
          id: STEPS_IDS.ROLES,
          title: "Roles",
        },
      ],
    },
  },

  templatesTable: {
    addTemplate: "Add template",
    searchTemplate: "Search template",
    noTemplates: "No templates found",

    columns: {
      name: "Name",
    },

    deleteModal: {
      title: "Are you sure you want to delete this template?",
      description: "This action cannot be undone.",
      cancel: "Cancel",
      delete: "Delete",
    },
  },
};

export type Language = typeof language_en;

export default language_en;
