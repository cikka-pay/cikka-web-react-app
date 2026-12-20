import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "../components/LegalPage";
import { TERMS_INTRO, TERMS_SECTIONS } from "../data/legalContent";
import { buildBreadcrumbJsonLd, buildRouteHeadMeta, SEO_CONFIG } from "../lib/seo";

export const Route = createFileRoute("/terms")({
  head: () => ({
    ...buildRouteHeadMeta(SEO_CONFIG.routes.terms),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Terms of Service", path: "/terms" },
          ]),
        ),
      },
    ],
  }),
  component: () => (
    <LegalPage
      title="Terms of Service"
      intro={TERMS_INTRO}
      sections={TERMS_SECTIONS}
      other={{ to: "/privacy", label: "Privacy Policy" }}
    />
  ),
});
