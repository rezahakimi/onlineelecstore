import { inject, injectable } from "tsyringe";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

@injectable()
export class UserService {
  constructor(
    @inject("PrismaClient") private prisma: PrismaClient,
  ) {}

  list() {
    return this.prisma.user.findMany({
      include: {
        roles: { include: { role: true } },
      },
    });
  }

  get(id: string) {
    return this.prisma.user.findUnique({
      where: { id },
      include: {
        roles: { include: { role: true } },
      },
    });
  }

  async insert(data: { email: string; password: string; name?: string }) {
      const passwordHash = await bcrypt.hash(data.password, 12);
  
      const user = await this.prisma.user.create({
        data: { email: data.email.toLowerCase(), passwordHash, name: data.name },
      });
        return user;
    }

  async update(id: string, data: { name?: string; email?: string }) {
    return this.prisma.user.update({
      where: { id },
      data: {
        ...data,
        email: data.email?.toLowerCase(),
      },
    });
  }

  async delete(id: string) {
    await this.prisma.user.delete({ where: { id } });
  }

  async setRoles(userId: string, roleIds: string[]) {
    await this.prisma.userRole.deleteMany({ where: { userId } });
    await this.prisma.userRole.createMany({
      data: roleIds.map((roleId) => ({ userId, roleId })),
      skipDuplicates: true,
    });
  }
}
