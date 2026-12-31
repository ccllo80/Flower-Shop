"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { DiscordAvatar } from "@/components/discord-avatar";
import { useLocale } from "@/components/locale-provider";

type Member = { id: string; name: string | null; avatarUrl: string | null };

// Only the owner gets this section: the API answers 403 to everyone else.
export function AdminTeam() {
  const { locale } = useLocale();
  const ar = locale === "ar";
  const [members, setMembers] = useState<Member[] | null>(null);
  const [isOwner, setIsOwner] = useState(false);
  const [discordId, setDiscordId] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ text: string; error: boolean } | null>(null);

  const describe = (code: string) => ({
    invalid_id: ar ? "الـ ID غير صحيح. يتكون من 17 إلى 20 رقماً." : "Invalid ID. It has 17 to 20 digits.",
    is_owner: ar ? "هذا حساب المالك، وله الصلاحية أصلاً." : "This is the owner account and already has access.",
    exists: ar ? "هذا الحساب مضاف مسبقاً." : "This account is already added.",
  }[code] ?? code);

  const load = useCallback(async () => {
    const response = await fetch("/api/admin/team", { cache: "no-store" });
    if (response.status === 403) return;
    setIsOwner(true);
    const body = await response.json().catch(() => ({}));
    if (response.ok) setMembers(body.members);
    else setMessage({ text: body.error ?? "Unable to load the team.", error: true });
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- state is set only after the request resolves
    void load();
  }, [load]);

  async function send(url: string, init: RequestInit, success: string) {
    setBusy(true);
    setMessage(null);
    try {
      const response = await fetch(url, init);
      const body = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(describe(body.error ?? "Something went wrong."));
      await load();
      setMessage({ text: success, error: false });
      return true;
    } catch (cause) {
      setMessage({ text: cause instanceof Error ? cause.message : "Something went wrong.", error: true });
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function add(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const added = await send("/api/admin/team", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ discord_id: discordId }),
    }, ar ? "تمت الإضافة." : "Added.");
    if (added) setDiscordId("");
  }

  function remove(member: Member) {
    const label = member.name ?? member.id;
    if (!window.confirm(ar ? `إزالة «${label}» من إدارة Flower؟` : `Remove “${label}” from Flower staff?`)) return;
    void send(`/api/admin/team/${member.id}`, { method: "DELETE" }, ar ? "تمت الإزالة." : "Removed.");
  }

  if (!isOwner) return null;

  return (
    <section className="mt-14 max-w-xl">
      <h2 className="mb-5 font-serif text-2xl text-[#f1efe9]">{ar ? "إدارة Flower" : "Flower staff"}</h2>

      <div className="space-y-2">
        {members?.map((member) => (
          <div key={member.id} className="glass flex items-center gap-3 px-4 py-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/10">
              <DiscordAvatar src={member.avatarUrl} alt="" size={20} />
            </span>
            <div className="min-w-0 flex-1">
              {member.name && <p className="truncate text-sm text-[#e6e4dc]">{member.name}</p>}
              <p className="truncate text-[0.68rem] text-[#929188]" dir="ltr" style={{ textAlign: ar ? "right" : "left" }}>{member.id}</p>
            </div>
            <button type="button" disabled={busy} className="text-xs text-[#aaa99f] hover:text-white" onClick={() => remove(member)}>{ar ? "إزالة" : "Remove"}</button>
          </div>
        ))}
        {members?.length === 0 && <p className="border border-dashed border-white/10 px-5 py-8 text-sm text-[#929188]">{ar ? "لم تتم إضافة أحد بعد." : "Nobody has been added yet."}</p>}
      </div>

      <form onSubmit={add} className="glass mt-4 space-y-4 p-5">
        <label className="block text-xs tracking-wide text-[#b9b7ad]">
          {ar ? "ID حساب Discord" : "Discord account ID"}
          <input required inputMode="numeric" dir="ltr" value={discordId} onChange={(event) => setDiscordId(event.target.value.replace(/\D/g, "").slice(0, 20))} className="mt-2 w-full border border-white/10 bg-[#0b0d0c] px-3 py-3 text-sm text-[#e6e4dc] outline-none focus:border-[#c9b88e]/50" />
        </label>
        <button disabled={busy} className="btn-primary px-6 py-3 text-sm">{ar ? "إضافة" : "Add"}</button>
        {message && <p role={message.error ? "alert" : "status"} className="text-xs leading-6" style={{ color: message.error ? "#b4545f" : "var(--flower)" }}>{message.text}</p>}
      </form>
    </section>
  );
}
