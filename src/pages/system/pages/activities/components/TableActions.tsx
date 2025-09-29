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

import { ActivityType } from "@/services/interfaces/activities.ts";

interface Props {
  activity: ActivityType;
  dictionary: Language;
  setSelectedActivity: (activity: ActivityType) => void;
  onSheetActionOpenChange: (open: boolean) => void;
  onModalDeleteOpenChange: (open: boolean) => void;
}

const TableActions = ({
  activity,
  dictionary,
  setSelectedActivity,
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
            {dictionary.activityManagement.form.actions}
          </DropdownMenuLabel>
          <DropdownMenuItem
            onClick={() => navigator.clipboard.writeText(activity._id ?? "")}
          >
            <Copy style={{ width: 20, height: 20 }} />
            {dictionary.tableActions.copyId}
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => {
              setSelectedActivity(activity);
              onSheetActionOpenChange(true);
            }}
          >
            <Pencil style={{ width: 20, height: 20 }} />
            {dictionary.tableActions.editActivity}
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => {
              setSelectedActivity(activity);
              onModalDeleteOpenChange(true);
            }}
          >
            <Trash style={{ width: 20, height: 20 }} />
            {dictionary.tableActions.deleteActivity}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default TableActions;
