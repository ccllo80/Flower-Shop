"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useLocale } from "@/components/locale-provider";

const configured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
);

export function DiscordLoginButton() {
  const { t } = useLocale();
  const searchParams = useSearchParams();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function signIn() {
    setError("");
    setPending(true);

    try {
      const supabase = createClient();
      const requestedNext = searchParams.get("next");
      const next = requestedNext && requestedNext.startsWith("/") && !requestedNext.startsWith("//")
        ? requestedNext
        : "/shop";
      const redirectTo = new URL("/auth/callback", window.location.origin);
      redirectTo.searchParams.set("next", next);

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
        disabled={!configured || pending}
        className="mt-10 w-full border border-[#c9ad82]/45 bg-[#c9ad82]/[0.06] px-6 py-4 text-xs tracking-[0.16em] text-[#c9ad82] uppercase transition-all duration-300 hover:border-[#c9ad82] hover:bg-[#c9ad82]/[0.12] disabled:cursor-not-allowed disabled:opacity-40"
      >
        {pending ? "Connecting…" : t("continueDiscord")}
      </button>
      {(!configured || error) && (
        <p role="status" className="mt-4 text-xs leading-6 text-[#9b858c]">
          {error || t("loginNote")}
        </p>
      )}
    </>
  );
}
