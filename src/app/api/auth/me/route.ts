import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isFlowerAdmin } from "@/lib/auth";

export async function GET() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  const user = data.user;

  return NextResponse.json(
    {
      isAuthenticated: Boolean(user),
      isAdmin: Boolean(user && isFlowerAdmin(user)),
    },
    { headers: { "Cache-Control": "private, no-store" } }
  );
}
