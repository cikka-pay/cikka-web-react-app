import { createFileRoute } from "@tanstack/react-router";
import { createProductHead, ProductSharePage } from "../components/ProductSharePage";

export const Route = createFileRoute("/rewards/product/$id")({
  loaderDeps: ({ search }: { search: Record<string, unknown> }) => search,
  loader: ({ deps }) => deps,
  head: createProductHead(true),
  component: RewardProductShareRoute,
});

function RewardProductShareRoute() {
  const { id } = Route.useParams();
  const search = Route.useSearch() as Record<string, string | undefined>;
  return <ProductSharePage id={id} isRewardStore={true} searchParams={search} />;
}
