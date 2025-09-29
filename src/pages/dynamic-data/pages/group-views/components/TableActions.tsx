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

import { GroupViewType } from "@/services/interfaces/group-views.ts";

interface Props {
  groupView: GroupViewType;
  dictionary: Language;
  setSelectedGroupView: (groupView: GroupViewType) => void;
  onSheetActionOpenChange: (open: boolean) => void;
  onModalDeleteOpenChange: (open: boolean) => void;
}

const TableActions = ({
  groupView,
  dictionary,
  setSelectedGroupView,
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
            onClick={() => navigator.clipboard.writeText(groupView._id ?? "")}
          >
            <Copy style={{ width: 20, height: 20 }} />
            {dictionary.tableActions.copyId}
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => {
              setSelectedGroupView(groupView);
              onSheetActionOpenChange(true);
            }}
          >
            <Pencil style={{ width: 20, height: 20 }} />
            {dictionary.tableActions.editGroupView}
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => {
              setSelectedGroupView(groupView);
              onModalDeleteOpenChange(true);
            }}
          >
            <Trash style={{ width: 20, height: 20 }} />
            {dictionary.tableActions.deleteGroupView}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default TableActions;
