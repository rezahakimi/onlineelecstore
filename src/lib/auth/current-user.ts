import "server-only";

import { getAccessTokenFromCookies, getRefreshTokenFromCookies } from "@/lib/auth/cookies";
import { verifyToken } from "@/lib/auth/jwt";
import { container } from "@/lib/di/container";
import { AuthService } from "@/lib/services/auth.service";
import { SessionService } from "../services/session.service";

export type CurrentUser = {
  id: string;
  email: string;
  name?: string | null;
  roles: string[];
  permissions: string[];
};

export async function getCurrentUser(): Promise<CurrentUser | null> {
  const accessToken = await getAccessTokenFromCookies();
  const refreshToken = await getRefreshTokenFromCookies();

  if (!accessToken && !refreshToken) return null;

  try {
    if (accessToken) {
      const payload = await verifyToken(accessToken, "access");

      const sessionService = container.resolve(SessionService);
      const session = await sessionService.getValidSession(
        payload.sessionId,
        payload.sub
      );
      
      if (!session) return null;

      return {
        id: payload.sub,
        email: payload.email ?? "",
        name: payload.name ?? null,
        roles: payload.roles,
        permissions: payload.permissions,
      };
    }
  } catch {
    // ignore
  }

  if (!refreshToken) return null;

  try {
    const authService = container.resolve(AuthService);
    const { accessToken: newAccess, refreshToken: newRefresh, session } =
      await authService.refreshTokens(refreshToken);

    //setAuthCookies(newAccess, newRefresh);

    const roles = session.user.roles.map((ur) => ur.role.name);
    const permissions = session.user.roles.flatMap((ur) =>
      ur.role.permissions.map((rp) => rp.permission.name),
    );

    return {
      id: session.userId,
      email: session.user.email,
      name: session.user.name,
      roles,
      permissions,
    };
  } catch {
    return null;
  }
}
