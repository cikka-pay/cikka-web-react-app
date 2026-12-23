import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { AlertTriangle, CheckCircle2, ShieldCheck } from "lucide-react";
import { Cikka3DLogo } from "../components/Cikka3DLogo";
import { buildBreadcrumbJsonLd, buildRouteHeadMeta, SEO_CONFIG } from "../lib/seo";

export const Route = createFileRoute("/delete-account")({
  head: () => {
    const seo = buildRouteHeadMeta(SEO_CONFIG.routes.deleteAccount);
    return {
      ...seo,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Delete Account", path: "/delete-account" },
            ]),
          ),
        },
      ],
    };
  },
  component: DeleteAccountPage,
});

const API_BASE: string =
  (import.meta.env["VITE_API_URL"] as string | undefined)?.replace(/\/+$/, "") ?? "https://api.cikka.club/api";

type Summary = {
  phoneMasked: string;
  graceDays: number;
  pending: { requestedAt: string; scheduledFor: string } | null;
  data: {
    ciPoints: number;
    cashbackPaise: number;
    addresses: number;
    savedCards: number;
    activeVouchers: number;
    inFlightOrders: number;
    openReturns: number;
  };
};

type Step = "phone" | "otp" | "review" | "final" | "done" | "cancelled";

async function api<T>(path: string, body?: unknown, token?: string, method = "POST"): Promise<T> {
  const res = await fetch(`${API_BASE}/account-deletion${path}`, {
    method,
    headers: {
      ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.success === false) {
    throw new Error(
      res.status === 429
        ? "Too many attempts. Please wait a few minutes and try again."
        : json.error || json.message || "Something went wrong. Please try again.",
    );
  }
  return json as T;
}

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

const inr = (n: number) => `₹${n.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

function DeleteAccountPage() {
  const [step, setStep] = useState<Step>("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [confirmText, setConfirmText] = useState("");
  const [token, setToken] = useState("");
  const [summary, setSummary] = useState<Summary | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  // Resend is locked for 30s after each OTP (the server also limits to 3 OTPs per 10 minutes).
  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const run = async (fn: () => Promise<void>) => {
    setBusy(true);
    setError("");
    try {
      await fn();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  };

  const fullPhone = () => `+91${phone.replace(/\D/g, "").slice(-10)}`;
  const phoneOk = phone.replace(/\D/g, "").length >= 10;

  const sendOtp = (e?: FormEvent) => {
    e?.preventDefault();
    if (!phoneOk) return setError("Enter your 10-digit mobile number.");
    void run(async () => {
      await api("/send-otp", { phone: fullPhone() });
      setOtp("");
      setCooldown(30);
      setStep("otp");
    });
  };

  const verifyOtp = (e: FormEvent) => {
    e.preventDefault();
    void run(async () => {
      const r = await api<Summary & { token: string }>("/verify-otp", { phone: fullPhone(), otp });
      setToken(r.token);
      setSummary(r);
      setStep("review");
    });
  };

  const confirmDelete = () =>
    run(async () => {
      const r = await api<Summary>("/confirm", { confirmText }, token);
      setSummary(r);
      setStep("done");
    });

  const cancelDeletion = () =>
    run(async () => {
      const r = await api<Summary>("/cancel", {}, token);
      setSummary(r);
      setStep("cancelled");
    });

  const card = "rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8";
  const input =
    "w-full rounded-lg border border-border bg-background px-4 py-3 text-base outline-none focus:ring-2 focus:ring-primary";
  const primaryBtn =
    "w-full rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-50";
  const dangerBtn =
    "w-full rounded-lg bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-50";
  const ghostBtn =
    "w-full rounded-lg border border-border px-4 py-3 text-sm font-semibold transition hover:bg-muted disabled:opacity-50";

  const d = summary?.data;

  return (
    <main className="min-h-screen bg-background px-4 py-10 text-foreground">
      <div className="mx-auto max-w-xl">
        <Link to="/" className="mb-8 flex items-center gap-3">
          <Cikka3DLogo />
          <span className="text-lg font-semibold">Cikka</span>
        </Link>

        <h1 className="text-3xl font-bold">Delete your Cikka account</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Verify your mobile number to review and request deletion of your account and personal data.
        </p>

        <section className={`${card} mt-6`}>
          <h2 className="font-semibold">How to delete your Cikka account</h2>
          <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm">
            <li>Enter your registered mobile number below and tap <strong>Send OTP</strong>.</li>
            <li>Enter the 6-digit OTP we send you and tap <strong>Verify</strong>.</li>
            <li>Review what will be deleted and tap <strong>Continue to delete my account</strong>.</li>
            <li>
              Type <strong>DELETE</strong> and tap <strong>Permanently delete my account</strong>.
            </li>
          </ol>
          <p className="mt-3 text-sm text-muted-foreground">
            Your account is locked at once and permanently deleted after 14 days. To cancel within those 14 days,
            verify your number here again. If an order or return is still in progress, deletion happens after it is
            complete.
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            You can also start this from the Help Center in the Cikka app: ask how to delete your account and tap
            Delete my account.
          </p>
        </section>

        <div className={`${card} mt-6`} aria-live="polite">
          {error && (
            <p role="alert" className="mb-4 rounded-lg bg-red-500/10 px-4 py-3 text-sm text-red-600">
              {error}
            </p>
          )}

          {step === "phone" && (
            <form onSubmit={sendOtp} className="space-y-4">
              <label className="block text-sm font-medium" htmlFor="phone">
                Registered mobile number
              </label>
              <div className="flex items-center gap-2">
                <span className="rounded-lg border border-border bg-muted px-3 py-3 text-base">+91</span>
                <input
                  id="phone"
                  className={input}
                  inputMode="numeric"
                  autoComplete="tel-national"
                  maxLength={10}
                  placeholder="10-digit mobile number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                />
              </div>
              <button className={primaryBtn} disabled={busy || !phoneOk} type="submit">
                {busy ? "Sending…" : "Send OTP"}
              </button>
              <p className="text-xs text-muted-foreground">
                We will send a one-time password to this number to confirm that the account is yours.
              </p>
            </form>
          )}

          {step === "otp" && (
            <form onSubmit={verifyOtp} className="space-y-4">
              <label className="block text-sm font-medium" htmlFor="otp">
                Enter the 6-digit OTP sent to +91 ******{phone.slice(-4)}. It is valid for 10 minutes.
              </label>
              <input
                id="otp"
                className={`${input} tracking-[0.4em]`}
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
              />
              <button className={primaryBtn} disabled={busy || otp.length !== 6} type="submit">
                {busy ? "Verifying…" : "Verify"}
              </button>
              <div className="flex justify-between text-sm">
                <button
                  type="button"
                  className="underline disabled:no-underline disabled:opacity-50"
                  disabled={busy || cooldown > 0}
                  onClick={() => sendOtp()}
                >
                  {cooldown > 0 ? `Resend OTP in ${cooldown}s` : "Resend OTP"}
                </button>
                <button type="button" className="underline" onClick={() => setStep("phone")}>
                  Change number
                </button>
              </div>
            </form>
          )}

          {step === "review" && summary && d && summary.pending && (
            <div className="space-y-4">
              <div className="flex items-start gap-3 rounded-lg bg-amber-500/10 p-4 text-sm">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                <p>
                  Deletion of the account <strong>{summary.phoneMasked}</strong> is scheduled for{" "}
                  <strong>{fmtDate(summary.pending.scheduledFor)}</strong>. Until then the account is locked and you
                  cannot log in. You can still cancel.
                </p>
              </div>
              <button className={primaryBtn} disabled={busy} onClick={() => void cancelDeletion()}>
                {busy ? "Cancelling…" : "Cancel deletion and keep my account"}
              </button>
            </div>
          )}

          {step === "review" && summary && d && !summary.pending && (
            <div className="space-y-5">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <ShieldCheck className="h-4 w-4" /> Verified account {summary.phoneMasked}
              </div>

              <section>
                <h2 className="font-semibold">What will be permanently deleted</h2>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                  <li>Your profile: name, email, photo and alternate number</li>
                  <li>Saved delivery addresses ({d.addresses})</li>
                  <li>Saved cards ({d.savedCards})</li>
                  <li>Unused vouchers and coupons ({d.activeVouchers} active)</li>
                  <li>Notifications, device and push-notification data, and app activity history</li>
                  <li>Your referral code and referral link</li>
                  <li>Your login. You will be signed out everywhere</li>
                </ul>
              </section>

              <section className="rounded-lg border border-red-500/30 bg-red-500/5 p-4">
                <h2 className="font-semibold text-red-600">What you will lose</h2>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                  <li>
                    <strong>{d.ciPoints.toLocaleString("en-IN")} CI Points</strong> are
                    forfeited and cannot be restored or paid out
                  </li>
                  <li>
                    <strong>{inr(d.cashbackPaise / 100)}</strong> cashback balance is forfeited
                  </li>
                  <li>Pending rewards that have not been credited yet</li>
                </ul>
              </section>

              <section>
                <h2 className="font-semibold">What we are required to keep</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Some records are kept for as long as the law requires, only for tax, legal, fraud-prevention and
                  dispute purposes. See the full list below.
                </p>
              </section>

              <section>
                <h2 className="font-semibold">Orders in progress</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  {d.inFlightOrders + d.openReturns > 0
                    ? `You have ${d.inFlightOrders} order(s) and ${d.openReturns} return(s) in progress. They will continue to be delivered, refunded and handled normally. Your account is deleted only after they are complete.`
                    : "Any order that is still in progress will continue to be delivered normally. Your account is deleted only after it is complete."}
                </p>
              </section>

              <section>
                <h2 className="font-semibold">{summary.graceDays}-day cancellation window</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  After you confirm, your account is locked immediately and permanently deleted after{" "}
                  {summary.graceDays} days. To cancel, come back to this page and verify your number again before the
                  deletion date.
                </p>
              </section>

              <button className={dangerBtn} onClick={() => setStep("final")}>
                Continue to delete my account
              </button>
              <button className={ghostBtn} onClick={() => setStep("phone")}>
                Keep my account
              </button>
            </div>
          )}

          {step === "final" && summary && d && (
            <div className="space-y-4">
              <div className="flex items-start gap-3 rounded-lg bg-red-500/10 p-4 text-sm">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                <div>
                  <p className="font-semibold text-red-600">Final warning</p>
                  <p className="mt-1">
                    This will delete your account and forfeit {d.ciPoints.toLocaleString("en-IN")} CI Points and{" "}
                    {inr(d.cashbackPaise / 100)} cashback. After {summary.graceDays} days this cannot be undone.
                  </p>
                </div>
              </div>
              <label className="block text-sm font-medium" htmlFor="confirm">
                Type <strong>DELETE</strong> to confirm
              </label>
              <input
                id="confirm"
                className={input}
                autoComplete="off"
                value={confirmText}
                onChange={(e) => setConfirmText(e.target.value)}
              />
              <button
                className={dangerBtn}
                disabled={busy || confirmText.trim() !== "DELETE"}
                onClick={() => void confirmDelete()}
              >
                {busy ? "Deleting…" : "Permanently delete my account"}
              </button>
              <button className={ghostBtn} disabled={busy} onClick={() => setStep("review")}>
                Go back
              </button>
            </div>
          )}

          {step === "done" && summary?.pending && (
            <div className="space-y-3 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-green-600" />
              <h2 className="text-xl font-semibold">Deletion requested</h2>
              <p className="text-sm text-muted-foreground">
                Your account is locked and will be permanently deleted on{" "}
                <strong>{fmtDate(summary.pending.scheduledFor)}</strong>. Changed your mind? Visit this page and verify
                your number before that date to cancel.
              </p>
            </div>
          )}

          {step === "cancelled" && (
            <div className="space-y-3 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-green-600" />
              <h2 className="text-xl font-semibold">Deletion cancelled</h2>
              <p className="text-sm text-muted-foreground">Your account is active again. You can log in to the app.</p>
            </div>
          )}
        </div>

        <section className={`${card} mt-6 space-y-5`}>
          <div>
            <h2 className="font-semibold">Data that is deleted</h2>
            <p className="mt-1 text-sm text-muted-foreground">Deleted or erased when the 14 days end:</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
              <li>Profile: name, email, photo, date of birth, mobile and alternate numbers</li>
              <li>PAN and Aadhaar details on your profile</li>
              <li>Saved delivery addresses and saved cards</li>
              <li>Vouchers and coupons</li>
              <li>Notifications, push-notification tokens and app activity history</li>
              <li>Referral code, and your name and number on product reviews</li>
              <li>CI Points, cashback balance and pending rewards are forfeited</li>
            </ul>
          </div>
          <div>
            <h2 className="font-semibold">Data that is kept, and for how long</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Kept for the period required by applicable tax, accounting, payment and consumer-protection laws, and used
              only for legal, audit, fraud-prevention and dispute purposes. Deletion of your account does not remove:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
              <li>Order, return and refund records, including the name, contact details and delivery address on each order</li>
              <li>Payment, bill-payment and rewards-ledger records</li>
              <li>PAN verification (KYC) records</li>
              <li>Support conversations, for as long as needed to resolve issues and meet legal obligations</li>
              <li>Security and fraud-prevention records, for as long as needed to protect the platform and users</li>
            </ul>
          </div>
        </section>

        <p className="mt-6 text-xs text-muted-foreground">
          Can't access your number? Email support@cikka.club from your registered email and we will help.
        </p>
        <p className="mt-2 text-xs text-muted-foreground">
          See what we keep and why in our{" "}
          <Link to="/privacy" className="underline">
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link to="/terms" className="underline">
            Terms
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
