import ln_en, { Language } from "./dictionary/language_en";
import ln_es from "./dictionary/language_es";

/**
 * Returns the dictionary structure according to the current language
 * @param language - The language to use
 * @returns The dictionary of the app
 */
export const getDictionary = (language: string) => {
  switch (language) {
    case "es":
      return ln_es;
    case "en":
      return ln_en;
    default:
      return ln_es;
  }
};

/**
 * Returns the status label for the event flow
 * @param status - The status of the event flow
 * @param dictionary - The dictionary to use
 * @returns The status label for the event flow
 */
export const getEventFlowStatusLabel = (
  status: string,
  dictionary: Language,
) => {
  switch (status) {
    case "done":
      return dictionary.eventFlowsTable.status.done;

    case "in_progress":
      return dictionary.eventFlowsTable.status.in_progress;

    case "inactive":
      return dictionary.eventFlowsTable.status.inactive;

    default:
      return "-";
  }
};
