import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getDiscordUserId, isFlowerAdmin } from "@/lib/auth";

export async function GET() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  const user = data.user;
  const isDiscordUser = Boolean(user && getDiscordUserId(user));

  return NextResponse.json(
    {
      isAuthenticated: isDiscordUser,
      isAdmin: Boolean(isDiscordUser && user && isFlowerAdmin(user)),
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
