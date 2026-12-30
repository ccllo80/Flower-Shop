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


export type DiscordProfile = {
  displayName: string;
  username: string;
  avatarUrl: string | null;
};

function firstText(...values: unknown[]): string | null {
  for (const value of values) {
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  return null;
}

export function getDiscordProfile(user: User): DiscordProfile {
  const identity = user.identities?.find((item) => item.provider === "discord");
  const identityData = (identity?.identity_data ?? {}) as Record<string, unknown>;
  const metadata = user.user_metadata ?? {};
  const username = firstText(
    identityData.username,
    identityData.user_name,
    identityData.preferred_username,
    metadata.user_name,
    metadata.preferred_username,
    metadata.username,
  ) ?? "Discord user";
  const displayName = firstText(
    identityData.global_name,
    identityData.full_name,
    identityData.name,
    metadata.full_name,
    metadata.name,
    metadata.global_name,
  ) ?? username;
  const rawAvatar = firstText(
    identityData.avatar_url,
    identityData.picture,
    metadata.avatar_url,
    metadata.picture,
  );
  let avatarUrl: string | null = null;
  if (rawAvatar) {
    try {
      const parsed = new URL(rawAvatar);
      if (parsed.protocol === "https:") avatarUrl = parsed.toString();
    } catch {
      avatarUrl = null;
    }
  }

  return { displayName, username, avatarUrl };
}
