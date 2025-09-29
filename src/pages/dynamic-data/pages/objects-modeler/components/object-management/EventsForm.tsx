import { useEffect, useState } from "react";
import { useUiStore } from "@/store/uiStore";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

import EventsTable from "./events-form/EventsTable";
import OrderFlows from "./events-form/OrderFlows";

import { getDictionary } from "../../utils/functions";

import { EventsResponseType, EventType } from "@/services/interfaces/events";
import { Node } from "../../interfaces/objectModeler";
import { ObjectDataResponseType } from "@/services/interfaces/object-data";

interface Props {
  nodes: Node[];
  objectDataModel?: ObjectDataResponseType;
  loadingEventFlows: boolean;
  eventFlowsData?: EventsResponseType;
  selectedNode: Node | null;
  setNodes: (nodes: Node[]) => void;
  handleSaveObjectData: (
    selectedNodes: EventType[],
    selectedNode: Node | null,
  ) => void;
}

const EventsForm = ({
  loadingEventFlows,
  eventFlowsData,
  selectedNode,
  handleSaveObjectData,
}: Props) => {
  const [selectedFlows, setSelectedFlows] = useState<EventType[] | null>(null);

  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);

  useEffect(() => {
    if (
      eventFlowsData?.data &&
      selectedNode?.data?.events &&
      Array.isArray(selectedNode.data.events)
    ) {
      // Create a map for quick lookup of all available event flows
      const eventFlowsMap = new Map(
        eventFlowsData.data.map((flow) => [flow._id, flow]),
      );

      // Map the events in the original order they appear in selectedNode.data.events
      const matched = selectedNode.data.events
        .map((id) => eventFlowsMap.get(id))
        .filter(Boolean) as EventType[];

      setSelectedFlows(matched);
    }
  }, [eventFlowsData, selectedNode]);

  return (
    <div className="h-full overflow-auto">
      <div className="px-4 pb-10">
        <h6 className="text-sm font-semibold">
          {dictionary.objectManagement.eventsForm.eventTable.label}
        </h6>
        <EventsTable
          data={eventFlowsData?.data ?? []}
          selectedFlows={selectedFlows}
          setSelectedFlows={setSelectedFlows}
          dictionary={dictionary}
          loading={loadingEventFlows}
        />
        <Separator className="my-4" />
        <OrderFlows
          selectedFlows={selectedFlows}
          setSelectedFlows={setSelectedFlows}
        />
        <div className="mt-10 flex justify-end">
          <Button
            id="save-object-data"
            onClick={() =>
              handleSaveObjectData(selectedFlows ?? [], selectedNode)
            }
          >
            {dictionary.objectManagement.eventsForm.saveButton}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default EventsForm;
