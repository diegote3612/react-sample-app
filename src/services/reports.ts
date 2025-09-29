import api from "./api";

import { ReportsResponseType } from "./interfaces/reports";

/**
 * List reports
 * @param page - Page number
 * @param pageSize - Number of items per page
 * @returns ReportsResponseType
 */
const listReports = async (
  page: number = 1,
  pageSize: number = 10,
): Promise<ReportsResponseType> => {
  const response = await api.get(
    `/configuration/reports?page=${page}&page_size=${pageSize}`,
  );
  return response.data;
};

export const reportsService = {
  listReports,
};
