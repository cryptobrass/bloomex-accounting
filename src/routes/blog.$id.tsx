import { createFileRoute, notFound } from "@tanstack/react-router";
import { posts } from "@/lib/content";
import { ItemDetail } from "@/components/site/Listing";

export const Route = createFileRoute("/blog/$id")({
  loader: ({ params }) => {
    const item = posts.find((i) => i.id === params.id);
    if (!item) throw notFound();
    return { item };
  },
  head: ({ loaderData }) => ({ meta: [{ title: `${loaderData?.item.title ?? "Blog"} — Bloomex` }, { name: "description", content: loaderData?.item.excerpt ?? "Practical finance and accounting articles from Bloomex." }, { property: "og:title", content: loaderData?.item.title ?? "Blog" }, { property: "og:description", content: loaderData?.item.excerpt ?? "Practical finance and accounting articles from Bloomex." }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => {
    const { item } = Route.useLoaderData();
    return <ItemDetail item={item} crumb="Blog" back="/blog" />;
  },
});
