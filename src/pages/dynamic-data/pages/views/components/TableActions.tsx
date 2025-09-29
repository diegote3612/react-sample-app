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

import { ViewType } from "@/services/interfaces/views.ts";

interface Props {
  view: ViewType;
  dictionary: Language;
  setSelectedView: (view: ViewType) => void;
  onSheetActionOpenChange: (open: boolean) => void;
  onModalDeleteOpenChange: (open: boolean) => void;
}

const TableActions = ({
  view,
  dictionary,
  setSelectedView,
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
            onClick={() => navigator.clipboard.writeText(view._id ?? "")}
          >
            <Copy style={{ width: 20, height: 20 }} />
            {dictionary.tableActions.copyId}
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => {
              setSelectedView(view);
              onSheetActionOpenChange(true);
            }}
          >
            <Pencil style={{ width: 20, height: 20 }} />
            {dictionary.tableActions.editView}
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => {
              setSelectedView(view);
              onModalDeleteOpenChange(true);
            }}
          >
            <Trash style={{ width: 20, height: 20 }} />
            {dictionary.tableActions.deleteView}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default TableActions;
