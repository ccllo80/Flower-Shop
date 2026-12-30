import { NextResponse } from "next/server";
import { getAdminClient } from "@/lib/admin-context";

export async function GET(request: Request) {
  const supabase = await getAdminClient(request);
  if (!supabase) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const path = new URL(request.url).searchParams.get("path");
  if (!path || path.length > 200 || !/^ranks\/[a-zA-Z0-9-]+\.(?:png|jpg|webp)$/.test(path)) {
    return NextResponse.json({ error: "Invalid image path." }, { status: 400 });
  }

  const { data: signed, error } = await supabase.storage.from("rank-icons").createSignedUrl(path, 60);
  if (error || !signed) return NextResponse.json({ error: "Image not found." }, { status: 404 });

  return NextResponse.redirect(signed.signedUrl, { headers: { "Cache-Control": "private, no-store" } });
}
