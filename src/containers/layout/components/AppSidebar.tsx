import * as React from "react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarRail,
} from "@/components/ui/sidebar";

import ProjectDropdown from "./ProjectDropdown";
import SidebarHeader from "./SidebarHeader";
import SidebarItem from "./SidebarItem";
import TenantDropdown from "./TenantDropdown";

import { useUiStore } from "@/store/uiStore";
import { useAuthStore } from "@/store/authStore";
import {
  filterSidebarItemsByPermissions,
  getDictionary,
} from "../utils/functions";

import { SidebarItem as SidebarItemType } from "../interfaces/sidebar";
import { useOperatorViewsStore } from "@/store/operatorViewsStore";
import { Table } from "lucide-react";

const AppSidebar = ({ ...props }: React.ComponentProps<typeof Sidebar>) => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language).appSidebar;

  const user = useAuthStore((state) => state.user);
  const userPermissions = user?.permissions || [];
  const isOperatorRole = user?.roles.includes("operator");

  const operatorGroupViews = useOperatorViewsStore((state) => state.groupViews);

  let sidebarItems: SidebarItemType[] = [];

  if (isOperatorRole) {
    sidebarItems = [
      dictionary.itemsMenu.find((item) => item.url === "/dashboard"),
      ...operatorGroupViews
        .filter((group) => group.views && group.views.length > 0)
        .map((group) => ({
          title: group.name,
          icon: <Table />,
          items: group.views.map((view) => ({
            title: view.name,
            url: `/operator/group/${group.id}/view/${view.id}`,
          })),
        })),
    ].filter((item) => item !== undefined && item !== null);
  } else {
    sidebarItems = filterSidebarItemsByPermissions(
      dictionary.itemsMenu,
      userPermissions,
    );
  }

  return (
    <Sidebar {...props}>
      <SidebarContent className="gap-0 bg-background text-white">
        <SidebarHeader />
        <SidebarMenu>
          {sidebarItems.map((item, index) => (
            <SidebarItem key={index} item={item} />
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="bg-background">
        <div className="flex md:hidden flex-col items-center gap-y-4 my-2">
          <TenantDropdown />
          <ProjectDropdown />
        </div>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
};

export default AppSidebar;
