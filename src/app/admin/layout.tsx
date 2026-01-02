import { ReactNode } from "react";
import { getCurrentUser } from "@/lib/auth/current-user";
import { redirect } from "next/navigation";
import { hasRole } from "@/lib/auth/rbac";

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await getCurrentUser();

 /*  if (!hasRole(user, "admin")) {
    redirect("/auth/signin");
  } */
  return <>{children}</>;
}
