import "server-only";

import type { User } from "@supabase/supabase-js";
import { createClient as createSessionClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { isFlowerAdmin } from "@/lib/admins";
import { isFlowerOwner } from "@/lib/auth";

function isSameOriginMutation(request: Request) {
  if (request.method === "GET" || request.method === "HEAD") return true;

  const expectedOrigin = new URL(request.url).origin;
  const origin = request.headers.get("origin");
  if (origin) return origin === expectedOrigin;

  const referer = request.headers.get("referer");
  if (!referer) return false;
  try {
    return new URL(referer).origin === expectedOrigin;
  } catch {
    return false;
  }
}

async function getClientFor(request: Request, isAllowed: (user: User) => boolean | Promise<boolean>) {
  if (!isSameOriginMutation(request)) return null;

  const sessionClient = await createSessionClient();
  const { data, error } = await sessionClient.auth.getUser();

  if (error || !data.user || !(await isAllowed(data.user))) return null;

  try {
    return createAdminClient();
  } catch {
    return null;
  }
}

export function getAdminClient(request: Request) {
  return getClientFor(request, isFlowerAdmin);
}

export function getOwnerClient(request: Request) {
  return getClientFor(request, isFlowerOwner);
}
