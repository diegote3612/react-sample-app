const language_en = {
  breadcrumbs: {
    projects: "Projects",
    projectInfo: "Project Info",
  },

  toast: {
    updateProject: {
      success: "Project updated successfully",
      error: "Error updating project",
    },
    deleteProject: {
      success: "Project deleted successfully",
      error: "Error deleting project",
    },
  },

  projectsManagement: {
    titleUpdate: "Edit project",
    description: "Enter the project data below.",
    save: "Save",
    update: "Update",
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

  infoCard: {
    name: "NAME",
    description: "DESCRIPTION",
    publishedVersion: "PUBLISHED VERSION",
    lastVersion: "LAST VERSION",
    createdBy: "CREATED BY",
    createdDate: "CREATED DATE",
    lastUpdate: "LAST UPDATE",
    edit: "Edit",
    delete: "Delete",
  },

  statsCard: {
    views: "Views",
    roles: "Roles",
    objectsTypes: "Object types",
    publishedVersion: "Published version",
    lastVersion: "Last version",
    environment: "Environment",
  },

  deleteModal: {
    title: "Are you sure you want to delete this project?",
    description:
      "This action cannot be undone. This will permanently delete the project.",
    cancel: "Cancel",
    delete: "Delete",
  },
};

export type Language = typeof language_en;

export default language_en;
