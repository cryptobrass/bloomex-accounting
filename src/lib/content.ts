import hero from "@/assets/hero.jpg";
import about from "@/assets/about.jpg";
import city from "@/assets/city.jpg";
import team from "@/assets/team.jpg";

export const PHONE = "555 5555 5555";
export const EMAIL = "info@ourexample.com";
export const ADDRESS = "Austin, TX";
export const socials = ["Facebook", "Twitter", "LinkedIn", "Instagram"];
export const images = { hero, about, city, team };

export type Item = { id: string; title: string; category: string; date: string; image: string; excerpt: string; body: string };

export const projects: Item[] = [
  { id: "retail-turnaround", title: "Retail Chain Turnaround", category: "Consulting", date: "Mar 2026", image: hero, excerpt: "Restructured costs for a 12-store retailer.", body: "We reviewed every cost line, renegotiated supplier terms and rebuilt the budget. Margins rose 9 points within a year." },
  { id: "startup-funding", title: "Startup Funding Readiness", category: "Finance", date: "Jan 2026", image: about, excerpt: "Prepared a tech startup for its Series A.", body: "We built a clean financial model, audited the books and coached the founders through investor due diligence." },
  { id: "tax-optimisation", title: "Tax Optimisation Program", category: "Accounting", date: "Nov 2025", image: city, excerpt: "Cut tax exposure for a family business.", body: "A full review of entity structure and deductions saved the client a significant amount over three years." },
  { id: "payroll-migration", title: "Payroll System Migration", category: "Accounting", date: "Sep 2025", image: team, excerpt: "Moved 300 employees to a new payroll platform.", body: "We planned, tested and ran the migration with zero missed pay runs." },
  { id: "investment-review", title: "Portfolio Investment Review", category: "Finance", date: "Jul 2025", image: about, excerpt: "Rebalanced a foundation's investment portfolio.", body: "We reduced risk concentration and aligned the portfolio with the foundation's long-term mission." },
  { id: "expansion-plan", title: "Regional Expansion Plan", category: "Consulting", date: "May 2025", image: hero, excerpt: "Mapped a growth plan into three new states.", body: "Market sizing, financing options and a phased rollout gave leadership a clear path forward." },
];

export const news: Item[] = [
  { id: "new-austin-office", title: "Bloomex Opens New Austin Office", category: "Company", date: "Oct 2, 2026", image: city, excerpt: "Our bigger home in Austin, TX is now open to clients.", body: "The new office gives us room for our growing team and dedicated meeting spaces for client workshops." },
  { id: "award-2026", title: "Bloomex Named Top Advisory Firm", category: "Awards", date: "Aug 18, 2026", image: hero, excerpt: "Recognised for client satisfaction for the third year.", body: "We're proud of our team and grateful to the clients who trust us with their finances." },
  { id: "new-partner", title: "Welcoming Our New Managing Partner", category: "People", date: "Jun 5, 2026", image: team, excerpt: "Sarah Collins joins to lead our advisory practice.", body: "Sarah brings 18 years of experience in corporate finance and strategy." },
];

export const posts: Item[] = [
  { id: "cash-flow-tips", title: "7 Cash Flow Tips for Small Businesses", category: "Finance", date: "Oct 10, 2026", image: about, excerpt: "Simple habits that keep money moving in the right direction.", body: "Invoice promptly, review payment terms, forecast monthly and keep a cash reserve. Small changes add up quickly." },
  { id: "year-end-tax", title: "Your Year-End Tax Checklist", category: "Tax", date: "Sep 22, 2026", image: city, excerpt: "What to review before the year closes.", body: "Check deductions, retirement contributions, equipment purchases and payroll records before December." },
  { id: "when-to-hire-cfo", title: "When Should You Hire a CFO?", category: "Consulting", date: "Aug 30, 2026", image: hero, excerpt: "Signs your business needs senior financial leadership.", body: "If you're raising capital, expanding fast or struggling with reporting, a part-time CFO may be the answer." },
  { id: "budgeting-basics", title: "Budgeting Basics That Actually Work", category: "Finance", date: "Jul 14, 2026", image: team, excerpt: "A practical approach to building a budget you'll use.", body: "Start from real numbers, set a few clear targets and review monthly. Keep it simple enough to stick to." },
];
