import { createAccessControl } from "better-auth/plugins";

export const roleNames = [
  "user",
  "admin",
  "suprimentos",
  "suprimentos_mov",
  "patrimonio",
  "ti",
] as const;

export type AppRole = (typeof roleNames)[number];

const statement = {
  user: [
    "create",
    "list",
    "set-role",
    "ban",
    "impersonate",
    "delete",
    "set-password",
    "set-email",
    "set-phone",
    "get",
    "update",
  ] as const,
  session: ["list", "revoke", "delete"] as const,
};

export const ac = createAccessControl(statement);

export const roles = {
  admin: ac.newRole({
    user: [...statement.user],
    session: [...statement.session],
  }),
  user: ac.newRole({
    user: [],
    session: [],
  }),
  suprimentos: ac.newRole({
    user: [],
    session: [],
  }),
  suprimentos_mov: ac.newRole({
    user: [],
    session: [],
  }),
  patrimonio: ac.newRole({
    user: [],
    session: [],
  }),
  ti: ac.newRole({
    user: [],
    session: [],
  }),
};

export function normalizeRoles(role: string | null | undefined): AppRole[] {
  if (!role) return [];

  return role
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .filter((item): item is AppRole => roleNames.includes(item as AppRole));
}
