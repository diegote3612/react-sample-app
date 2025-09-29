import api from "./api";

import { EventsResponseType, EventType } from "./interfaces/events";

/**
 * List events
 * @param tenantID - Tenant ID
 * @param projectID - Project ID
 * @param page - Page number
 * @param pageSize - Number of items per page
 * @returns EventsResponseType
 */
const listEvents = async (
  tenantID: string,
  projectID: string,
  page: number = 1,
  pageSize: number = 10,
): Promise<EventsResponseType> => {
  const response = await api.get(
    `/configuration/tenants/${tenantID}/projects/${projectID}/events/?page=${page}&page_size=${pageSize}`,
  );
  return response.data;
};

/**
 * Get event by ID
 * @param tenantID - Tenant ID
 * @param projectID - Project ID
 * @param eventID - Event ID
 * @returns EventType
 */
const getEventById = async (
  tenantID: string,
  projectID: string,
  eventID: string,
): Promise<EventType> => {
  const response = await api.get(
    `/configuration/tenants/${tenantID}/projects/${projectID}/events/${eventID}`,
  );
  return response.data.data;
};

/**
 * Create event
 * @param tenantID - Tenant ID
 * @param projectID - Project ID
 * @param event - Event object
 * @returns EventType
 */
const createEvent = async (
  tenantID: string,
  projectID: string,
  event: EventType,
): Promise<EventType> => {
  const response = await api.post(
    `/configuration/tenants/${tenantID}/projects/${projectID}/events`,
    event,
  );
  return response.data;
};

/**
 * Update event
 * @param tenantID - Tenant ID
 * @param projectID - Project ID
 * @param eventID - Event ID
 * @param event - Event object
 * @returns EventType
 */
const updateEvent = async (
  tenantID: string | undefined,
  projectID: string | undefined,
  eventID: string | undefined,
  event: EventType,
): Promise<EventType> => {
  const response = await api.put(
    `/configuration/tenants/${tenantID}/projects/${projectID}/events/${eventID}`,
    event,
  );
  return response.data;
};

/**
 * Delete event
 * @param tenantID - Tenant ID
 * @param projectID - Project ID
 * @param eventID - Event ID
 * @returns void
 */
const deleteEvent = async (
  tenantID: string,
  projectID: string,
  eventID: string,
): Promise<void> => {
  await api.delete(
    `/configuration/tenants/${tenantID}/projects/${projectID}/events/${eventID}`,
  );
};

export const eventsService = {
  listEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
};
