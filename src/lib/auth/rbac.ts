import type { CurrentUser } from "./current-user";

export function hasRole(user: CurrentUser | null, role: string) {
  return !!user && user.roles.includes(role);
}

export function hasPermission(user: CurrentUser | null, permission: string) {
  return !!user && user.permissions.includes(permission);
}
