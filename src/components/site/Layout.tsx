import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Phone, Mail, MapPin, QrCode, ChevronDown, Menu } from "lucide-react";
import { PHONE, EMAIL, ADDRESS, socials } from "@/lib/content";

type NavItem = { label: string; to: string; children?: { label: string; to: string }[] };
const nav: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about", children: [{ label: "About Us", to: "/about" }, { label: "Our Team", to: "/team" }] },
  { label: "Services", to: "/services" },
  { label: "Portfolio", to: "/portfolio", children: [{ label: "All Projects", to: "/portfolio" }, { label: "Featured Project", to: "/portfolio/retail-turnaround" }] },
  { label: "News", to: "/news", children: [{ label: "Latest News", to: "/news" }, { label: "Company News", to: "/news/new-austin-office" }] },
  { label: "Blog", to: "/blog", children: [{ label: "All Articles", to: "/blog" }, { label: "Latest Article", to: "/blog/cash-flow-tips" }] },
  { label: "Contact", to: "/contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="bg-primary text-primary-foreground text-sm">
        <div className="mx-auto max-w-6xl px-4 py-2 flex flex-wrap gap-4 justify-between">
          <div className="flex gap-5 flex-wrap">
            <span className="flex items-center gap-1"><Phone size={14} />{PHONE}</span>
            <span className="flex items-center gap-1"><Mail size={14} />{EMAIL}</span>
            <span className="flex items-center gap-1"><MapPin size={14} />{ADDRESS}</span>
          </div>
          <div className="flex gap-3">{socials.map((s) => <a key={s} href="#" className="hover:text-accent">{s}</a>)}</div>
        </div>
      </div>
      <header className="sticky top-0 z-30 bg-background/95 backdrop-blur border-b">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-primary">Bloom<span className="text-accent">ex</span></Link>
          <nav className="hidden md:flex gap-6 text-sm font-medium">
            {nav.map((n) => (
              <div key={n.label} className="relative group">
                <Link to={n.to} className="flex items-center gap-1 py-2 hover:text-primary" activeOptions={{ exact: n.to === "/" }} activeProps={{ className: "text-primary font-semibold" }}>
                  {n.label}{n.children && <ChevronDown size={14} />}
                </Link>
                {n.children && (
                  <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition absolute left-0 top-full min-w-48 rounded-md border bg-popover shadow-lg py-2">
                    {n.children.map((c) => (
                      <Link key={c.label} to={c.to} className="block px-4 py-2 hover:bg-secondary hover:text-primary">{c.label}</Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/contact" className="hidden sm:inline-block rounded bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground">Get a Quote</Link>
            <button className="md:hidden" aria-label="Menu" onClick={() => setOpen(!open)}><Menu /></button>
          </div>
        </div>
        {open && (
          <div className="md:hidden border-t px-4 py-2">
            {nav.map((n) => (
              <div key={n.label} className="py-1">
                <Link to={n.to} onClick={() => setOpen(false)} className="font-medium">{n.label}</Link>
                {n.children?.map((c) => (
                  <Link key={c.label} to={c.to} onClick={() => setOpen(false)} className="block pl-4 py-1 text-sm text-muted-foreground">{c.label}</Link>
                ))}
              </div>
            ))}
          </div>
        )}
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-4 py-14 grid md:grid-cols-4 gap-10">
        <div>
          <div className="text-2xl font-bold">Bloom<span className="text-accent">ex</span></div>
          <p className="mt-3 opacity-80">Finance, consulting and accounting for ambitious businesses.</p>
          <p className="mt-4 text-xs uppercase tracking-[0.2em] text-accent/90">Designed by UncleT Media</p>
        </div>
        <div className="space-y-2"><h4 className="font-semibold text-accent">Explore</h4>
          {([["Portfolio", "/portfolio"], ["News", "/news"], ["Blog", "/blog"], ["Contact", "/contact"]] as const).map(([l, t]) => <Link key={t} to={t} className="block hover:text-accent">{l}</Link>)}
        </div>
        <div className="space-y-2"><h4 className="font-semibold text-accent">Contact</h4><p>{PHONE}</p><p>{EMAIL}</p><p>{ADDRESS}</p></div>
        <div><h4 className="font-semibold text-accent">Follow Us</h4>
          <div className="mt-2 flex gap-3 flex-wrap">{socials.map((s) => <a key={s} href="#" className="hover:text-accent">{s}</a>)}</div>
          <a href="#" className="mt-4 inline-flex items-center gap-2 rounded border border-primary-foreground/40 p-3"><QrCode size={48} /><span className="text-sm">Scan to connect</span></a>
        </div>
      </div>
      <div className="border-t border-primary-foreground/20 py-4 text-center text-sm opacity-70">
        © 2026 Bloomex Accounting. All rights reserved. <span className="text-accent">Website by UncleT Media</span>
      </div>
    </footer>
  );
}

export function PageBanner({ title, crumb }: { title: string; crumb: string }) {
  return (
    <section className="bg-primary text-primary-foreground py-16 text-center">
      <h1 className="text-4xl md:text-5xl font-bold">{title}</h1>
      <p className="mt-3 opacity-80"><Link to="/" className="hover:text-accent">Home</Link> / <span className="text-accent">{crumb}</span></p>
    </section>
  );
}
