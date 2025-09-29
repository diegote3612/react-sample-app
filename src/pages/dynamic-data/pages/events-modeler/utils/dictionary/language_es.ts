const language_es = {
  title: "Flujos de eventos",
  description:
    "Los flujos de eventos son una forma de automatizar tareas y procesos en su aplicación. Puede crear flujos de eventos para realizar acciones específicas cuando ocurren ciertos eventos en su aplicación.",

  eventFlowsTable: {
    addEventFlow: "Agregar flujo de evento",
    searchEventFlow: "Buscar flujo de evento",
    noEventFlows: "No se encontraron flujos de eventos",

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
      title: "¿Estás seguro de que quieres eliminar este flujo de evento?",
      description:
        "Al eliminar este flujo de evento, se eliminarán todos los flujos asociados a él. Esta acción no se puede deshacer.",
      cancel: "Cancelar",
      delete: "Eliminar",
    },
  },

  tableActions: {
    actions: "Acciones",
    editEventFlow: "Editar evento",
    deleteEventFlow: "Eliminar evento",
    copyId: "Copiar ID",
  },

  eventsManagement: {
    titleUpdate: "Editar flujo de evento",
    titleCreate: "Crear flujo de evento",
    description: "Ingresa los datos del flujo de evento a continuación.",
    save: "Guardar",
    continue: "Continuar",
    back: "Atrás",
    form: {
      name: "Nombre",
      description: "Descripción",
      icon: "Icono",
      hook_type: "Tipo de gancho",

      errors: {
        name: "El nombre es obligatorio",
        nameNoSpaces: "El nombre no puede contener espacios",
        description: "La descripción es obligatoria",
        icon: "El icono es requerido",
        hookType: "El tipo de gancho es requerido",
      },

      placeholders: {
        name: "Ingresa el nombre del flujo de evento",
        description: "Ingresa la descripción del flujo de evento",
        icon: "Ingrese el icono del tipo de evento",
        hookType: "Ingrese el tipo de gancho del tipo de evento",
      },
    },
  },

  toast: {
    createEvent: {
      success: "Flujo de eventos creado exitosamente",
      error: "Error al crear el flujo de eventos",
    },
    updateEvent: {
      success: "Flujo de eventos actualizado exitosamente",
      error: "Error al actualizar el flujo de eventos",
    },
    deleteEvent: {
      success: "Flujo de eventos eliminado exitosamente",
      error: "Error al eliminar el flujo de eventos",
    },
  },
};

export default language_es;
