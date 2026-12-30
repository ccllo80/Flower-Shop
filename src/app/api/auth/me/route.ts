import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getDiscordProfile, getDiscordUserId, isFlowerAdmin } from "@/lib/auth";

export async function GET() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  const user = data.user;
  const isDiscordUser = Boolean(user && getDiscordUserId(user));
  const profile = isDiscordUser && user ? getDiscordProfile(user) : null;

  return NextResponse.json(
    {
      isAuthenticated: isDiscordUser,
      isAdmin: Boolean(isDiscordUser && user && isFlowerAdmin(user)),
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
