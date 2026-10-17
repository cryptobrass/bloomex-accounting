import { createFileRoute, notFound } from "@tanstack/react-router";
import { projects } from "@/lib/content";
import { ItemDetail } from "@/components/site/Listing";

export const Route = createFileRoute("/portfolio/$id")({
  loader: ({ params }) => {
    const item = projects.find((i) => i.id === params.id);
    if (!item) throw notFound();
    return { item };
  },
  head: ({ loaderData }) => ({ meta: [{ title: `${loaderData?.item.title ?? "Portfolio"} — Bloomex` }, { name: "description", content: loaderData?.item.excerpt ?? "Selected client projects from Bloomex." }, { property: "og:title", content: loaderData?.item.title ?? "Portfolio" }, { property: "og:description", content: loaderData?.item.excerpt ?? "Selected client projects from Bloomex." }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => {
    const { item } = Route.useLoaderData();
    return <ItemDetail item={item} crumb="Portfolio" back="/portfolio" />;
  },
});
