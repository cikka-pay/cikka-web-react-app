import { useEffect, useState } from "react";
import { PLAY_STORE_URL, SITE_NAME, SITE_URL } from "../lib/seo";

function resolveOgImage(raw?: string): string {
  const trimmed = String(raw || "").trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (trimmed.startsWith("/")) return `${SITE_URL}${trimmed}`;
  return `${SITE_URL}/favicon-512.png`;
}

function readSearchParams(searchStr?: string, searchObj?: Record<string, unknown>) {
  const sp = new URLSearchParams(searchStr || "");
  const get = (key: string) => {
    const fromObj = searchObj?.[key];
    if (typeof fromObj === "string" && fromObj.trim()) return fromObj.trim();
    const fromStr = sp.get(key);
    return fromStr ? fromStr.trim() : "";
  };
  return {
    title: get("title") || "Cikka Exclusive Product",
    brand: get("brand"),
    price: get("price"),
    points: get("points"),
    image: get("image"),
  };
}

export function createProductHead(isRewardStore: boolean) {
  return ({ loaderData }: { loaderData?: Record<string, unknown> }) => {
    const { title, brand, price, points, image } = readSearchParams(undefined, loaderData);
    const fullTitle = brand ? `${brand} ${title}` : title;
    const ogImage = resolveOgImage(image);
    const description = isRewardStore
      ? points
        ? `Redeem for ${Number(points).toLocaleString("en-IN")} CI Points on Cikka Reward Store.`
        : "Redeem with CI Points on Cikka Reward Store."
      : price
        ? `₹${Number(price).toLocaleString("en-IN")} on Cikka Mall — earn CI Points on every order.`
        : "Shop credit card exclusives on Cikka Mall.";

    return {
      meta: [
        { title: `${fullTitle} | ${SITE_NAME}` },
        { name: "description", content: description },
        { property: "og:type", content: "product" },
        { property: "og:site_name", content: SITE_NAME },
        { property: "og:title", content: fullTitle },
        { property: "og:description", content: description },
        { property: "og:image", content: ogImage },
        { property: "og:image:alt", content: fullTitle },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: fullTitle },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: ogImage },
      ],
    };
  };
}

export function ProductSharePage({
  id,
  isRewardStore = false,
  searchParams,
}: {
  id: string;
  isRewardStore?: boolean;
  searchParams: { title?: string; brand?: string; price?: string; points?: string; image?: string };
}) {
  const [isAndroid, setIsAndroid] = useState(false);
  const [isIos, setIsIos] = useState(false);

  const title = searchParams.title || "Cikka Exclusive Product";
  const brand = searchParams.brand || "";
  const price = searchParams.price || "";
  const points = searchParams.points || "";
  const ogImage = resolveOgImage(searchParams.image);
  const deepPath = isRewardStore ? `rewards/product/${encodeURIComponent(id)}` : `mall/${encodeURIComponent(id)}`;
  const appUrl = `intent://${deepPath}#Intent;scheme=cikkaapp;package=com.cikka.app;S.browser_fallback_url=${encodeURIComponent(PLAY_STORE_URL)};end`;

  useEffect(() => {
    setIsAndroid(/android/i.test(navigator.userAgent));
    setIsIos(/iphone|ipad|ipod/i.test(navigator.userAgent));
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans flex items-center justify-center px-5 py-10">
      <div className="w-full max-w-sm text-center">
        <img src="/Cikka_Logo.png" alt="Cikka" className="h-10 w-auto mx-auto mb-6" />

        <div className="rounded-3xl bg-zinc-900 border border-white/10 p-5 shadow-2xl">
          <div className="aspect-square w-full overflow-hidden rounded-2xl bg-white mb-4">
            <img
              src={ogImage}
              alt={brand ? `${brand} ${title}` : title}
              className="h-full w-full object-cover"
            />
          </div>

          {brand ? (
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-purple-400">
              {brand}
            </p>
          ) : null}
          <h1 className="mt-1 text-lg font-bold tracking-tight text-white">{title}</h1>

          {isRewardStore && points ? (
            <p className="mt-2 text-base font-bold text-purple-300">
              {Number(points).toLocaleString("en-IN")} CI Points
            </p>
          ) : price ? (
            <p className="mt-2 text-base font-bold text-white">
              ₹{Number(price).toLocaleString("en-IN")}
            </p>
          ) : null}
        </div>

        <div className="mt-6 space-y-3">
          {isAndroid ? (
            <>
              <a
                href={appUrl}
                className="block w-full rounded-xl bg-[#8B5CF6] py-3 text-sm font-semibold hover:bg-[#7C3AED] transition"
              >
                Open in Cikka app
              </a>
              <a
                href={PLAY_STORE_URL}
                className="block w-full rounded-xl border border-[#8B5CF6]/50 py-3 text-sm font-semibold text-[#C4B5FD] hover:bg-[#8B5CF6]/10 transition"
              >
                Get the Cikka app
              </a>
            </>
          ) : isIos ? (
            <a
              href={`cikkaapp://${deepPath}`}
              className="block w-full rounded-xl bg-[#8B5CF6] py-3 text-sm font-semibold hover:bg-[#7C3AED] transition"
            >
              Open in Cikka app
            </a>
          ) : (
            <a
              href={PLAY_STORE_URL}
              className="block w-full rounded-xl bg-[#8B5CF6] py-3 text-sm font-semibold hover:bg-[#7C3AED] transition"
            >
              Get the Cikka app
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
