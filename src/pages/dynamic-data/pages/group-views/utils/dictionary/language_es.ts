const language_es = {
  title: "Vistas de Grupo",
  description:
    "Las vistas de grupo son una forma de organizar y visualizar datos en su aplicación. Puede crear vistas de grupo para mostrar información específica de manera personalizada según sus necesidades.",

  groupViewsTable: {
    addGroupView: "Agregar vista de grupo",
    searchGroupView: "Buscar vista de grupo",
    noGroupViews: "No se encontraron vistas de grupo",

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
      title: "¿Estás seguro de que quieres eliminar esta vista de grupo?",
      description:
        "Al eliminar esta vista de grupo, se eliminarán todos los elementos asociados a ella. Esta acción no se puede deshacer.",
      cancel: "Cancelar",
      delete: "Eliminar",
    },
  },

  tableActions: {
    actions: "Acciones",
    editGroupView: "Editar grupo de vista",
    deleteGroupView: "Eliminar grupo de vista",
    copyId: "Copy ID",
  },

  groupViewsManagement: {
    titleUpdate: "Editar vista de grupo",
    titleCreate: "Crear vista de grupo",
    description: "Ingresa los datos de la vista de grupo a continuación.",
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
        name: "Ingresa el nombre de la vista de grupo",
        description: "Ingresa la descripción de la vista de grupo",
      },
    },
  },

  toast: {
    createGroupView: {
      success: "Vista de grupo creada exitosamente",
      error: "Error al crear la vista de grupo",
    },
    updateGroupView: {
      success: "Vista de grupo actualizada exitosamente",
      error: "Error al actualizar la vista de grupo",
    },
    deleteGroupView: {
      success: "Vista de grupo eliminada exitosamente",
      error: "Error al eliminar la vista de grupo",
    },
  },
};

export default language_es;
