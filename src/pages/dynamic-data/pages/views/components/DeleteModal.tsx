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

import { ViewType } from "@/services/interfaces/views.ts";

interface Props {
  open: boolean;
  selectedView: ViewType | null;
  dictionary: Language;
  loadingAction: boolean;
  onOpenChange: (open: boolean) => void;
  handleDeleteView: () => void;
}

const DeleteModal = ({
  open,
  selectedView,
  dictionary,
  loadingAction,
  onOpenChange,
  handleDeleteView,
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
            {dictionary.viewsTable.deleteModal.title} - {selectedView?.name}
          </DialogTitle>
          <DialogDescription>
            {dictionary.viewsTable.deleteModal.description}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="mt-6">
          <Button
            id="delete-event-action"
            type="submit"
            disabled={loadingAction}
            onClick={handleDeleteView}
          >
            {loadingAction ? "Eliminando..." : "Eliminar"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteModal;
