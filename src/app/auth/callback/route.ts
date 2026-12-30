import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getDiscordUserId } from "@/lib/auth";

function safeNextPath(value: string | null, origin: string) {
  if (!value || !value.startsWith("/") || value.startsWith("//")) return "/shop";

  try {
    const target = new URL(value, origin);
    if (target.origin !== origin) return "/shop";
    return `${target.pathname}${target.search}${target.hash}`;
  } catch {
    return "/shop";
  }
}

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  const next = safeNextPath(requestUrl.searchParams.get("next"), requestUrl.origin);

  if (code) {
    try {
      const supabase = await createClient();
      const { error } = await supabase.auth.exchangeCodeForSession(code);
      if (!error) {
        const { data } = await supabase.auth.getUser();
        if (data.user && getDiscordUserId(data.user)) {
          return NextResponse.redirect(new URL(next, requestUrl.origin));
        }
        await supabase.auth.signOut();
      }
    } catch {
      // Keep provider and configuration details out of public responses.
    }
  }

  return NextResponse.redirect(new URL("/auth/auth-code-error", requestUrl.origin));
}
