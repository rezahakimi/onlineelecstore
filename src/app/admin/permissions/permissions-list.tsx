"use client";

import { useState } from "react";
import { Permission } from "@prisma/client";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableHead,
  TableHeader,
  TableRow,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

type Props = {
  permissions: Permission[];
};

export function PermissionsList({ permissions: initial }: Props) {
  const [permissions, setPermissions] = useState(initial);
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [creating, setCreating] = useState(false);

  const createPermission = async () => {
    if (!name.trim()) return;
    setCreating(true);
    try {
      const res = await fetch("/api/admin/permissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, description: desc }),
      });
      if (!res.ok) {
        toast("Failed to create permission");
        return;
      }
      const data = await res.json();
      setPermissions((prev) => [...prev, data.permission]);
      setName("");
      setDesc("");
      toast("Permission created");
    } finally {
      setCreating(false);
    }
  };

  const deletePermission = async (id: string) => {
    const res = await fetch(`/api/admin/permissions/${id}`, { method: "DELETE" });
    if (!res.ok) {
      toast("Failed to delete permission");
      return;
    }
    setPermissions((prev) => prev.filter((p) => p.id !== id));
    toast("Permission deleted");
  };

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold">Permissions</h1>

      <div className="flex gap-2 items-center">
        <Input
          placeholder="Permission name (e.g. user:read)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="max-w-xs"
        />
        <Input
          placeholder="Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          className="max-w-md"
        />
        <Button onClick={createPermission} disabled={creating}>
          Add permission
        </Button>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Description</TableHead>
            <TableHead className="w-[120px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {permissions.map((p) => (
            <TableRow key={p.id}>
              <TableCell>{p.name}</TableCell>
              <TableCell>{p.description}</TableCell>
              <TableCell>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => deletePermission(p.id)}
                >
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
