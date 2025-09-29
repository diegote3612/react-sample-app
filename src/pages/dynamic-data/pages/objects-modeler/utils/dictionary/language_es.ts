import { STEPS_IDS } from "../constants";

const language_es = {
  title: "Modelador de Objetos",
  createObject: "Crear nuevo objeto",
  updateObject: "Actualizar objeto",
  saveChanges: "Guardar cambios",

  dragMenu: {
    title: "Tipos de Nodos",
    object: "Objeto",
  },

  deleteNodeModal: {
    title: "Eliminar Nodo",
    message: "¿Está seguro de que desea eliminar este nodo?",
    cancel: "Cancelar",
    confirm: "Eliminar",
  },

  tooltip: {
    deleteObjectInfo:
      "Para eliminar un objeto, debe seleccionarlo y oprimir la tecla suprimir/delete.",
  },

  toast: {
    createObjectDataModeler: {
      success: "Modelo de datos creado con éxito",
      error: "Error al crear el modelo de datos",
    },
    updateObjectDataModeler: {
      success: "Modelo de datos actualizado con éxito",
      error: "Error al actualizar el modelo de datos",
    },
    deleteObjectDataModeler: {
      success: "Modelo de datos eliminado con éxito",
      error: "Error al eliminar el modelo de datos",
    },
  },

  objectManagement: {
    steps: [
      {
        id: STEPS_IDS.GENERAL,
        title: "Información General",
      },
      {
        id: STEPS_IDS.EVENTS,
        title: "Eventos",
      },
    ],

    save: "Guardar",
    continue: "Continuar",
    back: "Atrás",

    generalForm: {
      name: "Nombre de objeto",
      displayName: "Nombre para mostrar del objeto",

      errors: {
        name: "El nombre es obligatorio",
        displayName: "El nombre para mostrar es obligatorio",
        displayNameCapital: "El nombre debe iniciar por mayusculas",
        displayNameUnderscore: "El nombre no debe incluir guiones bajos (_)",
        columnId: "El ID de la columna es obligatorio",
        columnName: "El nombre de la columna es obligatorio",
        type: "El tipo de columna es obligatorio",
        length: "La longitud de la columna es obligatoria",
        specialCharactersCapital:
          "No inicia con mayuscula o  contiene caracter especial",
        specialCharacters: "Contiene caracter especial o espacio",
      },

      placeholders: {
        name: "Ingrese el nombre del objeto",
        displayName: "Ingrese el nombre para mostrar del objeto",
      },
    },

    eventsForm: {
      searchFlow: "Buscar flujo de eventos",
      notFound: "No se encontraron flujos de eventos",
      saveButton: "Guardar objeto",

      eventTable: {
        label:
          "Selecciona los flujos de eventos que deseas agregar a la secuencia",
        columns: {
          name: "Nombre",
        },
      },

      orderFlows: {
        label: "Ordena la secuencia de los flujos de eventos seleccionados",
        empty: "No hay flujos seleccionados",
      },
    },
  },
};

export default language_es;
