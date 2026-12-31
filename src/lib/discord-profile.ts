import "server-only";

import type { User } from "@supabase/supabase-js";
import { getDiscordProfile, getDiscordUserId, type DiscordProfile } from "@/lib/auth";

const CACHE_MS = 5 * 60 * 1000;
const cache = new Map<string, { profile: DiscordProfile; expiresAt: number }>();

// Current name and avatar for any Discord ID, or null if it cannot be read.
export async function getDiscordProfileById(id: string): Promise<DiscordProfile | null> {
  const token = process.env.DISCORD_BOT_TOKEN;
  if (!token || !/^\d+$/.test(id)) return null;

  const cached = cache.get(id);
  if (cached && cached.expiresAt > Date.now()) return cached.profile;

  try {
    const response = await fetch(`https://discord.com/api/v10/users/${id}`, {
      headers: {
        Authorization: `Bot ${token}`,
        "User-Agent": "DiscordBot (https://github.com/ccllo80/Flower-Shop, 0.1.0)",
      },
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    });
    if (!response.ok) {
      console.warn(`Discord profile request failed with status ${response.status}.`);
      return cached?.profile ?? null;
    }

    const data = (await response.json()) as { username: string; global_name: string | null; avatar: string | null };
    const profile: DiscordProfile = {
      username: data.username,
      displayName: data.global_name || data.username,
      avatarUrl: data.avatar
        ? `https://cdn.discordapp.com/avatars/${id}/${data.avatar}.${data.avatar.startsWith("a_") ? "gif" : "png"}?size=256`
        : `https://cdn.discordapp.com/embed/avatars/${Number((BigInt(id) >> BigInt(22)) % BigInt(6))}.png`,
    };
    cache.set(id, { profile, expiresAt: Date.now() + CACHE_MS });
    return profile;
  } catch {
    return cached?.profile ?? null;
  }
}

// The session only holds what Discord returned at the last sign-in, so read the
// current name and avatar with the bot token. Falls back to the stored values.
export async function getLiveDiscordProfile(user: User): Promise<DiscordProfile> {
  const id = getDiscordUserId(user);
  return (id ? await getDiscordProfileById(id) : null) ?? getDiscordProfile(user);
}
