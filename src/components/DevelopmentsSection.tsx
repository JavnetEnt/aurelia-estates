"use client";

import React, { useState } from "react";
import { MapPin, Maximize2, BedDouble, Bath, ArrowUpRight, X, CheckCircle2 } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

type Category = "All" | "Duplexes" | "Land Plots" | "Villas";

interface Property {
  id: string;
  title: string;
  location: string;
  category: Exclude<Category, "All">;
  price: string;
  size: string;
  beds?: number;
  baths?: number;
  titleDoc: string;
  summary: string;
  imageSrc: string;
  accent: string;
  features: string[];
}

const PROPERTIES: Property[] = [
  {
    id: "aurelia-court-duplex",
    title: "The Aurelia 5-Bed Smart Duplex",
    location: "Lekki Phase 1 Extension",
    category: "Duplexes",
    price: "$450,000",
    size: "650 SQM Plot • 520 SQM Built",
    beds: 5,
    baths: 6,
    titleDoc: "Governor's Consent & C of O",
    summary:
      "Double-height atrium, cantilevered master terrace, private pool deck, and automated smart-home lighting.",
    imageSrc: "/properties/duplex-aurelia.jpg",
    accent: "from-amber-500/25 to-orange-950/40",
    features: ["Private Swimming Pool", "2-Room BQ", "Automated Gate & CCTV", "Solar Hybrid Ready"],
  },
  {
    id: "sovereign-prime-plot",
    title: "Sovereign Dry Serviced Plot",
    location: "Monastery Road Corridor",
    category: "Land Plots",
    price: "$120,000",
    size: "650 SQM Full Plot",
    titleDoc: "Certificate of Occupancy (C of O)",
    summary:
      "Instant physical allocation on firm dry terrain with paved estate spine roads, perimeter fencing, and drainage.",
    imageSrc: "/properties/plot-sovereign.jpg",
    accent: "from-emerald-500/20 to-neutral-900/60",
    features: ["Immediate Allocation", "Interlocked Roads", "24/7 Estate Security", "Build-On-Purchase"],
  },
  {
    id: "crestview-waterfront-villa",
    title: "Crestview Lagoon Villa",
    location: "Banana Island Annex",
    category: "Villas",
    price: "$780,000",
    size: "900 SQM Waterfront • 680 SQM Built",
    beds: 6,
    baths: 7,
    titleDoc: "C of O + Deed of Assignment",
    summary:
      "Expansive glass facades overlooking calm water frontage, cinema lounge, chef kitchen, and lap pool.",
    imageSrc: "/properties/villa-crestview.jpg",
    accent: "from-sky-500/20 to-indigo-950/50",
    features: ["Waterfront Jetty Access", "Private Cinema", "Elevator Shaft Ready", "Concierge Security"],
  },
  {
    id: "veridian-semi-detached",
    title: "Veridian Contemporary Duplex",
    location: "Ibadan GRA Extension",
    category: "Duplexes",
    price: "$285,000",
    size: "500 SQM Plot • 410 SQM Built",
    beds: 4,
    baths: 5,
    titleDoc: "Approved Building Plan & C of O",
    summary:
      "Warm stone cladding, landscaped front court, spacious family lounge, and cross-ventilated en-suite bedrooms.",
    imageSrc: "/properties/duplex-veridian.jpg",
    accent: "from-amber-400/20 to-stone-900/60",
    features: ["Landscaped Courtyard", "Fitted Kitchen Island", "Dedicated Parking (4 Cars)", "Borehole & Water Treatment"],
  },
];

export default function DevelopmentsSection() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [activeProperty, setActiveProperty] = useState<Property | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const filtered =
    selectedCategory === "All"
      ? PROPERTIES
      : PROPERTIES.filter((p) => p.category === selectedCategory);

  return (
    <section id="developments" className="max-w-7xl mx-auto px-6 lg:px-10 py-24 overflow-hidden">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <ScrollReveal direction="left">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-amber-400 block mb-2">
            Curated Portfolio
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            Signature Duplexes & Plots
          </h2>
          <p className="text-neutral-400 mt-3 max-w-xl text-sm md:text-base">
            Explore verified land parcels and architectural duplexes engineered for long-term equity and rental yield.
          </p>
        </ScrollReveal>

        <ScrollReveal direction="right" className="flex flex-wrap gap-2">
          {(["All", "Duplexes", "Land Plots", "Villas"] as Category[]).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider border transition cursor-pointer ${
                  active
                    ? "bg-amber-400 text-neutral-950 border-amber-400"
                    : "bg-neutral-900/80 text-neutral-300 border-white/10 hover:border-white/30"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </ScrollReveal>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filtered.map((item, idx) => {
          const showPhoto = !brokenImages[item.id];
          return (
            <ScrollReveal
              key={item.id}
              direction={idx % 2 === 0 ? "left" : "right"}
              delayMs={idx * 80}
            >
              <div className="group rounded-3xl bg-neutral-900/70 border border-white/10 hover:border-amber-400/50 overflow-hidden transition-all duration-300 flex flex-col justify-between h-full">
                <div>
                  <div
                    className={`relative h-64 p-6 bg-gradient-to-br ${item.accent} border-b border-white/10 flex flex-col justify-between overflow-hidden`}
                  >
                    {showPhoto && (
                      <img
                        src={item.imageSrc}
                        alt={item.title}
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/30 pointer-events-none" />

                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[11px] font-semibold uppercase tracking-wider text-amber-300 border border-white/10">
                        {item.category}
                      </span>
                      <span className="text-xs font-mono text-neutral-200 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full">
                        {item.titleDoc}
                      </span>
                    </div>

                    <div className="relative z-10">
                      <p className="text-xs text-neutral-200 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-amber-400" /> {item.location}
                      </p>
                      <h3 className="text-2xl font-bold text-white mt-1">{item.title}</h3>
                    </div>
                  </div>

                  <div className="p-6">
                    <p className="text-sm text-neutral-300 leading-relaxed">{item.summary}</p>

                    <div className="flex flex-wrap items-center gap-4 mt-5 pt-5 border-t border-white/10 text-xs text-neutral-300">
                      <span className="flex items-center gap-1.5">
                        <Maximize2 className="w-3.5 h-3.5 text-amber-400" /> {item.size}
                      </span>
                      {item.beds && (
                        <span className="flex items-center gap-1.5">
                          <BedDouble className="w-3.5 h-3.5 text-amber-400" /> {item.beds} Beds
                        </span>
                      )}
                      {item.baths && (
                        <span className="flex items-center gap-1.5">
                          <Bath className="w-3.5 h-3.5 text-amber-400" /> {item.baths} Baths
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 flex items-center justify-between gap-4">
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-neutral-400 block">
                      Asking Price
                    </span>
                    <span className="text-2xl font-bold text-amber-400">{item.price}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveProperty(item)}
                    className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-amber-400 hover:text-neutral-950 text-xs font-semibold uppercase tracking-wider transition flex items-center gap-1.5 cursor-pointer"
                  >
                    Inspect Specs <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>

      {activeProperty && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="max-w-lg w-full rounded-3xl bg-neutral-900 border border-white/15 overflow-hidden relative">
            {!brokenImages[activeProperty.id] && (
              <div className="h-48 w-full relative">
                <img
                  src={activeProperty.imageSrc}
                  alt={activeProperty.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 to-transparent" />
              </div>
            )}

            <div className="p-6 md:p-8 relative">
              <button
                type="button"
                onClick={() => setActiveProperty(null)}
                aria-label="Close modal"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center absolute top-5 right-5 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <span className="text-xs font-mono uppercase tracking-widest text-amber-400">
                {activeProperty.category} • {activeProperty.location}
              </span>
              <h3 className="text-2xl font-bold mt-1">{activeProperty.title}</h3>
              <p className="text-xl font-bold text-amber-400 mt-2">{activeProperty.price}</p>
              <p className="text-sm text-neutral-300 mt-4">{activeProperty.summary}</p>

              <div className="mt-6">
                <p className="text-xs uppercase tracking-wider text-neutral-400 mb-3">
                  Included Specifications & Title
                </p>
                <ul className="space-y-2.5">
                  {activeProperty.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2.5 text-sm text-neutral-200">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveProperty(null)}
                  className="px-4 py-2.5 rounded-xl bg-white/10 text-xs font-semibold cursor-pointer"
                >
                  Close
                </button>
                <a
                  href="/contact"
                  className="px-5 py-2.5 rounded-xl bg-amber-400 text-neutral-950 text-xs font-bold uppercase tracking-wider"
                >
                  Schedule Tour
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
