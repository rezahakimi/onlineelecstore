import { container } from "@/lib/di/container";
import { RoleService } from "@/lib/services/role.service";
import { PermissionService } from "@/lib/services/permission.service";
import { RolesList } from "./roles-list";
import { requirePermission } from "@/lib/auth/require-permission";

export const dynamic = "force-dynamic";

export default async function RolesPage() {
    await requirePermission("role:read");

  const roleService = container.resolve(RoleService);
  const permissionService = container.resolve(PermissionService);

  const [roles, permissions] = await Promise.all([
    roleService.list(),
    permissionService.list(),
  ]);

  return <RolesList roles={roles} permissions={permissions} />;
}
