import { Briefcase, ChartBar, Earth, Gauge, Table } from "lucide-react";

const language_es = {
  appSidebar: {
    itemsMenu: [
      {
        title: "Tableros de control",
        url: "/dashboard",
        icon: <Gauge />,
        permissions: ["dashboard:view"],
      },
      {
        title: "Sistema",
        icon: <Earth />,
        permissions: [
          "system.event_types:view",
          "system.activities:view",
          "system.templates:view",
        ],
        items: [
          /*{
            title: "Tipos de eventos",
            url: "/system/event-types",
            permissions: ["system.event_types:view"],
          },*/
          {
            title: "Actividades",
            url: "/system/activities",
            permissions: ["system.activities:view"],
          },
          /* {
            title: "Plantillas",
            url: "/system/templates",
            permissions: ["system.templates:view"],
          },*/
        ],
      },
      {
        title: "Administración",
        icon: <Briefcase />,
        permissions: [
          "administration.tenants:view",
          "administration.projects:view",
        ],
        items: [
          {
            title: "Tenants",
            url: "/administration/tenants",
            permissions: ["administration.tenants:view"],
          },
          {
            title: "Proyectos",
            url: "/administration/projects",
            permissions: ["administration.projects:view"],
          },
        ],
      },
      {
        title: "Gestión de datos dinámicos",
        icon: <Table />,
        permissions: [
          "dynamic_data.objects_modeler:view",
          "dynamic_data.events_modeler:view",
          "dynamic_data.group_views:view",
        ],
        items: [
          {
            title: "Modelador de objetos",
            url: "/dynamic-data/objects-modeler",
            permissions: ["dynamic_data.objects_modeler:view"],
          },
          {
            title: "Modelador de eventos",
            url: "/dynamic-data/events-modeler",
            permissions: ["dynamic_data.events_modeler:view"],
          },
          {
            title: "Grupos de vistas",
            url: "/dynamic-data/group-views",
            permissions: ["dynamic_data.group_views:view"],
          },
        ],
      },
      {
        title: "Analítica",
        icon: <ChartBar />,
        permissions: ["analytics.view"],
        items: [
          {
            title: "Reportes",
            url: "/reports",
            permissions: ["analytics.view"],
          },
        ],
      },
    ],
  },
  header: {
    majorBook: "Libro mayor",
    languageSelector: {
      language: "Idioma",
      english: "Inglés",
      spanish: "Español",
    },
    themeSelector: {
      light: "Claro",
      dark: "Oscuro",
    },
    profileDropdown: {
      profile: "Perfil",
      logout: "Cerrar sesión",
    },
  },
  download: "Descargar",
  selectTenant: "Seleccionar tenant",
  selectProject: "Seleccionar proyecto",
};

export default language_es;
