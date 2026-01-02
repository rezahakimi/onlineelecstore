import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/current-user";
import { container } from "@/lib/di/container";
import { SessionService } from "@/lib/services/session.service";

export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  const current = await getCurrentUser();
  if (!current || !current.roles.includes("admin")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const sessionService = container.resolve(SessionService);
    const session = await sessionService.revoke(params.id);

    if (!session) {
      return NextResponse.json({ error: "Session not found" }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json({ error: "Failed to revoke"+error }, { status: 500 });
  }
}
