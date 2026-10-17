import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, MapPin, TrendingUp, Shield, PieChart, Briefcase, Calculator, Users, QrCode } from "lucide-react";
import hero from "@/assets/hero.jpg";
import about from "@/assets/about.jpg";
import city from "@/assets/city.jpg";
import team from "@/assets/team.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bloomex — Finance, Consulting & Accounting" },
      { name: "description", content: "Bloomex helps businesses in Austin, TX grow with financial planning, consulting and accounting." },
      { property: "og:title", content: "Bloomex — Finance, Consulting & Accounting" },
      { property: "og:description", content: "Financial planning, consulting and accounting for growing businesses." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const PHONE = "555 5555 5555";
const EMAIL = "info@ourexample.com";
const ADDRESS = "Austin, TX";

const services = [
  { icon: TrendingUp, t: "Financial Planning", d: "Clear roadmaps for cash flow, growth and long-term goals." },
  { icon: Shield, t: "Risk Management", d: "Spot weak points early and protect what you've built." },
  { icon: PieChart, t: "Investment Advice", d: "Balanced portfolios matched to your appetite for risk." },
  { icon: Briefcase, t: "Business Consulting", d: "Practical strategy for operations, pricing and expansion." },
  { icon: Calculator, t: "Accounting & Tax", d: "Bookkeeping, reporting and tax filings handled on time." },
  { icon: Users, t: "Payroll Services", d: "Accurate, compliant payroll so your team is paid right." },
];
const gallery = [hero, about, city, team, about, hero];
const socials = ["Facebook", "Twitter", "LinkedIn", "Instagram"];

function Index() {
  return (
    <div className="bg-background text-foreground">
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

      <header className="sticky top-0 z-20 bg-background/95 backdrop-blur border-b">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <a href="#" className="text-2xl font-bold text-primary">Bloom<span className="text-accent">ex</span></a>
          <nav className="hidden md:flex gap-6 text-sm font-medium">
            {["Home", "About", "Services", "Projects", "Team", "Contact"].map((n) => (
              <a key={n} href={`#${n.toLowerCase()}`} className="hover:text-primary">{n}</a>
            ))}
          </nav>
          <a href="#contact" className="rounded bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground">Get a Quote</a>
        </div>
      </header>

      <section id="home" className="relative h-[80vh] min-h-[500px]">
        <img src={hero} alt="Bloomex advisors meeting" width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative mx-auto max-w-6xl px-4 h-full flex flex-col justify-center text-primary-foreground">
          <p className="uppercase tracking-widest text-accent font-semibold">Finance · Consulting · Accounting</p>
          <h1 className="mt-4 text-4xl md:text-6xl font-bold max-w-3xl">Smart financial guidance for businesses ready to grow</h1>
          <p className="mt-6 max-w-xl text-lg opacity-90">Bloomex partners with owners and leaders to turn numbers into confident decisions.</p>
          <div className="mt-8 flex gap-4">
            <a href="#services" className="rounded bg-accent px-6 py-3 font-semibold text-accent-foreground">Our Services</a>
            <a href="#contact" className="rounded border border-primary-foreground px-6 py-3 font-semibold">Contact Us</a>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-4 py-20 grid md:grid-cols-2 gap-12 items-center">
        <img src={about} alt="Accountant at work" loading="lazy" width={1024} height={1024} className="rounded-lg shadow-lg" />
        <div>
          <p className="text-accent font-semibold uppercase tracking-wider">About Bloomex</p>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold text-primary">Over 20 years helping companies thrive</h2>
          <p className="mt-4 text-muted-foreground">We bring together accountants, analysts and consultants under one roof, so you get joined-up advice instead of scattered opinions.</p>
          <ul className="mt-6 space-y-2">
            {["Certified, experienced advisors", "Transparent, fixed pricing", "Dedicated account manager"].map((i) => (
              <li key={i} className="flex gap-2"><span className="text-accent">✔</span>{i}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-4 py-14 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[["1,250+", "Happy Clients"], ["98%", "Success Rate"], ["45", "Expert Advisors"], ["20+", "Years Experience"]].map(([n, l]) => (
            <div key={l}><div className="text-4xl font-bold text-accent">{n}</div><div className="mt-1 opacity-90">{l}</div></div>
          ))}
        </div>
      </section>

      <section id="services" className="mx-auto max-w-6xl px-4 py-20">
        <div className="text-center"><p className="text-accent font-semibold uppercase tracking-wider">What We Do</p><h2 className="mt-2 text-3xl md:text-4xl font-bold text-primary">Our Services</h2></div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ icon: I, t, d }) => (
            <div key={t} className="rounded-lg border p-8 hover:shadow-lg transition">
              <I className="text-accent" size={36} />
              <h3 className="mt-4 text-xl font-semibold text-primary">{t}</h3>
              <p className="mt-2 text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="bg-secondary py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center"><p className="text-accent font-semibold uppercase tracking-wider">Case Studies</p><h2 className="mt-2 text-3xl md:text-4xl font-bold text-primary">Recent Projects</h2></div>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-4">
            {gallery.map((g, i) => (
              <div key={i} className="group relative overflow-hidden rounded-lg aspect-[4/3]">
                <img src={g} alt={`Project ${i + 1}`} loading="lazy" className="h-full w-full object-cover group-hover:scale-110 transition duration-500" />
                <div className="absolute inset-0 bg-primary/70 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-primary-foreground font-semibold">Project {i + 1}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="team" className="mx-auto max-w-6xl px-4 py-20">
        <div className="text-center"><p className="text-accent font-semibold uppercase tracking-wider">Our Experts</p><h2 className="mt-2 text-3xl md:text-4xl font-bold text-primary">Meet the Team</h2></div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[["Sarah Collins", "Managing Partner"], ["James Carter", "Senior Accountant"], ["Linda Moore", "Tax Advisor"], ["David Brooks", "Investment Analyst"]].map(([n, r]) => (
            <div key={n} className="text-center">
              <img src={team} alt={n} loading="lazy" width={816} height={816} className="rounded-lg aspect-square object-cover" />
              <h3 className="mt-4 font-semibold text-primary">{n}</h3><p className="text-sm text-muted-foreground">{r}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative py-20">
        <img src={city} alt="Austin skyline" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-primary/80" />
        <div className="relative mx-auto max-w-3xl px-4 text-center text-primary-foreground">
          <p className="text-xl md:text-2xl italic">"Bloomex reorganised our finances in three months. We finally understand our numbers and our margins have never been better."</p>
          <p className="mt-6 font-semibold text-accent">— Michael Reyes, CEO</p>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-4 py-20 grid md:grid-cols-2 gap-12">
        <div>
          <p className="text-accent font-semibold uppercase tracking-wider">Get in Touch</p>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold text-primary">Request a free consultation</h2>
          <div className="mt-6 space-y-3">
            <p className="flex gap-2"><Phone className="text-accent" />{PHONE}</p>
            <p className="flex gap-2"><Mail className="text-accent" />{EMAIL}</p>
            <p className="flex gap-2"><MapPin className="text-accent" />{ADDRESS}</p>
          </div>
        </div>
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <input className="w-full rounded border px-4 py-3" placeholder="Your name" />
          <input className="w-full rounded border px-4 py-3" placeholder="Your email" />
          <textarea className="w-full rounded border px-4 py-3 h-32" placeholder="Message" />
          <button className="rounded bg-primary px-6 py-3 font-semibold text-primary-foreground">Send Message</button>
        </form>
      </section>

      <footer className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-4 py-14 grid md:grid-cols-3 gap-10">
          <div><div className="text-2xl font-bold">Bloom<span className="text-accent">ex</span></div><p className="mt-3 opacity-80">Finance, consulting and accounting for ambitious businesses.</p></div>
          <div className="space-y-2"><h4 className="font-semibold text-accent">Contact</h4><p>{PHONE}</p><p>{EMAIL}</p><p>{ADDRESS}</p></div>
          <div><h4 className="font-semibold text-accent">Follow Us</h4>
            <div className="mt-2 flex gap-3 flex-wrap">{socials.map((s) => <a key={s} href="#" className="hover:text-accent">{s}</a>)}</div>
            <a href="#" className="mt-4 inline-flex items-center gap-2 rounded border border-primary-foreground/40 p-3"><QrCode size={48} /><span className="text-sm">Scan to connect</span></a>
          </div>
        </div>
        <div className="border-t border-primary-foreground/20 py-4 text-center text-sm opacity-70">© 2026 Bloomex. All rights reserved.</div>
      </footer>
    </div>
  );
}
