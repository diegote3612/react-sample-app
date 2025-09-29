import { STEPS_IDS } from "../constants";

const language_en = {
  title: "Tenants",
  description:
    "You will have access to the registered tenants, from any project.",

  toast: {
    createTenant: {
      success: "Tenant created successfully",
      error: "Error creating tenant",
    },
    updateTenant: {
      success: "Tenant updated successfully",
      error: "Error updating tenant",
    },
    deleteTenant: {
      success: "Tenant deleted successfully",
      error: "Error deleting tenant",
    },
  },

  tableActions: {
    actions: "Actions",
    editTenant: "Edit tenant",
    deleteTenant: "Delete tenant",
    copyId: "Copy ID",
  },

  tenantsManagement: {
    titleUpdate: "Edit tenant",
    titleCreate: "Create tenant",
    description: "Enter the tenant data below.",
    save: "Save",
    continue: "Continue",
    back: "Back",
    form: {
      name: "Name",
      displayName: "Name",
      description: "Description",
      roles: "Roles",
      searchRoles: "Search roles",
      selectRoles: "Select roles",
      selectAll: "Select all",
      noRolesFound: "No roles found",

      errors: {
        name: "Name is required",
        nameNoSpaces: "Name cannot contain spaces",
        displayName: "Name is required",
        description: "Description is required",
        roles: "You must select at least one role",
      },

      placeholders: {
        name: "Enter the tenant name",
        displayName: "Enter the tenant name",
        description: "Enter the tenant description",
      },

      steps: [
        {
          id: STEPS_IDS.GENERAL,
          title: "General info",
        },
        {
          id: STEPS_IDS.ROLES,
          title: "Roles",
        },
      ],
    },
  },

  tenantsTable: {
    addTenant: "Add tenant",
    searchTenant: "Search tenant",
    noTenants: "No tenants found",

    columns: {
      name: "Name",
      display_name: "Name",
      description: "Description",
    },

    deleteModal: {
      title: "Are you sure you want to delete this tenant?",
      description:
        "This action cannot be undone. This will permanently delete the tenant.",
      cancel: "Cancel",
      delete: "Delete",
    },
  },
};

export type Language = typeof language_en;

export default language_en;
