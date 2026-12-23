import { createFileRoute } from "@tanstack/react-router";
import { createProductHead, ProductSharePage } from "../components/ProductSharePage";

export const Route = createFileRoute("/mall/$id")({
  loaderDeps: ({ search }: { search: Record<string, unknown> }) => search,
  loader: ({ deps }) => deps,
  head: createProductHead(false),
  component: MallProductShareRoute,
});

function MallProductShareRoute() {
  const { id } = Route.useParams();
  const search = Route.useSearch() as Record<string, string | undefined>;
  return <ProductSharePage id={id} isRewardStore={false} searchParams={search} />;
}
