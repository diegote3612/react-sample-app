import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { eventsService } from "@/services/events";
import { useAuthStore } from "@/store/authStore";

const useEventsFlowStep = () => {
  const selectedTenant = useAuthStore((state) => state.selectedTenant);
  const selectedProject = useAuthStore((state) => state.selectedProject);

  const [currentPage, setCurrentPage] = useState<number>(1);

  const { isPending: loadingEventFlows, data: eventList } = useQuery({
    queryKey: ["event-types-from-objects-modeler"],
    queryFn: () =>
      eventsService.listEvents(
        selectedTenant?.id ?? "",
        selectedProject?.id ?? "",
        currentPage,
        10,
      ),
  });

  return {
    /* States */
    loadingEventFlows,
    eventFlowsData: eventList,

    /* Function States */
    setCurrentPage,
  };
};

export default useEventsFlowStep;
