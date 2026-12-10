import type { User } from "@supabase/supabase-js";

export function getDiscordUserId(user: User): string | null {
  const identity = user.identities?.find((item) => item.provider === "discord");
  const identityData = identity?.identity_data as Record<string, unknown> | undefined;
  const id = identityData?.sub ?? identityData?.id;

  return typeof id === "string" || typeof id === "number" ? String(id) : null;
}

export function isFlowerAdmin(user: User): boolean {
  const configuredAdminId = process.env.DISCORD_ADMIN_USER_ID;
  if (!configuredAdminId) return false;

  return getDiscordUserId(user) === configuredAdminId;
}
