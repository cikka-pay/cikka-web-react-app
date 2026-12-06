import { createFileRoute } from "@tanstack/react-router";
import React, { useEffect, useState } from "react";
import { Cikka3DLogo } from "../components/Cikka3DLogo";

export const Route = createFileRoute("/invite/$code")({
  head: () => ({
    meta: [
      { title: "Join Cikka — You're Invited!" },
      {
        name: "description",
        content:
          "Download Cikka or open the app to complete onboarding with your referral code.",
      },
    ],
  }),
  component: InviteRedirectPage,
});

function InviteRedirectPage() {
  const { code } = Route.useParams();
  const cleanCode = String(code || "").trim().toUpperCase();
  const [copied, setCopied] = useState(false);

  const deepLinkUrl = `cikkaapp://invite/${encodeURIComponent(cleanCode)}`;
  const playStoreUrl = `https://play.google.com/store/apps/details?id=com.cikka.app&referrer=${encodeURIComponent(
    `invite_code=${cleanCode}`,
  )}`;
  const appStoreUrl = "https://apps.apple.com/app/cikka/idcom.cikka.app";

  useEffect(() => {
    if (typeof window === "undefined") return;

    const ua = navigator.userAgent || "";
    const isAndroid = /Android/i.test(ua);
    const isIOS = /iPhone|iPad|iPod/i.test(ua);

    if (!isAndroid && !isIOS) return;

    // 1. Try opening the installed Cikka app immediately
    window.location.href = deepLinkUrl;

    // 2. Fallback to the appropriate app store if the app isn't installed
    const timer = window.setTimeout(() => {
      if (!document.hidden) {
        window.location.href = isIOS ? appStoreUrl : playStoreUrl;
      }
    }, 1600);

    return () => window.clearTimeout(timer);
  }, [deepLinkUrl, playStoreUrl]);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(cleanCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <main
      className="min-h-screen text-white flex items-center justify-center p-5 relative overflow-hidden"
      style={{
        background:
          "radial-gradient(circle at 50% 0%, rgba(124, 58, 237, 0.22) 0%, rgba(59, 47, 168, 0.08) 38%, #07070a 75%)",
      }}
    >
      <div className="w-full max-w-[420px] rounded-[28px] border border-white/12 bg-[#111116]/90 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.65)] overflow-hidden">
        {/* Top Pass Header */}
        <div className="px-6 pt-7 pb-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-400/25 bg-purple-500/10 px-3 py-1 text-[11px] font-semibold text-purple-200 mb-5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            300 CI Points Welcome Bonus
          </div>

          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#3456c9] via-[#4f46e5] to-[#7c3aed] shadow-[0_10px_30px_rgba(124,58,237,0.35)] border border-white/15">
            <Cikka3DLogo className="h-9 w-9" />
          </div>

          <h1 className="text-[22px] font-bold tracking-tight text-white">
            You&apos;re invited to Cikka
          </h1>
          <p className="mt-2 text-[13px] text-zinc-400 leading-relaxed max-w-[320px] mx-auto">
            Pay credit card &amp; BBPS utility bills, track cards, and earn
            withdrawable cashback + CI Points.
          </p>
        </div>

        {/* Dashed Ticket Tear Divider */}
        <div className="relative flex items-center">
          <div className="h-5 w-2.5 rounded-r-full bg-[#07070a] border-y border-r border-white/10" />
          <div className="flex-1 border-t border-dashed border-white/15 mx-2" />
          <div className="h-5 w-2.5 rounded-l-full bg-[#07070a] border-y border-l border-white/10" />
        </div>

        {/* Referral Code & Steps */}
        <div className="px-6 pt-5 pb-7">
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5">
            <div className="text-left">
              <span className="block text-[10px] font-semibold uppercase tracking-widest text-zinc-400">
                Invite Code
              </span>
              <strong className="mt-0.5 block font-mono text-base font-bold tracking-[0.16em] text-white">
                {cleanCode || "CIKKA300"}
              </strong>
            </div>
            <button
              type="button"
              onClick={handleCopyCode}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                copied
                  ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/30"
                  : "bg-white/10 text-white hover:bg-white/20 border border-white/10"
              }`}
            >
              {copied ? "Copied ✓" : "Copy"}
            </button>
          </div>

          {/* 3-Step Mini Strip */}
          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            {[
              { step: "1", label: "Get Cikka" },
              { step: "2", label: "Apply Code" },
              { step: "3", label: "Earn 300 Pts" },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-white/[0.06] bg-white/[0.02] py-2.5 px-2"
              >
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/10 text-[10px] font-bold text-white">
                  {item.step}
                </span>
                <p className="mt-1 text-[11px] font-medium text-zinc-300">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-col gap-2.5">
            <a
              href={deepLinkUrl}
              className="w-full rounded-full bg-white py-3.5 text-center text-sm font-bold text-[#09090b] shadow-lg hover:bg-zinc-100 transition"
            >
              Open in Cikka App →
            </a>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={playStoreUrl}
                className="rounded-full border border-white/12 bg-white/[0.05] py-3 text-center text-xs font-semibold text-white hover:bg-white/[0.1] transition"
              >
                Google Play
              </a>
              <a
                href={appStoreUrl}
                className="rounded-full border border-white/12 bg-white/[0.05] py-3 text-center text-xs font-semibold text-white hover:bg-white/[0.1] transition"
              >
                App Store
              </a>
            </div>
          </div>

          <p className="mt-5 text-center text-[11px] text-zinc-500">
            BBPS Powered · Sorvantis Platforms Pvt Ltd
          </p>
        </div>
      </div>
    </main>
  );
}
