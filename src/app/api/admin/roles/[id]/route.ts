import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/current-user";
import { container } from "@/lib/di/container";
import { RoleService } from "@/lib/services/role.service";

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } },
) {
  const current = await getCurrentUser();
  if (!current || !current.roles.includes("admin")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const roleService = container.resolve(RoleService);
  await roleService.delete(params.id);
  return NextResponse.json({ ok: true });
}
