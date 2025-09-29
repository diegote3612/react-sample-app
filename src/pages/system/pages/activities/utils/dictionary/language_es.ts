const language_es = {
  title: "Actividades",
  description:
    "Tendrá acceso a las actividades registradas, desde cualquier proyecto.",

  activityManagement: {
    titleUpdate: "Editar actividad",
    titleCreate: "Crear actividad",
    description: "Ingrese los datos de la actividad a continuación.",
    save: "Guardar",

    form: {
      name: "Nombre",
      activity_type: "Tipo de actividad",
      description: "Descripción",
      actions: "Acciones",

      errors: {
        name: "El nombre es obligatorio",
        activityType: "El tipo de actividad es obligatorio",
        description: "La descripción es obligatoria",
      },

      placeholders: {
        name: "Ingrese el nombre de la actividad",
        activityType: "Ingrese el tipo de actividad",
        description: "Ingrese la descripción de la actividad",
      },
    },
  },

  tableActions: {
    editActivity: "Editar actividad",
    deleteActivity: "Eliminar actividad",
    copyId: "Copiar ID",
  },

  activitiesTable: {
    addActivity: "Agregar actividad",
    searchActivity: "Buscar actividad",
    noActivities: "No se encontraron actividades",

    colums: {
      name: "Nombre",
    },

    deleteModal: {
      title: "¿Estás seguro de que quieres eliminar esta actividad?",
      description:
        "Al eliminar esta actividad, se eliminarán todas las actividades asociadas a ella. Esta acción no se puede deshacer.",
      cancel: "Cancelar",
      delete: "Eliminar",
    },
  },

  toast: {
    createActivity: {
      success: "Actividad creada exitosamente",
      error: "Error al crear la actividad ",
    },
    updateActivity: {
      success: "Actividad  actualizada exitosamente",
      error: "Error al actualizar la actividad ",
    },
    deleteActivity: {
      success: "Actividad  eliminada exitosamente",
      error: "Error al eliminar la actividad ",
    },
  },
};

export default language_es;
