import { Outlet } from "react-router";

import {
  SidebarInset,
  SidebarProvider,
  useSidebar,
} from "@/components/ui/sidebar";

import AppSidebar from "./components/AppSidebar";
import Header from "./components/Header";

import { cn } from "@/lib/utils";

const MainContent = () => {
  const { isMobile } = useSidebar();

  return (
    <main
      className={cn("p-8 sm:p-10 w-full h-full", isMobile && "w-svw h-full")}
    >
      <Outlet />
    </main>
  );
};

const Layout = () => {
  return (
    <SidebarProvider className="overflow-hidden">
      <AppSidebar />
      <SidebarInset>
        <Header />
        <MainContent />
      </SidebarInset>
    </SidebarProvider>
  );
};

export default Layout;
