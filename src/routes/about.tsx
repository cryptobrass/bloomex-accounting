import { createFileRoute } from "@tanstack/react-router";
import { images, PHONE, EMAIL, ADDRESS } from "@/lib/content";
import { PageBanner } from "@/components/site/Layout";

void images; void PHONE; void EMAIL; void ADDRESS;

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About Us — Bloomex" }, { name: "description", content: "Learn about Bloomex, a finance and consulting firm in Austin, TX." }, { property: "og:title", content: "About Us — Bloomex" }, { property: "og:description", content: "Learn about Bloomex, a finance and consulting firm in Austin, TX." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => (
    <>
      <PageBanner title="About Us" crumb="About Us" />
      <section className="mx-auto max-w-6xl px-4 py-16 grid md:grid-cols-2 gap-12 items-center">
        <img src={images.about} alt="Bloomex at work" className="rounded-lg" />
        <div><h2 className="text-3xl font-bold text-primary">Over 20 years helping companies thrive</h2>
        <p className="mt-4 text-muted-foreground">We bring accountants, analysts and consultants under one roof, so you get joined-up advice instead of scattered opinions.</p>
        <p className="mt-4 text-muted-foreground">Our mission is simple: make finance clear, so owners can make confident decisions.</p></div>
      </section>
    </>
  ),
});
