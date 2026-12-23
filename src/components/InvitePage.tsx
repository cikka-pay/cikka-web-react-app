import { useEffect, useMemo, useRef, useState } from "react";
import { SITE_NAME, SITE_URL } from "../lib/seo";

/**
 * Referral invite landing page for links shared from the Cikka app:
 *   https://cikka.club/invite-CODE  (also /invite/CODE)
 *
 * Android: first tries to OPEN the Cikka app (installed → it opens on the sign-up screen with the code).
 * If the app isn't installed, goes to Google Play with the code in the install referrer
 * (`referrer=cikka_ref=CODE`), which the app reads after install to pre-fill the referral field.
 * iPhone: "Open in Cikka app" (custom link). Referrals work only through this link — nobody types a code.
 */
const PLAY_BASE = "https://play.google.com/store/apps/details?id=com.cikka.app";

/** Same rule as the app: uppercase, A-Z 0-9 and '-', max 32 chars. */
export function sanitizeInviteCode(raw: string | undefined): string {
  return (raw ?? "").toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0, 32);
}

export function InvitePage({ rawCode }: { rawCode: string | undefined }) {
  const code = useMemo(() => sanitizeInviteCode(rawCode), [rawCode]);
  // userAgent is only known in the browser; start false so SSR and first render match.
  const [isAndroid, setIsAndroid] = useState(false);
  const [isIos, setIsIos] = useState(false);
  const interacted = useRef(false);

  const playUrl = `${PLAY_BASE}&referrer=${encodeURIComponent(`cikka_ref=${code}`)}`;
  // Android "intent" link: opens the app if it's installed, otherwise Chrome goes to the Play Store URL.
  // Needs no domain verification, so it works even when the https link itself opened in the browser.
  const appUrl = `intent://invite/${code}#Intent;scheme=cikkaapp;package=com.cikka.app;S.browser_fallback_url=${encodeURIComponent(playUrl)};end`;

  useEffect(() => {
    setIsAndroid(/android/i.test(navigator.userAgent));
    setIsIos(/iphone|ipad|ipod/i.test(navigator.userAgent));
  }, []);

  useEffect(() => {
    if (!isAndroid || !code) return;
    let appOpened = false;
    // The page being hidden / losing focus means the app (or the Play Store) took over.
    const onAway = () => {
      if (document.hidden) appOpened = true;
    };
    const markInteracted = () => {
      interacted.current = true;
    };
    document.addEventListener("visibilitychange", onAway);
    window.addEventListener("pagehide", () => (appOpened = true));
    window.addEventListener("pointerdown", markInteracted, { once: true });
    window.addEventListener("keydown", markInteracted, { once: true });

    // 1) Try the installed app (falls back to Play Store by itself if it isn't installed).
    window.location.href = appUrl;
    // 2) Safety net: some browsers block auto-launching apps. If we're still here, nothing was touched
    //    and the app didn't open, send the visitor to Google Play.
    const t = window.setTimeout(() => {
      if (!appOpened && !interacted.current && !document.hidden) window.location.href = playUrl;
    }, 2500);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("visibilitychange", onAway);
      window.removeEventListener("pointerdown", markInteracted);
      window.removeEventListener("keydown", markInteracted);
    };
  }, [isAndroid, code, appUrl, playUrl]);

  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans flex items-center justify-center px-5 py-10">
      <div className="w-full max-w-sm text-center">
        <img src="/Cikka_Logo.png" alt="Cikka" className="h-14 w-auto mx-auto mb-6" />
        <h1 className="text-2xl font-bold tracking-tight">You're invited to Cikka</h1>
        <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
          Sign up through this invite and get ₹50 cashback + 300 CI Points when you complete your profile.
        </p>

        {code ? (
          <p className="mt-6 text-xs uppercase tracking-[0.2em] text-zinc-500">
            Invite {code}
          </p>
        ) : (
          <p className="mt-8 text-sm text-red-400">This invite link is invalid.</p>
        )}

        {code && isAndroid && (
          <div className="mt-6 space-y-3">
            <a
              href={appUrl}
              onClick={() => {
                interacted.current = true;
              }}
              className="block w-full rounded-xl bg-[#8B5CF6] py-3 text-sm font-semibold hover:bg-[#7C3AED] transition"
            >
              Open in Cikka app
            </a>
            <a
              href={playUrl}
              onClick={() => {
                interacted.current = true;
              }}
              className="block w-full rounded-xl border border-[#8B5CF6]/50 py-3 text-sm font-semibold text-[#C4B5FD] hover:bg-[#8B5CF6]/10 transition"
            >
              Get the Cikka app
            </a>
          </div>
        )}

        {code && isIos && (
          <div className="mt-6 space-y-3">
            <a
              href={`cikkaapp://invite/${code}`}
              className="block w-full rounded-xl bg-[#8B5CF6] py-3 text-sm font-semibold hover:bg-[#7C3AED] transition"
            >
              Open in Cikka app
            </a>
            <p className="text-xs text-zinc-400">
              New to Cikka? Install the app, then come back to this link and tap the button above.
            </p>
          </div>
        )}

        {code && !isAndroid && !isIos && (
          <p className="mt-6 text-sm text-zinc-300">Open this link on your phone to join Cikka.</p>
        )}

        <p className="mt-6 text-xs text-zinc-500">
          Already have Cikka? This offer is for new users only.
        </p>
      </div>
    </div>
  );
}

const INVITE_OG_LOGO_URL = `${SITE_URL}/favicon-512.png`;

/** Invite pages are personal links — keep them out of search results, with rich WhatsApp/social preview. */
export const inviteHead = () => ({
  meta: [
    { title: "Join Cikka — Invite" },
    { name: "robots", content: "noindex, nofollow" },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:title", content: "You're invited to Cikka" },
    {
      property: "og:description",
      content: "Join Cikka and get ₹50 cashback + 300 CI Points when you complete your profile.",
    },
    { property: "og:image", content: INVITE_OG_LOGO_URL },
    { property: "og:image:type", content: "image/png" },
    { property: "og:image:width", content: "512" },
    { property: "og:image:height", content: "512" },
    { property: "og:image:alt", content: "Cikka Logo" },
    { name: "twitter:card", content: "summary" },
    { name: "twitter:title", content: "You're invited to Cikka" },
    {
      name: "twitter:description",
      content: "Join Cikka and get ₹50 cashback + 300 CI Points when you complete your profile.",
    },
    { name: "twitter:image", content: INVITE_OG_LOGO_URL },
  ],
});
