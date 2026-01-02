"use client";

import { Role } from "@prisma/client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";
import { useAuth } from "@/contexts/AuthContext";

type Props = {
  roles: Role[];
  value: string[];
  onChange: (ids: string[]) => void;
};

export function MultiSelectRoles({ roles, value, onChange }: Props) {
    const { user } = useAuth();
  const [open, setOpen] = useState(false);

  const toggle = (id: string) => {
    if (value.includes(id)) {
      onChange(value.filter((x) => x !== id));
    } else {
      onChange([...value, id]);
    }
  };
  const canWrite = user?.permissions.includes("user:write");

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        {canWrite && ( <Button variant="outline" size="sm">
          Edit roles
        </Button>
        )}
      </PopoverTrigger>
      <PopoverContent className="w-56 space-y-2">
        {roles.map((role) => (
          <label
            key={role.id}
            className="flex items-center gap-2 text-sm cursor-pointer"
          >
            <Checkbox
              checked={value.includes(role.id)}
              onCheckedChange={() => toggle(role.id)}
            />
            <span>{role.name}</span>
          </label>
        ))}
      </PopoverContent>
    </Popover>
  );
}
