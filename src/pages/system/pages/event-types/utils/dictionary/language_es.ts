const language_es = {
  title: "Tipos de eventos",
  description:
    "Tendrá acceso a los eventos registrados, desde cualquier proyecto.",

  eventManagement: {
    titleUpdate: "Editar tipo de evento",
    titleCreate: "Crear tipo de evento",
    description: "Ingrese los datos del tipo de evento a continuación.",
    save: "Guardar",

    form: {
      name: "Nombre",
      icon: "Icono",
      hook_type: "Tipo de gancho",
      description: "Descripción",

      errors: {
        name: "El nombre es requerido",
        icon: "El icono es requerido",
        hookType: "El tipo de gancho es requerido",
        description: "La descripción es requerida",
      },

      placeholders: {
        name: "Ingrese el nombre del tipo de evento",
        icon: "Ingrese el icono del tipo de evento",
        hookType: "Ingrese el tipo de gancho del tipo de evento",
        description: "Ingrese la descripción del tipo de evento",
      },
    },
  },

  toast: {
    createEventType: {
      success: "Tipo de evento creado exitosamente",
      error: "Error al crear el tipo de evento",
    },
    updateEventType: {
      success: "Tipo de evento actualizado exitosamente",
      error: "Error al actualizar el tipo de evento",
    },
    deleteEventType: {
      success: "Tipo de evento eliminado exitosamente",
      error: "Error al eliminar el tipo de evento",
    },
  },

  eventTypesTable: {
    addEventType: "Agregar tipo de evento",
    searchEventType: "Buscar tipo de evento",
    noEventTypes: "No se encontraron tipos de evento",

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
      title: "¿Estás seguro de que quieres eliminar este tipo de evento?",
      description:
        "Al eliminar este tipo de evento, se eliminarán todos los eventos asociados a él. Esta acción no se puede deshacer.",
      cancel: "Cancelar",
      delete: "Eliminar",
    },
  },
};

export default language_es;
