import { inject, injectable } from "tsyringe";
import { PrismaClient } from "@prisma/client";

@injectable()
export class RoleService {
  constructor(
    @inject("PrismaClient") private prisma: PrismaClient,
  ) {}

  list() {
    return this.prisma.role.findMany({
      include: {
        permissions: { include: { permission: true } },
        users: { include: { user: true } },
      },
    });
  }

  get(id: string) {
    return this.prisma.role.findUnique({
      where: { id },
      include: {
        permissions: { include: { permission: true } },
      },
    });
  }

  create(data: { name: string; description?: string }) {
    return this.prisma.role.create({
      data,
    });
  }

  update(id: string, data: { name?: string; description?: string }) {
    return this.prisma.role.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    await this.prisma.role.delete({ where: { id } });
  }

  async setPermissions(roleId: string, permissionIds: string[]) {
    await this.prisma.rolePermission.deleteMany({ where: { roleId } });
    await this.prisma.rolePermission.createMany({
      data: permissionIds.map((permissionId) => ({ roleId, permissionId })),
      skipDuplicates: true,
    });
  }
}
