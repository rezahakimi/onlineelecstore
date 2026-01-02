import { redirect } from "next/navigation";
import { getCurrentUser } from "./current-user";

export async function requirePermission(permission: string) {
  const user = await getCurrentUser();

  // If not logged in, go to signin.
  if (!user) {
    redirect("/auth/signin");
  }

  // If logged in but missing permission, go to not-authorized.
  if (!user.permissions.includes(permission)) {
    redirect("/not-authorized");
  }

  return user;
}

export async function havePermission(permission: string) {
  const user = await getCurrentUser();

  if (!user) {
    return false;
  }

  if (!user.permissions.includes(permission)) {
    return false;
  }

  return true;
}
