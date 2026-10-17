import { Link } from "@tanstack/react-router";
import type { Item } from "@/lib/content";
import { PageBanner } from "./Layout";

export function ItemCard({ item, to }: { item: Item; to: "/portfolio/$id" | "/news/$id" | "/blog/$id" }) {
  return (
    <Link to={to} params={{ id: item.id }} className="group block rounded-lg border overflow-hidden hover:shadow-lg transition">
      <div className="aspect-[4/3] overflow-hidden"><img src={item.image} alt={item.title} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition duration-500" /></div>
      <div className="p-6">
        <p className="text-xs uppercase tracking-wider text-accent font-semibold">{item.category} · {item.date}</p>
        <h3 className="mt-2 text-xl font-semibold text-primary">{item.title}</h3>
        <p className="mt-2 text-muted-foreground">{item.excerpt}</p>
        <span className="mt-4 inline-block text-sm font-semibold text-primary">Read more →</span>
      </div>
    </Link>
  );
}

export function ItemDetail({ item, crumb, back }: { item: Item; crumb: string; back: "/portfolio" | "/news" | "/blog" }) {
  return (
    <>
      <PageBanner title={item.title} crumb={crumb} />
      <article className="mx-auto max-w-3xl px-4 py-16">
        <img src={item.image} alt={item.title} className="rounded-lg w-full aspect-video object-cover" />
        <p className="mt-6 text-sm uppercase tracking-wider text-accent font-semibold">{item.category} · {item.date}</p>
        <p className="mt-4 text-lg font-medium">{item.excerpt}</p>
        <p className="mt-4 text-muted-foreground leading-relaxed">{item.body}</p>
        <Link to={back} className="mt-8 inline-block rounded bg-primary px-6 py-3 font-semibold text-primary-foreground">← Back to {crumb}</Link>
      </article>
    </>
  );
}
