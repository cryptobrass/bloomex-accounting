import { createFileRoute, notFound } from "@tanstack/react-router";
import { news } from "@/lib/content";
import { ItemDetail } from "@/components/site/Listing";

export const Route = createFileRoute("/news/$id")({
  loader: ({ params }) => {
    const item = news.find((i) => i.id === params.id);
    if (!item) throw notFound();
    return { item };
  },
  head: ({ loaderData }) => ({ meta: [{ title: `${loaderData?.item.title ?? "News"} — Bloomex` }, { name: "description", content: loaderData?.item.excerpt ?? "The latest news from Bloomex." }, { property: "og:title", content: loaderData?.item.title ?? "News" }, { property: "og:description", content: loaderData?.item.excerpt ?? "The latest news from Bloomex." }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => {
    const { item } = Route.useLoaderData();
    return <ItemDetail item={item} crumb="News" back="/news" />;
  },
});
