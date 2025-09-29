import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { useUiStore } from "@/store/uiStore";
import { getDictionary } from "../../utils/functions";
import { FlowNode } from "@/containers/events-flow/interfaces/event-flow.ts";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirmDelete: () => void;
  selectedNode: FlowNode | null;
}

const DeleteNodeModal = ({
  open,
  onOpenChange,
  onConfirmDelete,
  selectedNode,
}: Props) => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language).deleteNodeModal;
  console.log(selectedNode);
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>
            {dictionary.title} - {selectedNode?.data.label}
          </DialogTitle>
          <DialogDescription>{dictionary.message}</DialogDescription>
        </DialogHeader>
        <div className="flex justify-between mt-6">
          <DialogClose asChild>
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              {dictionary.cancel}
            </Button>
          </DialogClose>
          <Button variant="destructive" onClick={onConfirmDelete}>
            {dictionary.confirm}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteNodeModal;
