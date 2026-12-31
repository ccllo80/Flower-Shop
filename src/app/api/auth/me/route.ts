import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getDiscordUserId } from "@/lib/auth";
import { isFlowerAdmin } from "@/lib/admins";
import { getLiveDiscordProfile } from "@/lib/discord-profile";

export async function GET() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  const user = data.user;
  const isDiscordUser = Boolean(user && getDiscordUserId(user));
  const profile = isDiscordUser && user ? await getLiveDiscordProfile(user) : null;

  return NextResponse.json(
    {
      isAuthenticated: isDiscordUser,
      isAdmin: Boolean(isDiscordUser && user && await isFlowerAdmin(user)),
      displayName: profile?.displayName ?? null,
      username: profile?.username ?? null,
      avatarUrl: profile?.avatarUrl ?? null,
    },
    {
      headers: {
        "Cache-Control": "private, no-store, max-age=0",
        "Pragma": "no-cache",
        "Vary": "Cookie",
      },
    }
  );
}
