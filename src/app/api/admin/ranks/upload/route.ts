import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { getAdminClient } from "@/lib/admin-context";

const allowedTypes = new Set(["image/png", "image/jpeg", "image/webp", "image/svg+xml"]);

export async function POST(request: Request) {
  const supabase = await getAdminClient();
  if (!supabase) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const formData = await request.formData();
  const file = formData.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "Choose an image file." }, { status: 400 });
  if (!allowedTypes.has(file.type)) return NextResponse.json({ error: "Use PNG, JPG, WebP, or SVG." }, { status: 400 });
  if (file.size === 0 || file.size > 5 * 1024 * 1024) {
    return NextResponse.json({ error: "The image must be smaller than 5 MB." }, { status: 400 });
  }

  const extension = file.type === "image/jpeg" ? "jpg" : file.type.split("/")[1];
  const path = `ranks/${randomUUID()}.${extension}`;
  const { error } = await supabase.storage.from("rank-icons").upload(path, await file.arrayBuffer(), {
    contentType: file.type,
    upsert: false,
  });

  if (error) return NextResponse.json({ error: "Unable to upload the image." }, { status: 500 });
  return NextResponse.json({ path }, { status: 201 });
}
