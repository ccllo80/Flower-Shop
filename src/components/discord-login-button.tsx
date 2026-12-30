"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useLocale } from "@/components/locale-provider";


export function DiscordLoginButton() {
  const { t } = useLocale();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function signIn() {
    setError("");
    setPending(true);

    try {
      const params = new URLSearchParams(window.location.search);
      const requestedNext = params.get("next");
      const next = requestedNext && requestedNext.startsWith("/") && !requestedNext.startsWith("//")
        ? requestedNext
        : "/shop";
      const redirectTo = new URL("/auth/callback", window.location.origin);
      redirectTo.searchParams.set("next", next);

      const supabase = createClient();
      const { error: authError } = await supabase.auth.signInWithOAuth({
        provider: "discord",
        options: { redirectTo: redirectTo.toString() },
      });

      if (authError) throw authError;
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to start Discord sign-in.");
      setPending(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={signIn}
        disabled={pending}
        className="btn-primary mt-10 w-full px-6 py-4 text-sm"
      >
        {pending ? t("connecting") : t("continueDiscord")}
      </button>
      {error && <p role="alert" className="mt-4 text-xs leading-6 text-[#d8c9a7]">{error}</p>}
    </>
  );
}
