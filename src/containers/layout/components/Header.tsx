import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";

import LanguageSelector from "./header/LanguageSelector";
import MajorBook from "./header/MajorBook";
import ProfileDropdown from "./header/ProfileDropdown";
import ProjectDropdown from "./ProjectDropdown";
import TenantDropdown from "./TenantDropdown";
import ThemeSelector from "./header/ThemeSelector";

const Header = () => {
  return (
    <header className="sticky top-0 flex items-center justify-between h-16 gap-2 px-4 bg-background shadow-md shrink-0">
      <div className="flex items-center justify-start space-x-2">
        <Button
          id="sidebar-toggle"
          variant="outline"
          className="w-10 h-10 rounded-full mr-6"
          asChild
        >
          <SidebarTrigger className="text-primary h-10 w-10 rounded-full hover:text-primary" />
        </Button>
        <div className="hidden md:flex items-center gap-x-2">
          <TenantDropdown />
          <ProjectDropdown />
        </div>
      </div>
      <div className="flex items-center justify-center gap-x-2">
        <MajorBook />
        <LanguageSelector />
        <ThemeSelector />
        <ProfileDropdown />
      </div>
    </header>
  );
};

export default Header;
