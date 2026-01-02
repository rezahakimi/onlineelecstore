import { inject, injectable } from "tsyringe";
import { PrismaClient } from "@prisma/client";

@injectable()
export class SessionService {
  constructor(
    @inject("PrismaClient") private prisma: PrismaClient,
  ) {}

  get(id: string) {
    return this.prisma.session.findFirst({
      where: { id }
    });
  }

   async getValidSession(sessionId: string, userId: string) {
    return await this.prisma.session.findFirst({
      where: {
        id: sessionId,
        userId,
        revokedAt: null,
        expiresAt: { gt: new Date() }
      },
      include: {
        user: {
          include: {
            roles: {
              include: {
                role: {
                  include: {
                    permissions: { include: { permission: true } }
                  }
                }
              }
            }
          }
        }
      }
    });
  }
  
  listByUser(userId: string) {
    return this.prisma.session.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });
  }

  listAll() {
    return this.prisma.session.findMany({
      orderBy: { createdAt: "desc" },
      include: { user: true },
    });
  }

  revoke(id: string) {
    return this.prisma.session.update({
      where: { id },
      data: { revokedAt: new Date() },
    });
  }
}
