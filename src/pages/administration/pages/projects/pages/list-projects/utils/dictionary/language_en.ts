const language_en = {
  title: "Projects",
  description:
    "You will have access to the registered projects, from any project.",

  toast: {
    createProject: {
      success: "Project created successfully",
      error: "Error creating project",
    },
  },

  projectsManagement: {
    titleUpdate: "Edit project",
    titleCreate: "Create project",
    description: "Enter the project data below.",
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
        name: "Enter the project name",
        description: "Enter the project description",
      },
    },
  },

  projectsTable: {
    addProject: "Add project",
    searchProject: "Search project",
    noProjects: "No projects found",

    columns: {
      name: "Name",
    },
  },
};

export type Language = typeof language_en;

export default language_en;
