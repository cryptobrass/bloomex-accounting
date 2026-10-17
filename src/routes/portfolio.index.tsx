import { createFileRoute } from "@tanstack/react-router";
import { projects } from "@/lib/content";
import { PageBanner } from "@/components/site/Layout";
import { ItemCard } from "@/components/site/Listing";

export const Route = createFileRoute("/portfolio/")({
  head: () => ({ meta: [{ title: "Portfolio — Bloomex" }, { name: "description", content: "Selected client projects from Bloomex." }, { property: "og:title", content: "Portfolio — Bloomex" }, { property: "og:description", content: "Selected client projects from Bloomex." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => (
    <>
      <PageBanner title="Portfolio" crumb="Portfolio" />
      <section className="mx-auto max-w-6xl px-4 py-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((i) => <ItemCard key={i.id} item={i} to="/portfolio/$id" />)}
      </section>
    </>
  ),
});
