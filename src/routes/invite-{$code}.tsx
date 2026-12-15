import { createFileRoute } from "@tanstack/react-router";
import { InvitePage, inviteHead } from "../components/InvitePage";

// https://cikka.club/invite-CODE — the link format shared from the Cikka app.
export const Route = createFileRoute("/invite-{$code}")({
  head: inviteHead,
  component: InviteDashRoute,
});

function InviteDashRoute() {
  const { code } = Route.useParams();
  return <InvitePage rawCode={code} />;
}
