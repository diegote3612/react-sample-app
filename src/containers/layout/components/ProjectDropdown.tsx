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

import { getDictionary } from "../utils/functions";
import { useAuthStore } from "@/store/authStore";
import { useUiStore } from "@/store/uiStore";

import { ChevronsUpDown } from "lucide-react";

interface Props {
  className?: string;
}

const ProjectDropdown = ({ className = "" }: Props) => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);

  const [open, setOpen] = useState(false);

  const projects = useAuthStore((state) => state.projects);
  const selectedProject = useAuthStore((state) => state.selectedProject);
  const setSelectedProject = useAuthStore((state) => state.setSelectedProject);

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
            {selectedProject
              ? projects.find((project) => project.id === selectedProject?.id)
                  ?.name
              : dictionary.selectProject}
          </span>
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[270px] md:w-[190px] p-0">
        <Command className="w-full">
          <CommandList>
            <CommandGroup>
              {projects.map((project) => (
                <CommandItem
                  key={project.id}
                  value={project.id}
                  className={
                    project.id === selectedProject?.id ? "bg-muted" : ""
                  }
                  onSelect={() => {
                    if (project.id !== selectedProject?.id) {
                      setSelectedProject(project);
                    }
                    setOpen(false);
                  }}
                >
                  <span className="truncate block w-full">{project.name}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};

export default ProjectDropdown;
