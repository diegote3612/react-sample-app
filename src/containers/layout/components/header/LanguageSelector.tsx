import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { useUiStore } from "@/store/uiStore";
import { getDictionary } from "../../utils/functions";

import { Globe } from "lucide-react";

const LanguageSelector = () => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language).header.languageSelector;

  const setLanguage = useUiStore((state) => state.setLanguage);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="p-2">
          <Globe size={20} className="w-20 h-20" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="min-w-[90px]">
        <DropdownMenuGroup>
          <DropdownMenuItem
            id="language-en"
            className={language === "en" ? "bg-accent" : ""}
            onClick={() => setLanguage("en")}
          >
            {dictionary.english}
          </DropdownMenuItem>
          <DropdownMenuItem
            id="language-es"
            className={language === "es" ? "bg-accent" : ""}
            onClick={() => setLanguage("es")}
          >
            {dictionary.spanish}
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default LanguageSelector;
