import { container } from "@/lib/di/container";
import { SessionService } from "@/lib/services/session.service";
import { SessionsList } from "./sessions-list";
import { requirePermission } from "@/lib/auth/require-permission";

export default async function SessionsPage() {
    await requirePermission("session:read");


  const sessionService = container.resolve(SessionService);
  const sessions = await sessionService.listAll();

  return <SessionsList sessions={sessions} />;
}
