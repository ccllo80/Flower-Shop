import "server-only";

import type { User } from "@supabase/supabase-js";
import { getDiscordUserId, isFlowerOwner } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";

export async function isFlowerAdmin(user: User): Promise<boolean> {
  if (isFlowerOwner(user)) return true;

  const id = getDiscordUserId(user);
  if (!id) return false;

  try {
    const { data, error } = await createAdminClient()
      .from("admins")
      .select("discord_id")
      .eq("discord_id", id)
      .maybeSingle();
    return !error && Boolean(data);
  } catch {
    return false;
  }
}
