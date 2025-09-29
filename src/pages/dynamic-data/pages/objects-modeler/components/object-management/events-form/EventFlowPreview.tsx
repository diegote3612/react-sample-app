import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import EventsModelerPage from "@/containers/events-flow/EventsFlow";

import { EventType } from "@/services/interfaces/events";

import { EyeIcon } from "lucide-react";

interface Props {
  eventFlow: EventType;
}

const EventFlowPreview = ({ eventFlow }: Props) => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">
          <EyeIcon className="w-4 h-4" color="var(--primary)" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-[90%] h-[80vh] sm:max-w-[90vw]">
        <DialogTitle className="hidden" />
        <DialogDescription className="hidden" />
        <EventsModelerPage action="view" eventFlowId={eventFlow._id} />
      </DialogContent>
    </Dialog>
  );
};

export default EventFlowPreview;
