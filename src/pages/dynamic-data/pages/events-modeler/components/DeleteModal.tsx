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

import { EventType } from "@/services/interfaces/events.ts";

interface Props {
  open: boolean;
  selectedEvent: EventType | null;
  dictionary: Language;
  loadingAction: boolean;
  onOpenChange: (open: boolean) => void;
  handleDeleteEventFlow: () => void;
}

const DeleteModal = ({
  open,
  selectedEvent,
  dictionary,
  loadingAction,
  onOpenChange,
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
            {dictionary.eventFlowsTable.deleteModal.title} -{" "}
            {selectedEvent?.name}
          </DialogTitle>
          <DialogDescription>
            {dictionary.eventFlowsTable.deleteModal.description}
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
