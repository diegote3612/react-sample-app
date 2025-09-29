export const STEPS_IDS = {
  GENERAL: "general",
  ROLES: "roles",
};

export const mockRoles = [
  {
    id: "role1",
    label: "Administrator",
    permissions: ["CREATE", "READ", "UPDATE", "DELETE"],
  },
  {
    id: "role2",
    label: "Editor",
    permissions: ["READ", "UPDATE"],
  },
  {
    id: "role3",
    label: "Viewer",
    permissions: ["READ"],
  },
  {
    id: "role4",
    label: "Manager",
    permissions: ["CREATE", "READ", "UPDATE"],
  },
];
