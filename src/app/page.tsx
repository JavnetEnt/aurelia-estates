import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ConstructionHero from "@/components/ConstructionHero";
import PropertyMarqueeAndStats from "@/components/PropertyMarqueeAndStats";
import ExclusiveListingsModal from "@/components/ExclusiveListingsModal";
import ScrollReveal from "@/components/ScrollReveal";
import Footer from "@/components/Footer";

const PAGE_CARDS = [
  {
    title: "Developments & Plots",
    description: "Browse verified serviced plots, smart duplexes, and waterfront villas.",
    href: "/developments",
    cta: "View Developments",
    direction: "left" as const,
  },
  {
    title: "Land Banking & Floorplans",
    description: "Explore early-stage land appreciation and ground/upper room layouts.",
    href: "/land-banking",
    cta: "Explore Land & Plans",
    direction: "right" as const,
  },
  {
    title: "ROI Equity Simulator",
    description: "Model plot purchase, construction cost, and completed property uplift.",
    href: "/roi-simulator",
    cta: "Open ROI Simulator",
    direction: "left" as const,
  },
  {
    title: "Contact & Site Tours",
    description: "Schedule a private inspection or speak directly with our advisory desk.",
    href: "/contact",
    cta: "Contact Us",
    direction: "right" as const,
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-neutral-950 text-white selection:bg-amber-400 selection:text-neutral-950">
      <ExclusiveListingsModal />
      <ConstructionHero />

      <PropertyMarqueeAndStats />

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-24 overflow-hidden">
        <ScrollReveal direction="left" className="mb-12">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-amber-400 block mb-2">
            Dedicated Sections
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            Explore Every Pillar of Aurelia Estates
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PAGE_CARDS.map((card, idx) => (
            <ScrollReveal key={card.href} direction={card.direction} delayMs={idx * 70}>
              <Link
                href={card.href}
                className="group h-full rounded-3xl bg-neutral-900/75 border border-white/10 hover:border-amber-400/50 p-7 flex flex-col justify-between transition"
              >
                <div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-amber-400 transition">
                    {card.title}
                  </h3>
                  <p className="text-sm text-neutral-300 mt-2 leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
                  {card.cta} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
