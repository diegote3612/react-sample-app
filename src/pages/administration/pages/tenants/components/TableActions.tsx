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
import { TenantType } from "@/services/interfaces/tenants.ts";
import { Language } from "../utils/dictionary/language_en";

interface Props {
  tenant: TenantType;
  dictionary: Language;
  setSelectedTenant: (tenant: TenantType) => void;
  onSheetActionOpenChange: (open: boolean) => void;
  onModalDeleteOpenChange: (open: boolean) => void;
}

const TableActions = ({
  tenant,
  dictionary,
  setSelectedTenant,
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
            onClick={() => navigator.clipboard.writeText(tenant.id ?? "")}
          >
            <Copy style={{ width: 20, height: 20 }} />
            {dictionary.tableActions.copyId}
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => {
              setSelectedTenant(tenant);
              onSheetActionOpenChange(true);
            }}
          >
            <Pencil style={{ width: 20, height: 20 }} />
            {dictionary.tableActions.editTenant}
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => {
              setSelectedTenant(tenant);
              onModalDeleteOpenChange(true);
            }}
          >
            <Trash style={{ width: 20, height: 20 }} />
            {dictionary.tableActions.deleteTenant}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default TableActions;
