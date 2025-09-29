import api from "./api";

import { TemplatesResponseType } from "./interfaces/templates";

/**
 * List templates
 * @returns TemplatesResponseType
 */
const listTemplates = async (): Promise<TemplatesResponseType> => {
  const response = await api.get("/templates");
  return response.data;
};

export const templatesService = {
  listTemplates,
};
