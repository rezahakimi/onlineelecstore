import { NextResponse } from "next/server";
import { container } from "@/lib/di/container";
import { AuthService } from "@/lib/services/auth.service";
import { setAuthCookies } from "@/lib/auth/cookies";

export async function GET(req: Request) {
  const cookieHeader = req.headers.get("cookie") ?? "";
  const refreshToken = cookieHeader
    .split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith("refresh_token="))
    ?.split("=")[1];

  if (!refreshToken) {
    return NextResponse.json({ error: "No refresh token" }, { status: 401 });
  }

  const authService = container.resolve(AuthService);

  try {
    const { accessToken, refreshToken: newRefresh } =
      await authService.refreshTokens(refreshToken);

    const res = NextResponse.json({ ok: true });
/*     res.cookies.set("access_token", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });
    res.cookies.set("refresh_token", newRefresh, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    }); */

  await setAuthCookies(accessToken, newRefresh);

    return res;
  } catch {
    return NextResponse.json({ error: "Invalid refresh token" }, { status: 401 });
  }
}
