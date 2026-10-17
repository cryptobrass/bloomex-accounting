import { createFileRoute } from "@tanstack/react-router";
import { news } from "@/lib/content";
import { PageBanner } from "@/components/site/Layout";
import { ItemCard } from "@/components/site/Listing";

export const Route = createFileRoute("/news/")({
  head: () => ({ meta: [{ title: "News — Bloomex" }, { name: "description", content: "The latest news from Bloomex." }, { property: "og:title", content: "News — Bloomex" }, { property: "og:description", content: "The latest news from Bloomex." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => (
    <>
      <PageBanner title="News" crumb="News" />
      <section className="mx-auto max-w-6xl px-4 py-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {news.map((i) => <ItemCard key={i.id} item={i} to="/news/$id" />)}
      </section>
    </>
  ),
});
