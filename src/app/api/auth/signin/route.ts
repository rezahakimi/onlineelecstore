import { NextResponse } from "next/server";
import { container } from "@/lib/di/container";
import { AuthService } from "@/lib/services/auth.service";

export async function POST(req: Request) {
  const body = await req.json();
  const { email, password } = body;

  const authService = container.resolve(AuthService);

  const validated = await authService.validateUser(email, password);
  if (!validated) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const { user, roles, permissions } = validated;

  const { accessToken, refreshToken } = await authService.createSession({
    userId: user.id,
    roles,
    permissions,
  });
  //const returnUrl = await getCookie("returnUrl");
  const res = NextResponse.json({
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      roles,
      permissions,
    },
    //   returnUrl: returnUrl,
    accessToken: accessToken,
    refreshToken: refreshToken,
  });

  return res; //  await setAuthCookies(res, accessToken, refreshToken);
}
