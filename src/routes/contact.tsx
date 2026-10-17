import { createFileRoute } from "@tanstack/react-router";
import { images, PHONE, EMAIL, ADDRESS } from "@/lib/content";
import { PageBanner } from "@/components/site/Layout";

void images; void PHONE; void EMAIL; void ADDRESS;

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact — Bloomex" }, { name: "description", content: "Get in touch with Bloomex in Austin, TX." }, { property: "og:title", content: "Contact — Bloomex" }, { property: "og:description", content: "Get in touch with Bloomex in Austin, TX." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => (
    <>
      <PageBanner title="Contact" crumb="Contact" />
      <section className="mx-auto max-w-6xl px-4 py-16 grid md:grid-cols-2 gap-12">
        <div className="space-y-3"><h2 className="text-3xl font-bold text-primary">Request a free consultation</h2><p>{PHONE}</p><p>{EMAIL}</p><p>{ADDRESS}</p></div>
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <input className="w-full rounded border px-4 py-3" placeholder="Your name" />
          <input className="w-full rounded border px-4 py-3" placeholder="Your email" />
          <textarea className="w-full rounded border px-4 py-3 h-32" placeholder="Message" />
          <button className="rounded bg-primary px-6 py-3 font-semibold text-primary-foreground">Send Message</button>
        </form>
      </section>
    </>
  ),
});
