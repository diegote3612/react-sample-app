import { STEPS_IDS } from "../constants";

const language_es = {
  title: "Plantillas",
  description:
    "Tendrá acceso a las plantillas registradas, desde cualquier proyecto.",

  templateManagement: {
    titleUpdate: "Editar plantilla",
    titleCreate: "Crear plantilla",
    description: "Ingrese los datos de la plantilla a continuación.",
    save: "Guardar",
    continue: "Continuar",
    back: "Volver",

    form: {
      name: "Nombre",
      import_config: "Importar configuración (opcional)",
      description: "Descripción",
      private: "Privado",
      roles: "Roles",
      searchRoles: "Buscar roles",
      selectRoles: "Roles",
      selectAll: "Seleccionar todos",

      errors: {
        name: "El nombre es obligatorio",
        description: "La descripción es obligatoria",
        roles: "Debe seleccionar al menos un rol",
      },

      placeholders: {
        name: "Ingrese el nombre de la plantilla",
        import_config: "Importe la configuración de la plantilla",
        description: "Ingrese la descripción de la plantilla",
      },

      steps: [
        {
          id: STEPS_IDS.GENERAL,
          title: "Información general",
        },
        {
          id: STEPS_IDS.ROLES,
          title: "Roles",
        },
      ],
    },
  },

  templatesTable: {
    addTemplate: "Agregar plantilla",
    searchTemplate: "Buscar plantilla",
    noTemplates: "No se encontraron plantillas",

    columns: {
      name: "Nombre",
    },

    deleteModal: {
      title: "¿Estás seguro de que quieres eliminar esta plantilla?",
      description: "Esta acción no se puede deshacer.",
      cancel: "Cancelar",
      delete: "Eliminar",
    },
  },
};

export default language_es;
