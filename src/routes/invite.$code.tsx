import { createFileRoute } from "@tanstack/react-router";
import { InvitePage, inviteHead } from "../components/InvitePage";

// https://cikka.club/invite/CODE — alternate format (the app accepts both).
export const Route = createFileRoute("/invite/$code")({
  head: inviteHead,
  component: InviteSlashRoute,
});

function InviteSlashRoute() {
  const { code } = Route.useParams();
  return <InvitePage rawCode={code} />;
}
