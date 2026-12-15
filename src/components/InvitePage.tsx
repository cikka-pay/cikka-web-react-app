import { useEffect, useMemo, useRef, useState } from "react";

/**
 * Referral invite landing page for links shared from the Cikka app:
 *   https://cikka.club/invite-CODE  (also /invite/CODE)
 *
 * Android: auto-redirects to Google Play with the code in the install referrer
 * (`referrer=cikka_ref=CODE`), which the app reads after install to pre-fill the
 * referral field. Other platforms: show the code so the user can enter it at sign-up.
 */
const PLAY_BASE = "https://play.google.com/store/apps/details?id=com.cikka.app";

/** Same rule as the app: uppercase, A-Z 0-9 and '-', max 32 chars. */
export function sanitizeInviteCode(raw: string | undefined): string {
  return (raw ?? "").toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0, 32);
}

export function InvitePage({ rawCode }: { rawCode: string | undefined }) {
  const code = useMemo(() => sanitizeInviteCode(rawCode), [rawCode]);
  const [copied, setCopied] = useState(false);
  // userAgent is only known in the browser; start false so SSR and first render match.
  const [isAndroid, setIsAndroid] = useState(false);
  const interacted = useRef(false);

  const playUrl = `${PLAY_BASE}&referrer=${encodeURIComponent(`cikka_ref=${code}`)}`;
  const appUrl = `cikkaapp://invite/${code}`;

  useEffect(() => {
    setIsAndroid(/android/i.test(navigator.userAgent));
  }, []);

  useEffect(() => {
    if (!isAndroid || !code) return;
    const markInteracted = () => {
      interacted.current = true;
    };
    window.addEventListener("pointerdown", markInteracted, { once: true });
    window.addEventListener("keydown", markInteracted, { once: true });
    const t = window.setTimeout(() => {
      if (!interacted.current) window.location.href = playUrl;
    }, 1200);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("pointerdown", markInteracted);
      window.removeEventListener("keydown", markInteracted);
    };
  }, [isAndroid, code, playUrl]);

  const copy = async () => {
    interacted.current = true;
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans flex items-center justify-center px-5 py-10">
      <div className="w-full max-w-sm text-center">
        <img src="/Cikka_Logo.png" alt="Cikka" className="h-14 w-auto mx-auto mb-6" />
        <h1 className="text-2xl font-bold tracking-tight">You're invited to Cikka</h1>
        <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
          Sign up with this code and get 100 CI Points on your first bill payment or Cikka Mall
          order.
        </p>

        {code ? (
          <div className="mt-8 rounded-2xl border border-[#8B5CF6]/40 bg-zinc-900/70 p-5 shadow-[0_0_40px_-10px_#8B5CF6]">
            <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-500">Your referral code</p>
            <p className="mt-2 text-3xl font-extrabold tracking-widest text-[#A78BFA] break-all select-all">
              {code}
            </p>
            <button
              type="button"
              onClick={copy}
              className="mt-4 w-full rounded-xl border border-zinc-700 bg-zinc-800 py-2.5 text-sm font-semibold hover:bg-zinc-700 transition"
            >
              {copied ? "Copied" : "Copy code"}
            </button>
          </div>
        ) : (
          <p className="mt-8 text-sm text-red-400">This invite link is invalid.</p>
        )}

        {code && isAndroid && (
          <div className="mt-6 space-y-3">
            <a
              href={playUrl}
              onClick={() => {
                interacted.current = true;
              }}
              className="block w-full rounded-xl bg-[#8B5CF6] py-3 text-sm font-semibold hover:bg-[#7C3AED] transition"
            >
              Get the Cikka app
            </a>
            <a
              href={appUrl}
              onClick={() => {
                interacted.current = true;
              }}
              className="block w-full rounded-xl border border-[#8B5CF6]/50 py-3 text-sm font-semibold text-[#C4B5FD] hover:bg-[#8B5CF6]/10 transition"
            >
              Open in app
            </a>
          </div>
        )}

        {code && !isAndroid && (
          <p className="mt-6 text-sm text-zinc-300">Enter this code when you sign up.</p>
        )}

        <p className="mt-6 text-xs text-zinc-500">
          Already have Cikka? This offer is for new users only.
        </p>
      </div>
    </div>
  );
}

/** Invite pages are personal links — keep them out of search results. */
export const inviteHead = () => ({
  meta: [{ title: "Join Cikka — Invite" }, { name: "robots", content: "noindex, nofollow" }],
});
