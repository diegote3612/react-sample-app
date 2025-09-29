import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Trash2 } from "lucide-react";
import { Language } from "../../utils/dictionary/language_en";
import { EventType } from "@/services/interfaces/events.ts";

interface Props {
  event: EventType;
  dictionary: Language;
  handleDeleteEventType: (eventTypeID: string) => void;
}

const DeleteModal = ({ event, dictionary, handleDeleteEventType }: Props) => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          id={`delete-${event._id}`}
          size="sm"
          variant="outline"
          className="rounded-full"
        >
          <Trash2 color="var(--destructive)" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {dictionary.eventTypesTable.deleteModal.title} - {event.name}
          </DialogTitle>
          <DialogDescription>
            {dictionary.eventTypesTable.deleteModal.description}
          </DialogDescription>
        </DialogHeader>
        <div className="flex justify-between mt-6">
          <DialogClose asChild>
            <Button variant="outline">
              {dictionary.eventTypesTable.deleteModal.cancel}
            </Button>
          </DialogClose>
          <Button
            type="submit"
            variant="destructive"
            onClick={(e) => {
              e.stopPropagation();
              handleDeleteEventType(event._id ?? "");
            }}
          >
            {dictionary.eventTypesTable.deleteModal.delete}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteModal;
