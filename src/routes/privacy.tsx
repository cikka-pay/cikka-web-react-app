import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "../components/LegalPage";
import { PRIVACY_INTRO, PRIVACY_SECTIONS } from "../data/legalContent";
import { buildBreadcrumbJsonLd, buildRouteHeadMeta, SEO_CONFIG } from "../lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    ...buildRouteHeadMeta(SEO_CONFIG.routes.privacy),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Privacy Policy", path: "/privacy" },
          ]),
        ),
      },
    ],
  }),
  component: () => (
    <LegalPage
      title="Privacy Policy"
      intro={PRIVACY_INTRO}
      sections={PRIVACY_SECTIONS}
      other={{ to: "/terms", label: "Terms of Service" }}
    />
  ),
});
