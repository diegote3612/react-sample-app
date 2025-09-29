import { STEPS_IDS } from "../constants";

const language_en = {
  title: "Objects Modeler",
  createObject: "Create new object",
  updateObject: "Update object",
  saveChanges: "Save changes",

  dragMenu: {
    title: "Node Types",
    object: "Object",
  },

  deleteNodeModal: {
    title: "Delete Node",
    message: "Are you sure you want to delete this node?",
    cancel: "Cancel",
    confirm: "Delete",
  },

  tooltip: {
    deleteObjectInfo:
      "To delete an object, you must select it and press the delete key.",
  },

  toast: {
    createObjectDataModeler: {
      success: "Object data model created successfully",
      error: "Error creating object data model",
    },
    updateObjectDataModeler: {
      success: "Object data model updated successfully",
      error: "Error updating object data model",
    },
    deleteObjectDataModeler: {
      success: "Object data model deleted successfully",
      error: "Error deleting object data model",
    },
  },

  objectManagement: {
    steps: [
      {
        id: STEPS_IDS.GENERAL,
        title: "General Info",
      },
      {
        id: STEPS_IDS.EVENTS,
        title: "Events",
      },
    ],

    save: "Save",
    continue: "Continue",
    back: "Back",

    generalForm: {
      name: "Object name",
      displayName: "Object display name",

      errors: {
        name: "Name is required",
        displayName: "Display name is required",
        displayNameCapital: "The name must begin with capital letters.",
        displayNameUnderscore: "The name must not include underscores (_)",
        columnId: "Column ID is required",
        columnName: "Column name is required",
        type: "Column type is required",
        length: "Length is required",
        specialCharactersCapital:
          "Does not start with a capital letter or contains a special character",
        specialCharacters: "Contains special character or space",
      },

      placeholders: {
        name: "Enter the object name",
        displayName: "Enter the object display name",
      },
    },

    eventsForm: {
      searchFlow: "Search event flow",
      notFound: "No event flows found",
      saveButton: "Save object",

      eventTable: {
        label: "Select the event flows you want to add to the sequence",
        columns: {
          name: "Name",
        },
      },

      orderFlows: {
        label: "Drag and drop the event flows to set the order",
        empty: "No event flows selected",
      },
    },
  },
};

export type Language = typeof language_en;

export default language_en;
