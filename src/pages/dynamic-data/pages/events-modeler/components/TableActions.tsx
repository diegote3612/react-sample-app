import { Copy, EllipsisVertical, Pencil, Trash } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Language } from "../utils/dictionary/language_en";

import { EventType } from "@/services/interfaces/events.ts";

interface Props {
  event: EventType;
  dictionary: Language;
  setSelectedEvent: (event: EventType) => void;
  onSheetActionOpenChange: (open: boolean) => void;
  onModalDeleteOpenChange: (open: boolean) => void;
}

const TableActions = ({
  event,
  dictionary,
  setSelectedEvent,
  onSheetActionOpenChange,
  onModalDeleteOpenChange,
}: Props) => {
  return (
    <div onClick={(e) => e.stopPropagation()}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 w-8 p-0">
            <EllipsisVertical />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>
            {dictionary.tableActions.actions}
          </DropdownMenuLabel>
          <DropdownMenuItem
            onClick={() => navigator.clipboard.writeText(event._id ?? "")}
          >
            <Copy style={{ width: 20, height: 20 }} />
            {dictionary.tableActions.copyId}
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => {
              setSelectedEvent(event);
              onSheetActionOpenChange(true);
            }}
          >
            <Pencil style={{ width: 20, height: 20 }} />
            {dictionary.tableActions.editEventFlow}
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => {
              setSelectedEvent(event);
              onModalDeleteOpenChange(true);
            }}
          >
            <Trash style={{ width: 20, height: 20 }} />
            {dictionary.tableActions.deleteEventFlow}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default TableActions;
