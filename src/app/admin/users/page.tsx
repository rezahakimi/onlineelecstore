import { container } from "@/lib/di/container";
import { UserService } from "@/lib/services/user.service";
import { RoleService } from "@/lib/services/role.service";
import { UserList } from "./user-list";
import { requirePermission } from "@/lib/auth/require-permission";

export const dynamic = "force-dynamic";

export default async function UsersPage() {
    await requirePermission("user:read");

  const userService = container.resolve(UserService);
  const roleService = container.resolve(RoleService);

  const [users, roles] = await Promise.all([
    userService.list(),
    roleService.list(),
  ]);

  return <UserList users={users} roles={roles} />;
}
