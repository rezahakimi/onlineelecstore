import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/current-user";
import { container } from "@/lib/di/container";
import { PermissionService } from "@/lib/services/permission.service";

export async function GET() {
  const current = await getCurrentUser();
  if (!current || !current.roles.includes("admin")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const permissionService = container.resolve(PermissionService);
  const permissions = await permissionService.list();
  return NextResponse.json({ permissions });
}

export async function POST(req: Request) {
  const current = await getCurrentUser();
  if (!current || !current.roles.includes("admin")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  const permissionService = container.resolve(PermissionService);
  const permission = await permissionService.create({
    name: body.name,
    description: body.description,
  });

  return NextResponse.json({ permission }, { status: 201 });
}
