import { Briefcase, ChartBar, Earth, Gauge, Table } from "lucide-react";

const language_en = {
  appSidebar: {
    itemsMenu: [
      {
        title: "Dashboard",
        url: "/dashboard",
        icon: <Gauge />,
        permissions: ["dashboard:view"],
      },
      {
        title: "System",
        icon: <Earth />,
        permissions: [
          "system.event_types:view",
          "system.activities:view",
          "system.templates:view",
        ],
        items: [
          {
            title: "Event types",
            url: "/system/event-types",
            permissions: ["system.event_types:view"],
          },
          {
            title: "Activities",
            url: "/system/activities",
            permissions: ["system.activities:view"],
          },
          /*{
            title: "Templates",
            url: "/system/templates",
            permissions: ["system.templates:view"],
          },*/
        ],
      },
      {
        title: "Administration",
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
            title: "Projects",
            url: "/administration/projects",
            permissions: ["administration.projects:view"],
          },
        ],
      },
      {
        title: "Dynamic data management",
        icon: <Table />,
        permissions: [
          "dynamic_data.objects_modeler:view",
          "dynamic_data.events_modeler:view",
          "dynamic_data.group_views:view",
        ],
        items: [
          {
            title: "Object modeler",
            url: "/dynamic-data/objects-modeler",
            permissions: ["dynamic_data.objects_modeler:view"],
          },
          {
            title: "Events modeler",
            url: "/dynamic-data/events-modeler",
            permissions: ["dynamic_data.events_modeler:view"],
          },
          {
            title: "Group Views",
            url: "/dynamic-data/group-views",
            permissions: ["dynamic_data.group_views:view"],
          },
        ],
      },
      {
        title: "Analitics",
        icon: <ChartBar />,
        permissions: ["analytics.view"],
        items: [
          {
            title: "Reports",
            url: "/reports",
            permissions: ["analytics.view"],
          },
        ],
      },
    ],
  },
  header: {
    majorBook: "Major book",
    languageSelector: {
      language: "Language",
      english: "English",
      spanish: "Spanish",
    },
    themeSelector: {
      light: "Light",
      dark: "Dark",
    },
    profileDropdown: {
      profile: "Profile",
      logout: "Logout",
    },
  },
  download: "Download",
  selectTenant: "Select tenant",
  selectProject: "Select project",
};

export default language_en;
