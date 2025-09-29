/**
 * Verify if the user has a specific permission.
 * @param userPermissions - Array of user permissions
 * @param requiredPermission - Required permission
 * @returns boolean
 */
export function hasPermission(
  userPermissions: string[],
  requiredPermission: string,
): boolean {
  return userPermissions.includes(requiredPermission);
}
