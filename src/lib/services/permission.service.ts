import { inject, injectable } from "tsyringe";
import { PrismaClient } from "@prisma/client";

@injectable()
export class PermissionService {
  constructor(
    @inject("PrismaClient") private prisma: PrismaClient,
  ) {}

  list() {
    return this.prisma.permission.findMany({
      include: { roles: { include: { role: true } } },
    });
  }

  get(id: string) {
    return this.prisma.permission.findUnique({
      where: { id },
    });
  }

  create(data: { name: string; description?: string }) {
    return this.prisma.permission.create({ data });
  }

  update(id: string, data: { name?: string; description?: string }) {
    return this.prisma.permission.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    await this.prisma.permission.delete({ where: { id } });
  }
}
