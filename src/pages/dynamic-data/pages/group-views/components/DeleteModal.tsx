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

import { GroupViewType } from "@/services/interfaces/group-views.ts";

interface Props {
  open: boolean;
  selectedGroupView: GroupViewType | null;
  dictionary: Language;
  loadingAction: boolean;
  onOpenChange: (open: boolean) => void;
  handleDeleteGroupView: () => void;
}

const DeleteModal = ({
  open,
  selectedGroupView,
  dictionary,
  loadingAction,
  onOpenChange,
  handleDeleteGroupView,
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
            {dictionary.groupViewsTable.deleteModal.title} -{" "}
            {selectedGroupView?.name}
          </DialogTitle>
          <DialogDescription>
            {dictionary.groupViewsTable.deleteModal.description}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="mt-6">
          <Button
            id="delete-event-action"
            type="submit"
            disabled={loadingAction}
            onClick={handleDeleteGroupView}
          >
            {loadingAction ? "Eliminando..." : "Eliminar"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteModal;
