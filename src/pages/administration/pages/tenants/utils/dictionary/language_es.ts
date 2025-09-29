import { STEPS_IDS } from "../constants";

const language_es = {
  title: "Tenants",
  description:
    "Tendrás acceso a los tenants registrados, desde cualquier proyecto.",

  toast: {
    createTenant: {
      success: "Tenant creado con éxito",
      error: "Error al crear el tenant",
    },
    updateTenant: {
      success: "Tenant actualizado con éxito",
      error: "Error al actualizar el tenant",
    },
    deleteTenant: {
      success: "Tenant eliminado con éxito",
      error: "Error al eliminar el tenant",
    },
  },

  tableActions: {
    actions: "Acciones",
    editTenant: "Editar tenant",
    deleteTenant: "Eliminar tenant",
    copyId: "Copiar ID",
  },

  tenantsManagement: {
    titleUpdate: "Editar tenant",
    titleCreate: "Crear tenant",
    description: "Ingrese los datos del tenant a continuación.",
    save: "Guardar",
    continue: "Continuar",
    back: "Volver",
    form: {
      name: "Nombre",
      displayName: "Nombre",
      description: "Descripción",
      roles: "Roles",
      searchRoles: "Buscar roles",
      selectRoles: "Seleccionar roles",
      selectAll: "Seleccionar todos",
      noRolesFound: "No se encontraron roles",

      errors: {
        name: "El nombre es obligatorio",
        nameNoSpaces: "El nombre no debe contener espacios",
        displayName: "El nombre es obligatorio",
        description: "La descripción es obligatoria",
        roles: "Debe seleccionar al menos un rol",
      },

      placeholders: {
        name: "Ingrese el nombre del tenant",
        displayName: "Ingrese el nombre del tenant",
        description: "Ingrese la descripción del tenant",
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

  tenantsTable: {
    addTenant: "Agregar tenant",
    searchTenant: "Buscar tenant",
    noTenants: "No se encontraron tenants",

    columns: {
      name: "Nombre",
      display_name: "Nombre",
      description: "Descripción",
    },

    deleteModal: {
      title: "¿Estás seguro de que deseas eliminar este tenant?",
      description:
        "Esta acción no se puede deshacer. Esto eliminará permanentemente el tenant.",
      cancel: "Cancelar",
      delete: "Eliminar",
    },
  },
};

export default language_es;
