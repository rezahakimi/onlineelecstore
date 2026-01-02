import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/current-user";
import { container } from "@/lib/di/container";
import { RoleService } from "@/lib/services/role.service";

export async function GET() {
  const current = await getCurrentUser();

  if (!current || !current.roles.includes("admin")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const roleService = container.resolve(RoleService);
  const roles = await roleService.list();
  return NextResponse.json({ roles });
}

export async function POST(req: Request) {
  const current = await getCurrentUser();
  if (!current || !current.roles.includes("admin")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  const roleService = container.resolve(RoleService);
  const role = await roleService.create({
    name: body.name,
    description: body.description,
  });

  return NextResponse.json({ role }, { status: 201 });
}
