import { createFileRoute } from "@tanstack/react-router";
import { posts } from "@/lib/content";
import { PageBanner } from "@/components/site/Layout";
import { ItemCard } from "@/components/site/Listing";

export const Route = createFileRoute("/blog/")({
  head: () => ({ meta: [{ title: "Blog — Bloomex" }, { name: "description", content: "Practical finance and accounting articles from Bloomex." }, { property: "og:title", content: "Blog — Bloomex" }, { property: "og:description", content: "Practical finance and accounting articles from Bloomex." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => (
    <>
      <PageBanner title="Blog" crumb="Blog" />
      <section className="mx-auto max-w-6xl px-4 py-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((i) => <ItemCard key={i.id} item={i} to="/blog/$id" />)}
      </section>
    </>
  ),
});
