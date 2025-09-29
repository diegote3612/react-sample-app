const language_es = {
  title: "Vistas",
  description:
    "Las vistas son una forma de organizar y visualizar datos en su aplicación. Puede crear vistas para mostrar información específica de manera personalizada según sus necesidades.",

  viewsTable: {
    addView: "Agregar vista",
    searchView: "Buscar vista",
    noViews: "No se encontraron vistas",

    colums: {
      name: "Nombre",
      status: "Estado",
    },

    status: {
      done: "FINALIZADO",
      in_progress: "EN PROGRESO",
      inactive: "INACTIVO",
    },

    deleteModal: {
      title: "¿Estás seguro de que quieres eliminar esta vista?",
      description:
        "Al eliminar esta vista, se eliminarán todos los elementos asociados a ella. Esta acción no se puede deshacer.",
      cancel: "Cancelar",
      delete: "Eliminar",
    },
  },

  viewsManagement: {
    titleUpdate: "Editar vista",
    titleCreate: "Crear vista",
    description: "Ingresa los datos de la vista a continuación.",
    save: "Guardar",
    continue: "Continuar",
    back: "Atrás",
    form: {
      name: "Nombre",
      description: "Descripción",

      errors: {
        name: "El nombre es obligatorio",
        nameNoSpaces: "El nombre no puede contener espacios",
        description: "La descripción es obligatoria",
      },

      placeholders: {
        name: "Ingresa el nombre de la vista",
        description: "Ingresa la descripción de la vista",
      },
    },
  },

  tableActions: {
    actions: "Acciones",
    editView: "Editar vista",
    deleteView: "Eliminar vista",
    copyId: "Copiar ID",
  },

  toast: {
    createView: {
      success: "Vista creada exitosamente",
      error: "Error al crear la vista",
    },
    updateView: {
      success: "Vista actualizada exitosamente",
      error: "Error al actualizar la vista",
    },
    deleteView: {
      success: "Vista eliminada exitosamente",
      error: "Error al eliminar la vista",
    },
  },
};

export default language_es;
