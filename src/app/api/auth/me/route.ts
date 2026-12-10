import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isFlowerAdmin } from "@/lib/auth";

export async function GET() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();

  return NextResponse.json(
    { isAdmin: Boolean(data.user && isFlowerAdmin(data.user)) },
    { headers: { "Cache-Control": "private, no-store" } }
  );
}
