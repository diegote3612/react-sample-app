import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Language } from "../utils/dictionary/language_en";
import { TenantType } from "@/services/interfaces/tenants.ts";

interface Props {
  open: boolean;
  selectedTenant: TenantType | null;
  loadingAction: boolean;
  onOpenChange: (open: boolean) => void;
  dictionary: Language;
  handleDeleteEventFlow: () => void;
}

const DeleteModal = ({
  open,
  selectedTenant,
  loadingAction,
  onOpenChange,
  dictionary,
  handleDeleteEventFlow,
}: Props) => {
  return (
    <Dialog
      open={open}
      onOpenChange={(open) => {
        // Prevent closing when loading
        if (!open && loadingAction) {
          return;
        }
        onOpenChange(open);
      }}
    >
      <DialogContent
        onPointerDownOutside={(e) => {
          // Prevent closing when clicking outside during loading
          if (loadingAction) {
            e.preventDefault();
          }
        }}
        onEscapeKeyDown={(e) => {
          // Prevent closing with Escape key during loading
          if (loadingAction) {
            e.preventDefault();
          }
        }}
      >
        <DialogHeader>
          <DialogTitle className="text-base">
            {dictionary.tenantsTable.deleteModal.title} -{" "}
            {selectedTenant?.display_name}
          </DialogTitle>
          <DialogDescription>
            {dictionary.tenantsTable.deleteModal.description}
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="mt-6">
          <Button
            id="delete-event-action"
            type="submit"
            disabled={loadingAction}
            onClick={handleDeleteEventFlow}
          >
            {loadingAction ? "Eliminando..." : "Eliminar"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteModal;
