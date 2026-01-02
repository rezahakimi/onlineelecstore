import { inject, injectable } from "tsyringe";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import {
  signAccessToken,
  signRefreshToken,
  verifyToken,
  JwtPayload,
} from "@/lib/auth/jwt";
import { SessionService } from "./session.service";

const SESSION_TTL_SECONDS = Number(
  process.env.SESSION_TTL_SECONDS ?? 60 * 60 * 24 * 30
);

@injectable()
export class AuthService {
  constructor(
    @inject("PrismaClient") private prisma: PrismaClient,
    @inject(SessionService) private sessionService: SessionService
  ) {}

  async register(input: { email: string; password: string; name?: string }) {
    const passwordHash = await bcrypt.hash(input.password, 12);

    const user = await this.prisma.user.create({
      data: {
        email: input.email.toLowerCase(),
        passwordHash,
        name: input.name,
      },
    });

    // Optionally attach default role
    return user;
  }

  async validateUser(email: string, password: string) {
    const user = await this.prisma.user.findUnique({
      where: { email: email.toLowerCase() },
      include: {
        roles: {
          include: {
            role: {
              include: { permissions: { include: { permission: true } } },
            },
          },
        },
      },
    });

    if (!user) return null;

    const isValid = await bcrypt.compare(password, user.passwordHash);
    if (!isValid) return null;

    const roles = user.roles.map((ur) => ur.role.name);
    const permissions = user.roles.flatMap((ur) =>
      ur.role.permissions.map((rp) => rp.permission.name)
    );

    return { user, roles, permissions };
  }

  async createSession(args: {
    userId: string;
    roles: string[];
    permissions: string[];
    userAgent?: string;
    ipAddress?: string;
  }) {
    const user = await this.prisma.user.findFirst({
      where: { id: args.userId },
    });

   // if (!user) return null;

    const now = Date.now();
    const session = await this.prisma.session.create({
      data: {
        userId: args.userId,
        refreshTokenId: crypto.randomUUID(),
        userAgent: args.userAgent,
        ipAddress: args.ipAddress,
        createdAt: new Date(),
        expiresAt: new Date(now + SESSION_TTL_SECONDS * 1000), // ✅ from env
      },
    });

    const basePayload = {
      sub: args.userId,
      sessionId: session.id,
      roles: args.roles,
      permissions: args.permissions,
      email: user?.email,
      name: user?.name,
    };

    const [accessToken, refreshToken] = await Promise.all([
      signAccessToken(basePayload),
      signRefreshToken({ ...basePayload, sessionId: session.id }),
    ]);

    return { session, accessToken, refreshToken };
  }

  async refreshTokens(refreshToken: string) {
    const payload: JwtPayload = await verifyToken(refreshToken, "refresh");

    /*  const session = await this.prisma.session.findFirst({
      where: {
        id: payload.sessionId,
        userId: payload.sub,
        revokedAt: null,
        expiresAt: { gt: new Date() },
      },
      include: {
        user: {
          include: {
            roles: { include: { role: { include: { permissions: { include: { permission: true } } } } } },
          },
        },
      },
    });

    if (!session) {
      throw new Error("Invalid session");
    } */

    const session = await this.sessionService.getValidSession(
      payload.sessionId,
      payload.sub
    );

    if (!session) {
      throw new Error("Invalid session");
    }

    const roles = session.user.roles.map((ur) => ur.role.name);
    const permissions = session.user.roles.flatMap((ur) =>
      ur.role.permissions.map((rp) => rp.permission.name)
    );

    const basePayload = {
      sub: session.userId,
      sessionId: session.id,
      roles,
      permissions,
    };

    const [accessToken, newRefreshToken] = await Promise.all([
      signAccessToken(basePayload),
      signRefreshToken(basePayload),
    ]);

    return { accessToken, refreshToken: newRefreshToken, session };
  }

  async revokeSession(sessionId: string) {
    await this.prisma.session.update({
      where: { id: sessionId },
      data: { revokedAt: new Date() },
    });
  }

  async revokeUserSessions(userId: string) {
    await this.prisma.session.updateMany({
      where: { userId, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  }
}
