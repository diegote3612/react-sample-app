import api from "./api";
import { EventType } from "@/services/interfaces/events.ts";
import { EventTypesResponseType } from "@/services/interfaces/event-types.ts";

/**
 * List event types
 * @returns EventTypesResponseType
 */
const listEventTypes = async (
  tenantID: string | undefined,
  projectID: string | undefined,
): Promise<EventTypesResponseType> => {
  const response = await api.get(
    `/configuration/tenants/${tenantID}/projects/${projectID}/events/`,
  );
  return response.data;
};

const createEventType = async (
  tenantID: string | undefined,
  projectID: string | undefined,
  eventType: EventType,
): Promise<EventType> => {
  const response = await api.post(
    `/configuration/tenants/${tenantID}/projects/${projectID}/events`,
    eventType,
  );
  return response.data;
};

const updateEventType = async (
  tenantID: string | undefined,
  projectID: string | undefined,
  eventTypeID: string | undefined,
  eventType: EventType,
): Promise<EventType> => {
  const response = await api.put(
    `/configuration/tenants/${tenantID}/projects/${projectID}/events/${eventTypeID}`,
    eventType,
  );
  return response.data;
};

const deleteEventType = async (
  tenantID: string | undefined,
  projectID: string | undefined,
  eventTypeID: string,
): Promise<void> => {
  await api.delete(
    `/configuration/tenants/${tenantID}/projects/${projectID}/events/${eventTypeID}`,
  );
};

export const eventTypesService = {
  listEventTypes,
  createEventType,
  updateEventType,
  deleteEventType,
};
