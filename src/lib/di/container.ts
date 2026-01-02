import "reflect-metadata";
import { container } from "tsyringe";
import { PrismaClient } from "@prisma/client";
import { AuthService } from "@/lib/services/auth.service";
import { UserService } from "@/lib/services/user.service";
import { RoleService } from "@/lib/services/role.service";
import { PermissionService } from "@/lib/services/permission.service";
import { SessionService } from "@/lib/services/session.service";

const prisma = new PrismaClient();

container.register<PrismaClient>("PrismaClient", {
  useValue: prisma,
});

container.registerSingleton(AuthService);
container.registerSingleton(UserService);
container.registerSingleton(RoleService);
container.registerSingleton(PermissionService);
container.registerSingleton(SessionService);

export { container };
