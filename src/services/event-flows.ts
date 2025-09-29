import api from "./api";

import { EventFlowsResponseType } from "./interfaces/event-flows";

/**
 * List event types
 * @returns EventFlowsResponseType
 */
const listEventFlows = async (): Promise<EventFlowsResponseType> => {
  const response = await api.get("/event-flows");
  return response.data;
};

export const eventFlowsService = {
  listEventFlows,
};
