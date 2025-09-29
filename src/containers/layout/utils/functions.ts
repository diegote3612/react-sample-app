import { hasPermission } from "@/utils/functions/auth";
import { SidebarItem } from "../interfaces/sidebar";
import ln_en from "./dictionary/language_en";
import ln_es from "./dictionary/language_es";

/**
 * Returns the dictionary structure according to the current language
 * @param language - The language to use
 * @returns The dictionary of the app
 */
export const getDictionary = (language: string) => {
  switch (language) {
    case "es":
      return ln_es;
    case "en":
      return ln_en;
    default:
      return ln_es;
  }
};

export const filterSidebarItemsByPermissions = (
  items: SidebarItem[],
  userPermissions: string[],
): SidebarItem[] =>
  items
    .map((item) => {
      const filteredItems = item.items
        ? filterSidebarItemsByPermissions(item.items, userPermissions)
        : undefined;

      const requiredPermissions = item.permissions || [];
      const hasAnyPermission =
        requiredPermissions.length === 0 ||
        requiredPermissions.some((perm) =>
          hasPermission(userPermissions, perm),
        );

      if (hasAnyPermission) {
        return { ...item, items: filteredItems };
      }
      return null;
    })
    .filter(Boolean) as SidebarItem[];
