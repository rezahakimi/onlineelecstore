import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/current-user";
import { container } from "@/lib/di/container";
import { RoleService } from "@/lib/services/role.service";

export async function PUT(
  req: Request,
  { params }: { params: { id: string } },
) {
  const current = await getCurrentUser();
  if (!current || !current.roles.includes("admin")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  const { permissionIds } = body as { permissionIds: string[] };

  const roleService = container.resolve(RoleService);
  await roleService.setPermissions(params.id, permissionIds);

  return NextResponse.json({ ok: true });
}
