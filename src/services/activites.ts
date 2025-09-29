import api from "./api";

import { ActivitiesResponseType, ActivityType } from "./interfaces/activities";

/**
 * List activities
 * @returns ActivitiesResponseType
 */
const listActivities = async (): Promise<ActivitiesResponseType> => {
  const response = await api.get(`/configuration/activities/`);
  return response.data;
};

/**
 * Get activity by ID
 * @param activityID - Activity ID
 * @returns ActivityType
 */
const getActivityById = async (
  tenantID: string,
  projectID: string,
  activityID: string,
): Promise<ActivityType> => {
  const response = await api.get(
    `/configuration/tenants/${tenantID}/projects/${projectID}/activities/${activityID}`,
  );
  return response.data.data;
};

/**
 * Create activity
 * @param activity - Activity object
 * @returns ActivityType
 */
const createActivity = async (
  activity: ActivityType,
): Promise<ActivityType> => {
  const response = await api.post(`/configuration/activities`, activity);
  return response.data;
};

/**
 * Update activity
 * @param activityID - Activity ID
 * @param activity - Activity object
 * @returns ActivityType
 */
const updateActivity = async (
  activityID: string | undefined,
  activity: ActivityType,
): Promise<ActivityType> => {
  const response = await api.put(
    `/configuration/activities/${activityID}`,
    activity,
  );
  return response.data;
};

/**
 * Delete activity
 * @param activityID - Activity ID
 * @returns void
 */
const deleteActivity = async (activityID: string): Promise<void> => {
  await api.delete(`/configuration/activities/${activityID}`);
};

export const activitiesService = {
  listActivities,
  getActivityById,
  createActivity,
  updateActivity,
  deleteActivity,
};
