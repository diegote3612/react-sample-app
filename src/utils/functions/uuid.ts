/**
 * Removes all UUIDs from the given string.
 *
 * @param input - The input string from which UUIDs should be removed.
 * @returns A new string with all UUIDs removed and trimmed of any leading or trailing whitespace.
 */
export const removeUuidFromString = (input: string): string => {
  const uuidRegex =
    /\b[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}\b/g;
  return input.replace(uuidRegex, "").trim();
};
