import { useState } from "react";
import { Link, useLocation } from "react-router";
import { ChevronRight } from "lucide-react";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

import { SidebarItem as SidebarItemType } from "../interfaces/sidebar";

interface SidebarItemProps {
  item: SidebarItemType;
}

const SidebarItem = ({ item }: SidebarItemProps) => {
  const location = useLocation();
  const [isHovered, setIsHovered] = useState(false);

  const isPathMatching = (itemUrl: string | undefined) => {
    if (!itemUrl) return false;

    if (itemUrl === "/") return location.pathname === "/";

    return location.pathname.startsWith(itemUrl);
  };

  const isParentActive =
    isPathMatching(item.url) ||
    (item.items && item.items.some((subItem) => isPathMatching(subItem.url)));

  return item.items ? (
    <Collapsible
      key={item.title}
      className="group/collapsible"
      defaultOpen={isParentActive}
    >
      <SidebarGroup className="p-0">
        <SidebarGroupLabel
          asChild
          className="flex justify-start w-full p-0 cursor-pointer transition-all h-12 rounded-none hover:bg-muted px-4"
        >
          <CollapsibleTrigger
            className="flex items-center w-full cursor-pointer"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div className="flex items-center w-full">
              <div
                className={`w-6 h-6 transition-all ${
                  isHovered || isParentActive
                    ? "text-primary"
                    : "text-muted-foreground font-light"
                }`}
              >
                {item.icon}
              </div>
              <span
                className={`pl-4 text-sm text-left transition-all ${
                  isHovered || isParentActive
                    ? "text-primary font-semibold"
                    : "text-muted-foreground"
                }`}
              >
                {item.title}
              </span>
            </div>
            <ChevronRight
              className={`
              ${
                isHovered || isParentActive
                  ? "text-primary"
                  : "text-muted-foreground"
              }
              transition-transform group-data-[state=open]/collapsible:rotate-90
            `}
            />
          </CollapsibleTrigger>
        </SidebarGroupLabel>
        <CollapsibleContent>
          <SidebarGroupContent>
            {item.items.map((subItem) => {
              const isChildActive = isPathMatching(subItem.url);

              return (
                <Link to={subItem.url || "/"} key={subItem.title}>
                  <SidebarMenuItem className="cursor-pointer">
                    <SidebarMenuButton
                      className={`block w-full pl-16 pr-12 py-2 h-12 transition-all rounded-none cursor-pointer text-neutral-300 hover:bg-transparent ${
                        isChildActive
                          ? "text-primary font-semibold hover:text-primary"
                          : "text-muted-foreground hover:font-semibold hover:text-primary"
                      }`}
                    >
                      {subItem.title}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </Link>
              );
            })}
          </SidebarGroupContent>
        </CollapsibleContent>
      </SidebarGroup>
    </Collapsible>
  ) : (
    <Link to={item.url || "/"}>
      <SidebarMenuItem
        key={item.title}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <SidebarMenuButton
          asChild
          className="flex justify-start w-full p-0 cursor-pointer transition-all h-12 rounded-none hover:bg-muted px-4"
        >
          <div className="flex items-center">
            <div
              className={`w-6 h-6 transition-all ${
                isHovered || isParentActive
                  ? "text-primary"
                  : "text-muted-foreground"
              }`}
            >
              {item.icon}
            </div>
            <span
              className={`pl-2 transition-all ${
                isHovered || isParentActive
                  ? "text-primary font-semibold"
                  : "text-muted-foreground"
              }`}
            >
              {item.title}
            </span>
          </div>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </Link>
  );
};

export default SidebarItem;
