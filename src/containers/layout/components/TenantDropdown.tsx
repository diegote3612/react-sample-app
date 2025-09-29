import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Command,
  CommandGroup,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { useUiStore } from "@/store/uiStore";
import { getDictionary } from "../utils/functions";

import { ChevronsUpDown } from "lucide-react";
import { useAuthStore } from "@/store/authStore";

interface Props {
  className?: string;
}

const TenantDropdown = ({ className = "" }: Props) => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);

  const [open, setOpen] = useState(false);

  const tenants = useAuthStore((state) => state.tenants);
  const selectedTenant = useAuthStore((state) => state.selectedTenant);
  const setSelectedTenant = useAuthStore((state) => state.setSelectedTenant);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild className={className}>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="justify-between w-full md:w-[190px]"
        >
          <span className="truncate">
            {selectedTenant?.display_name || dictionary.selectTenant}
          </span>
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[270px] md:w-[190px] p-0">
        <Command className="w-full">
          <CommandList>
            <CommandGroup>
              {tenants.map((tenant) => (
                <CommandItem
                  key={tenant.id}
                  value={tenant.id}
                  className={tenant.id === selectedTenant?.id ? "bg-muted" : ""}
                  onSelect={() => {
                    if (tenant.id !== selectedTenant?.id) {
                      setSelectedTenant(tenant);
                    }
                    setOpen(false);
                  }}
                >
                  <span className="truncate block w-full">
                    {tenant.display_name}
                  </span>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};

export default TenantDropdown;
