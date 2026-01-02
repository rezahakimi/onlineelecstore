// src/jobs/cleanupExpiredTokens.ts
/* import cron from "node-cron";
import { prisma } from "@/lib/prisma";

cron.schedule("0 3 * * *", async () => { // every day at 3 AM
  const result = await prisma.refreshToken.deleteMany({
    where: {
      expires: { lt: new Date() },
    },
  });
  console.log(`🧹 Cleaned ${result.count} expired tokens`);
}); */
