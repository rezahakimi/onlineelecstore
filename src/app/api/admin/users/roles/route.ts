import { NextResponse } from "next/server";
import { container } from "@/lib/di/container";
import { UserService } from "@/lib/services/user.service";
import { requirePermission } from "@/lib/auth/require-permission";

export async function PUT(
  req: Request,
  { params }: { params: { id: string } },
) {
      await requirePermission("user:write");


  const body = await req.json();
  const { roleIds } = body as { roleIds: string[] };

  const userService = container.resolve(UserService);
  await userService.setRoles(params.id, roleIds);

  return NextResponse.json({ ok: true });
}
