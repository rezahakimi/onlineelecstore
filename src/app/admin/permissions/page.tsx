import { container } from "@/lib/di/container";
import { PermissionService } from "@/lib/services/permission.service";
import { PermissionsList } from "./permissions-list";
import { requirePermission } from "@/lib/auth/require-permission";

export const dynamic = "force-dynamic";

export default async function PermissionsPage() {
    await requirePermission("permission:read");

  const permissionService = container.resolve(PermissionService);
  const permissions = await permissionService.list();
  return <PermissionsList permissions={permissions} />;
}
