import "server-only";

import { createClient as createSessionClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { isFlowerAdmin } from "@/lib/auth";

export async function getAdminClient() {
  const sessionClient = await createSessionClient();
  const { data, error } = await sessionClient.auth.getUser();

  if (error || !data.user || !isFlowerAdmin(data.user)) return null;

  try {
    return createAdminClient();
  } catch {
    return null;
  }
}
