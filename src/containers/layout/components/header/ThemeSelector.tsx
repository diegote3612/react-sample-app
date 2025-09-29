import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { useTheme } from "@/components/ui/theme-provider";
import { useUiStore } from "@/store/uiStore";
import { getDictionary } from "../../utils/functions";

import { Moon, Sun } from "lucide-react";

const ThemeSelector = () => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language).header.themeSelector;

  const { theme, setTheme } = useTheme();
  const setUiTheme = useUiStore((state) => state.setUiTheme);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem
          id="theme-light"
          className={theme === "light" ? "bg-accent" : ""}
          onClick={() => {
            setTheme("light");
            setUiTheme("light");
          }}
        >
          {dictionary.light}
        </DropdownMenuItem>
        <DropdownMenuItem
          id="theme-dark"
          className={theme === "dark" ? "bg-accent" : ""}
          onClick={() => {
            setTheme("dark");
            setUiTheme("dark");
          }}
        >
          {dictionary.dark}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ThemeSelector;
