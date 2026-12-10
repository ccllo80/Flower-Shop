import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET(request: Request) {
  const sessionClient = await createClient();
  const { data, error: authError } = await sessionClient.auth.getUser();
  if (authError || !data.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const path = new URL(request.url).searchParams.get("path");
  if (!path || !/^ranks\/[a-zA-Z0-9-]+\.(?:png|jpg|webp|svg)$/.test(path)) {
    return NextResponse.json({ error: "Invalid image path." }, { status: 400 });
  }

  let adminClient;
  try {
    adminClient = createAdminClient();
  } catch {
    return NextResponse.json({ error: "Storage is not configured." }, { status: 503 });
  }

  const { data: signed, error } = await adminClient.storage.from("rank-icons").createSignedUrl(path, 60);
  if (error || !signed) return NextResponse.json({ error: "Image not found." }, { status: 404 });

  return NextResponse.redirect(signed.signedUrl, { headers: { "Cache-Control": "private, no-store" } });
}
