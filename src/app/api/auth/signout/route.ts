import { NextResponse } from "next/server";
import { clearAuthCookies, setCookie } from "@/lib/auth/cookies";
import { getCurrentUser } from "@/lib/auth/current-user";
import { container } from "@/lib/di/container";
import { AuthService } from "@/lib/services/auth.service";

export async function POST(req: Request) {
  const user = await getCurrentUser();
  //const { returnUrl } = await req.json();
  const res = NextResponse.json({ ok: true });

  if (user) {
    const authService = container.resolve(AuthService);
    await authService.revokeUserSessions(user.id);
  }

 // if (returnUrl)
 // await setCookie("returnUrl", returnUrl, 300);

  await clearAuthCookies();
  return res;
}
