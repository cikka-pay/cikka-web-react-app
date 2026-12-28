export const SITE_URL = "https://www.cikka.club";
export const SITE_NAME = "Cikka";
export const LEGAL_NAME = "Sorvantis Platforms Pvt Ltd";
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.cikka.app";

export const SOCIAL_PROFILES = [
  "https://www.linkedin.com/company/cikkaclub/",
  "https://www.instagram.com/cikka.club/",
  "https://x.com/Cikkaclub",
  PLAY_STORE_URL,
] as const;

export const ORGANIZATION_LOGO_URL = `${SITE_URL}/Cikka_Logo.png`;
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-hero.png`;
export const DEFAULT_OG_IMAGE_WIDTH = "1200";
export const DEFAULT_OG_IMAGE_HEIGHT = "630";
export const DEFAULT_OG_IMAGE_ALT = "Cikka — We've Got You";

/**
 * Central SEO configuration for all routes.
 * Update copy, keywords, or alternate names here without touching any UI components.
 */
export const SEO_CONFIG = {
  alternateNames: [
    "Cikka Club",
    "Cikka App",
    "Sikka",
    "Sikka Club",
    "Sikka App",
    "Sika",
    "Cika",
    "Sikka.club",
  ],
  founder: {
    name: "Sujal Choubisa",
    jobTitle: "Founder & CEO",
  },
  defaultKeywords:
    "Cikka, Cikka Club, Sikka, Sikka Club, Sika, Cika, Sikka.club, Sujal Choubisa, Founder of Cikka, CEO of Cikka, best credit card rewards app india, best credit card cashback app india, best rewards app india, credit card rewards platform india, credit card cashback platform india, credit card bill payment rewards app, best app for credit card bill payment, credit card payment cashback app, credit card reward points app, credit card bill payment app india, cashback and rewards app india, credit card savings app india, best app to earn rewards on credit cards, credit card benefits app, credit card offers app india, rewards and cashback app, best credit card rewards in india, most rewarding credit card in india, highest reward credit card india, best rewards on credit card spending, maximize credit card rewards, how to maximize credit card rewards, best credit card reward program india, credit card rewards optimization, credit card rewards calculator, credit card reward points calculator, best credit card for maximum rewards, best credit card for everyday spending, best credit card for online shopping rewards, best credit card for shopping cashback, credit card rewards comparison india, best reward points credit card india, credit card reward value calculator, how to earn maximum credit card points, best credit card benefits india, credit card rewards strategy, best credit card for groceries, best credit card for online shopping, best credit card for Amazon India, best credit card for Flipkart, best credit card for dining, best credit card for food delivery, best credit card for fuel, best credit card for travel rewards, best credit card for movies, best credit card for utility bills, best credit card for electricity bills, best credit card for monthly expenses, best credit card for cashback on shopping, best credit card for rewards on UPI, best credit card for lounge access, best credit card for beginners, best lifetime free credit cards with rewards, best RuPay credit card for rewards, best credit card for salaried people, best credit card based on spending habits, CIBIL score, Cikka Mall",
  routes: {
    home: {
      path: "/",
      title: "Cikka — Most Rewarding Credit Card & Bill Payment Platform in India",
      description:
        "Cikka (Cikka Club, also searched as Sikka or Sikka Club) by Sorvantis Platforms Pvt Ltd is India's most rewarding credit card and bill payment platform. Pay credit card & BBPS utility bills, maximize CI Points, and earn cashback on Cikka Mall, UPI, dining, and travel.",
      ogDescription:
        "Most rewarding credit card bill payment, shopping, dining & travel platform in India.",
      keywords:
        "Cikka, Cikka Club, Sikka, Sikka Club, Sika, best credit card rewards app india, best credit card cashback app india, most rewarding credit card platform, best app for credit card bill payment, credit card rewards platform india, credit card payment cashback app, maximize credit card rewards, credit card rewards optimization, best credit card for online shopping, best credit card for dining, best credit card for utility bills, best RuPay credit card for rewards, CIBIL score, Cikka Mall",
    },
    getApp: {
      path: "/get-app",
      title: "Download Cikka App (Cikka Club) for Android & iOS | Cikka",
      description:
        "Download the official Cikka app on Google Play and Apple App Store. Manage credit cards, pay BBPS bills, track rewards, and earn cashback on shopping, travel, and dine-in.",
      keywords:
        "Download Cikka app, Cikka Club app, Sikka app download, Sikka Club app, credit card platform app, bill payment platform India",
    },
    privacy: {
      path: "/privacy",
      title: "Privacy Policy | Cikka",
      description:
        "How Cikka collects, uses, shares and protects your personal data, how long we keep it, and your rights under India's DPDP Act, including account and data deletion.",
      keywords: "Cikka privacy policy, Cikka data protection, Cikka user data, Cikka DPDP",
    },
    terms: {
      path: "/terms",
      title: "Terms of Service | Cikka",
      description:
        "The terms for using the Cikka app and website: accounts, payments, Cikka Mall orders, CI Points rewards, refunds and cancellations, and your responsibilities.",
      keywords: "Cikka terms of service, Cikka terms and conditions, Cikka refund policy, Cikka CI Points terms",
    },
    deleteAccount: {
      path: "/delete-account",
      title: "Delete Your Cikka Account | Cikka",
      description:
        "Request deletion of your Cikka account and personal data. Verify your mobile number, review what will be deleted and what is retained by law, and confirm. 14-day cancellation window.",
      keywords: "delete Cikka account, Cikka account deletion, Cikka data deletion, Cikka privacy",
    },
    helpCenter: {
      path: "/help-center",
      title: "Cikka Help Center — Is Cikka Safe? FAQs, Bills & Cashback",
      description:
        "Official Cikka Help Center: learn how Cikka keeps your account safe with OTP login, Device Lock & PIN, live BBPS credit card bill fetching, UPI status, and cashback withdrawals.",
      keywords:
        "Cikka help center, is Cikka safe, is Cikka Club safe, is Cikka trustable, Cikka support, Cikka FAQ, Cikka cashback withdrawal",
    },
  },
} as const;

export function buildCanonicalUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? `${SITE_URL}/` : `${SITE_URL}${normalized}`;
}

export function buildRouteHeadMeta({
  path,
  title,
  description,
  ogDescription,
  keywords,
  ogType = "website",
}: {
  path: string;
  title: string;
  description: string;
  ogDescription?: string;
  keywords?: string;
  ogType?: string;
}) {
  const url = buildCanonicalUrl(path);
  const socialDescription = ogDescription ?? description;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "keywords", content: keywords ?? SEO_CONFIG.defaultKeywords },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { property: "og:title", content: title },
      { property: "og:description", content: socialDescription },
      { property: "og:type", content: ogType },
      { property: "og:url", content: url },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:locale", content: "en_IN" },
      { property: "og:image", content: DEFAULT_OG_IMAGE },
      { property: "og:image:secure_url", content: DEFAULT_OG_IMAGE },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: DEFAULT_OG_IMAGE_WIDTH },
      { property: "og:image:height", content: DEFAULT_OG_IMAGE_HEIGHT },
      { property: "og:image:alt", content: DEFAULT_OG_IMAGE_ALT },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@Cikkaclub" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: socialDescription },
      { name: "twitter:image", content: DEFAULT_OG_IMAGE },
      { name: "twitter:image:alt", content: DEFAULT_OG_IMAGE_ALT },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: [...SEO_CONFIG.alternateNames],
    legalName: LEGAL_NAME,
    description:
      "Cikka (Cikka Club, also searched as Sikka or Sikka Club) by Sorvantis Platforms Pvt Ltd is a rewarding credit card management, BBPS bill payment, cashback, and shopping platform in India.",
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    founder: {
      "@type": "Person",
      name: SEO_CONFIG.founder.name,
      jobTitle: SEO_CONFIG.founder.jobTitle,
    },
    url: `${SITE_URL}/`,
    logo: {
      "@type": "ImageObject",
      url: ORGANIZATION_LOGO_URL,
    },
    sameAs: [...SOCIAL_PROFILES],
  };
}

export function buildWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    alternateName: [...SEO_CONFIG.alternateNames],
    description: SEO_CONFIG.routes.home.description,
    inLanguage: "en-IN",
    url: `${SITE_URL}/`,
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export function buildSoftwareApplicationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${SITE_URL}/#app`,
    name: SITE_NAME,
    alternateName: [...SEO_CONFIG.alternateNames],
    applicationCategory: "FinanceApplication",
    operatingSystem: "Android, iOS",
    url: `${SITE_URL}/get-app`,
    downloadUrl: PLAY_STORE_URL,
    installUrl: PLAY_STORE_URL,
    softwareHelp: `${SITE_URL}/help-center`,
    description: SEO_CONFIG.routes.home.description,
    featureList: [
      "BBPS credit card and utility bill payments",
      "Cashback and CI Points rewards wallet",
      "500+ brand gift vouchers in Rewards Store",
      "Shopping and point redemptions on Cikka Mall",
      "UPI payments and credit card due tracking",
    ],
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
  };
}

export function buildHomeFaqJsonLd() {
  const entries = [
    {
      q: "What is Cikka (Cikka Club)?",
      a: "Cikka (also searched as Cikka Club, Sikka, Sikka Club, or Sika) is India's rewarding credit card and BBPS bill payment platform operated by Sorvantis Platforms Pvt Ltd and founded by Sujal Choubisa.",
    },
    {
      q: "Why is Cikka called one of the most rewarding credit card platforms in India?",
      a: "Every eligible credit card bill payment on Cikka Pay and order on Cikka Mall earns both Cashback and CI Points in your Rewards Wallet, which can be redeemed for discounts on Cikka Mall, free products, or gift vouchers across 500+ brands in the Rewards Store.",
    },
    {
      q: "How do Cashback and CI Points work in Cikka?",
      a: "Cashback and CI Points are credited to your Rewards Wallet and become withdrawable after the order return and cancellation window clears. Cashback can be applied for product discounts in Cikka Mall, while CI Points can be redeemed for products in Cikka Mall or 500+ brand vouchers in the Rewards Store.",
    },
    {
      q: "Is Cikka safe to use for credit card bill payments?",
      a: "Yes. Cikka uses 6-digit SMS OTP verification, OS Device Lock (Face ID, fingerprint, or PIN), background privacy shielding, and official BBPS (Bharat Bill Payment System) rails for fetching and paying bills without storing CVV or PIN.",
    },
  ];
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: entries.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path),
    })),
  };
}
