import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

const MARKDOWN_HOMEPAGE = `# Cikka (cikka.club)

> Cikka (Cikka Club) is India's rewarding credit card and BBPS bill payment platform, operated by Sorvantis Platforms Pvt Ltd (Founder & CEO: Sujal Choubisa).

## What You Can Do on Cikka
- **Pay Credit Card Bills**: Settle credit card bills with instant BBPS fetching and earn withdrawable cashback and CI Points.
- **Pay Utility Bills**: Fetch and pay electricity, mobile, broadband, and other BBPS utility bills.
- **Shop & Redeem**: Redeem CI Points on Cikka Mall and for brand gift vouchers.
- **Manage Cards**: Track multiple credit cards, due dates, and rewards in one place.

## Official Links
- [Homepage](https://cikka.club/)
- [Download App](https://cikka.club/get-app)
- [Help Center & FAQs](https://cikka.club/help-center)
- [LLM Index](https://cikka.club/llms.txt)
- [Full LLM Digest](https://cikka.club/llms-full.txt)
`;

function applyReadinessHeaders(headers: Headers, pathname: string, isVercelPreview: boolean) {
  headers.set(
    "Link",
    '<https://cikka.club/llms.txt>; rel="alternate"; type="text/markdown", <https://cikka.club/.well-known/ard.json>; rel="service-meta"; type="application/json"',
  );
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("X-Frame-Options", "SAMEORIGIN");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  headers.set("RateLimit-Limit", "60");
  headers.set("RateLimit-Remaining", "59");
  headers.set("RateLimit-Reset", "60");
  headers.append("Vary", "Accept");

  if (
    pathname.startsWith("/.well-known/") ||
    pathname === "/llms.txt" ||
    pathname === "/llms-full.txt" ||
    pathname === "/index.md" ||
    pathname === "/auth.md" ||
    pathname === "/agents.txt"
  ) {
    headers.set("Access-Control-Allow-Origin", "*");
  }

  if (isVercelPreview) {
    headers.set("X-Robots-Tag", "noindex, nofollow");
  }
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const url = new URL(request.url);
      const host = request.headers.get("host")?.toLowerCase() ?? "";
      const isVercelPreview = host.endsWith(".vercel.app");
      const accept = request.headers.get("accept")?.toLowerCase() ?? "";

      if (
        (request.method === "GET" || request.method === "HEAD") &&
        accept.includes("text/markdown") &&
        !accept.includes("text/html") &&
        !url.pathname.startsWith("/assets/") &&
        !url.pathname.startsWith("/.well-known/")
      ) {
        const headers = new Headers({
          "content-type": "text/markdown; charset=utf-8",
          "cache-control": "private, no-store",
        });
        applyReadinessHeaders(headers, url.pathname, isVercelPreview);
        return new Response(request.method === "HEAD" ? null : MARKDOWN_HOMEPAGE, {
          status: 200,
          headers,
        });
      }

      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      const normalized = await normalizeCatastrophicSsrResponse(response);

      const headers = new Headers(normalized.headers);
      applyReadinessHeaders(headers, url.pathname, isVercelPreview);
      return new Response(normalized.body, {
        status: normalized.status,
        statusText: normalized.statusText,
        headers,
      });
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
