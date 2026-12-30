import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { getAdminClient } from "@/lib/admin-context";

const allowedTypes = new Set(["image/png", "image/jpeg", "image/webp"]);
const maxUploadBytes = 5 * 1024 * 1024;

function matchesImageType(bytes: Uint8Array, type: string) {
  if (type === "image/png") return bytes.length >= 8 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47 && bytes[4] === 0x0d && bytes[5] === 0x0a && bytes[6] === 0x1a && bytes[7] === 0x0a;
  if (type === "image/jpeg") return bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (type === "image/webp") return bytes.length >= 12 && String.fromCharCode(...bytes.subarray(0, 4)) === "RIFF" && String.fromCharCode(...bytes.subarray(8, 12)) === "WEBP";
  return false;
}

export async function POST(request: Request) {
  const supabase = await getAdminClient(request);
  if (!supabase) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > maxUploadBytes + 64 * 1024) {
    return NextResponse.json({ error: "The upload is too large." }, { status: 413 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid upload form." }, { status: 400 });
  }

  const file = formData.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "Choose an image file." }, { status: 400 });
  if (!allowedTypes.has(file.type)) return NextResponse.json({ error: "Use PNG, JPG, or WebP." }, { status: 400 });
  if (file.size === 0 || file.size > maxUploadBytes) return NextResponse.json({ error: "The image must be smaller than 5 MB." }, { status: 413 });

  const bytes = new Uint8Array(await file.arrayBuffer());
  if (!matchesImageType(bytes, file.type)) return NextResponse.json({ error: "The file contents do not match its image type." }, { status: 400 });

  const extension = file.type === "image/jpeg" ? "jpg" : file.type.split("/")[1];
  const path = `ranks/${randomUUID()}.${extension}`;
  const { error } = await supabase.storage.from("rank-icons").upload(path, bytes, { contentType: file.type, upsert: false });

  if (error) return NextResponse.json({ error: "Unable to upload the image." }, { status: 500 });
  return NextResponse.json({ path }, { status: 201, headers: { "Cache-Control": "no-store" } });
}
