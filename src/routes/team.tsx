import { createFileRoute } from "@tanstack/react-router";
import { images, PHONE, EMAIL, ADDRESS } from "@/lib/content";
import { PageBanner } from "@/components/site/Layout";

void images; void PHONE; void EMAIL; void ADDRESS;

export const Route = createFileRoute("/team")({
  head: () => ({ meta: [{ title: "Our Team — Bloomex" }, { name: "description", content: "Meet the Bloomex advisors." }, { property: "og:title", content: "Our Team — Bloomex" }, { property: "og:description", content: "Meet the Bloomex advisors." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => (
    <>
      <PageBanner title="Our Team" crumb="Our Team" />
      <section className="mx-auto max-w-6xl px-4 py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[["Sarah Collins","Managing Partner"],["James Carter","Senior Accountant"],["Linda Moore","Tax Advisor"],["David Brooks","Investment Analyst"]].map(([n,r]) => (
          <div key={n} className="text-center"><img src={images.team} alt={n} className="rounded-lg aspect-square object-cover" /><h3 className="mt-4 font-semibold text-primary">{n}</h3><p className="text-sm text-muted-foreground">{r}</p></div>
        ))}
      </section>
    </>
  ),
});
