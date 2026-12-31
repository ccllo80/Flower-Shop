import type { User } from "@supabase/supabase-js";

export function getDiscordUserId(user: User): string | null {
  const identity = user.identities?.find((item) => item.provider === "discord");
  const identityData = identity?.identity_data as Record<string, unknown> | undefined;
  const id = identityData?.sub ?? identityData?.id;

  return typeof id === "string" || typeof id === "number" ? String(id) : null;
}

// The owner is fixed by configuration; other admins are stored in public.admins.
export function isFlowerOwner(user: User): boolean {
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
  // Supabase's Discord provider stores the handle in full_name, "handle#0" in name,
  // and the chosen display name in custom_claims.global_name.
  const customClaims = (identityData.custom_claims ?? metadata.custom_claims ?? {}) as Record<string, unknown>;
  const username = firstText(
    identityData.full_name,
    metadata.full_name,
    identityData.name,
    metadata.name,
  )?.replace(/#\d+$/, "") ?? "Discord user";
  const displayName = firstText(customClaims.global_name) ?? username;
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
