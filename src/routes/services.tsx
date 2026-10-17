import { createFileRoute } from "@tanstack/react-router";
import { images, PHONE, EMAIL, ADDRESS } from "@/lib/content";
import { PageBanner } from "@/components/site/Layout";

void images; void PHONE; void EMAIL; void ADDRESS;

export const Route = createFileRoute("/services")({
  head: () => ({ meta: [{ title: "Services — Bloomex" }, { name: "description", content: "Financial planning, consulting, accounting and tax services from Bloomex." }, { property: "og:title", content: "Services — Bloomex" }, { property: "og:description", content: "Financial planning, consulting, accounting and tax services from Bloomex." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => (
    <>
      <PageBanner title="Services" crumb="Services" />
      <section className="mx-auto max-w-6xl px-4 py-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[["Financial Planning","Clear roadmaps for cash flow and growth."],["Risk Management","Spot weak points early."],["Investment Advice","Balanced portfolios for your goals."],["Business Consulting","Practical strategy for growth."],["Accounting & Tax","Bookkeeping, reporting and filings."],["Payroll Services","Accurate, compliant payroll."]].map(([t,d]) => (
          <div key={t} className="rounded-lg border p-8"><h3 className="text-xl font-semibold text-primary">{t}</h3><p className="mt-2 text-muted-foreground">{d}</p></div>
        ))}
      </section>
    </>
  ),
});
