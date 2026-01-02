"use client";

import { Session, User } from "@prisma/client";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "sonner";
import { useState } from "react";

type Props = {
  sessions: (Session & { user: User })[];
};

export function SessionsList({ sessions: initial }: Props) {
  const [sessions, setSessions] = useState(initial);

  const revoke = async (id: string) => {
    const res = await fetch(`/api/admin/sessions/${id}/revoke`, {
      method: "POST",
    });
    if (!res.ok) {
      toast("Failed to revoke session");
      return;
    }
    setSessions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, revokedAt: new Date() } : s))
    );
    toast("Session revoked");
  };

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Sessions</h1>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>User</TableHead>
            <TableHead>Created</TableHead>
            <TableHead>Expires</TableHead>
            <TableHead>Revoked</TableHead>
            <TableHead>IP</TableHead>
            <TableHead>User Agent</TableHead>
            <TableHead className="w-[120px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sessions.map((s) => (
            <TableRow key={s.id}>
              <TableCell>{s.user.email}</TableCell>
              <TableCell>{new Date(s.createdAt).toLocaleString()}</TableCell>
              <TableCell>{new Date(s.expiresAt).toLocaleString()}</TableCell>
              <TableCell>
                {s.revokedAt ? new Date(s.revokedAt).toLocaleString() : "-"}
              </TableCell>
              <TableCell>{s.ipAddress ?? "-"}</TableCell>
              <TableCell className="max-w-xs truncate">
                {s.userAgent ?? "-"}
              </TableCell>
              <TableCell>
                {s.revokedAt ? (
                  <span className="text-destructive">Revoked</span>
                ) : s.expiresAt < new Date() ? (
                  <span className="text-primary">Expired</span> 
                ) : (
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => revoke(s.id)}
                  >
                    Revoke
                  </Button>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
