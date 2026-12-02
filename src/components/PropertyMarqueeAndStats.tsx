"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, RotateCw } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

interface FeaturedCard {
  id: string;
  title: string;
  description: string;
  priceUsd: string;
  priceNgn: string;
  imageSrc: string;
  fallbackGradient: string;
}

const FEATURED_MARQUEE: FeaturedCard[] = [
  {
    id: "aurelia-duplex",
    title: "The Aurelia 5-Bed Duplex",
    description:
      "Contemporary 5-bed smart duplex, private pool deck, panoramic terrace, and unmatched estate privacy.",
    priceUsd: "$450,000",
    priceNgn: "₦695M",
    imageSrc: "/frames/ezgif-frame-048.jpg",
    fallbackGradient: "from-amber-900/60 via-neutral-900 to-neutral-950",
  },
  {
    id: "4-bourdillon-heights",
    title: "4 Bourdillon Residences",
    description:
      "Ikoyi 4-bed luxury apartment, panoramic skyline views, world-class amenities, and private concierge.",
    priceUsd: "$620,000",
    priceNgn: "₦950M",
    imageSrc: "/properties/duplex-aurelia.jpg",
    fallbackGradient: "from-slate-800 via-neutral-900 to-neutral-950",
  },
  {
    id: "azuri-towers",
    title: "Azuri Waterfront Towers",
    description:
      "Luxury residences, commercial space, and premium waterfront lifestyle across the Lekki-Ikoyi corridor.",
    priceUsd: "$540,000",
    priceNgn: "₦830M",
    imageSrc: "/properties/villa-crestview.jpg",
    fallbackGradient: "from-cyan-950 via-neutral-900 to-neutral-950",
  },
  {
    id: "the-belmonte",
    title: "The Belmonte Villa",
    description:
      "Signature residence with infinity lap pool, private spa, and lush landscaped gardens.",
    priceUsd: "$780,000",
    priceNgn: "₦1.2B",
    imageSrc: "/properties/duplex-veridian.jpg",
    fallbackGradient: "from-emerald-950 via-neutral-900 to-neutral-950",
  },
  {
    id: "sovereign-plots",
    title: "Sovereign Serviced Plots",
    description:
      "Instant physical allocation on firm dry terrain with paved estate roads and C of O title.",
    priceUsd: "$120,000",
    priceNgn: "₦185M",
    imageSrc: "/frames/ezgif-frame-001.jpg",
    fallbackGradient: "from-orange-950 via-neutral-900 to-neutral-950",
  },
];

const INTERIOR_SLIDES = [
  {
    id: "int-1",
    label: "Double-Height Living Lounge",
    tag: "01 / 06",
    imageSrc: "/properties/interior-1.jpg",
    gradient: "from-stone-800 to-neutral-950",
  },
  {
    id: "int-2",
    label: "LED Cove Ceiling & Dining",
    tag: "02 / 06",
    imageSrc: "/properties/interior-2.jpg",
    gradient: "from-amber-950/70 to-neutral-950",
  },
  {
    id: "int-3",
    label: "Marble Island Show Kitchen",
    tag: "03 / 06",
    imageSrc: "/properties/interior-3.jpg",
    gradient: "from-zinc-800 to-neutral-950",
  },
  {
    id: "int-4",
    label: "Master Sanctuary Suite",
    tag: "04 / 06",
    imageSrc: "/properties/interior-4.jpg",
    gradient: "from-slate-800 to-neutral-950",
  },
  {
    id: "int-5",
    label: "Cantilevered Pool Terrace",
    tag: "05 / 06",
    imageSrc: "/frames/ezgif-frame-048.jpg",
    gradient: "from-sky-950/70 to-neutral-950",
  },
  {
    id: "int-6",
    label: "Private Family Atrium",
    tag: "06 / 06",
    imageSrc: "/properties/interior-5.jpg",
    gradient: "from-neutral-800 to-neutral-950",
  },
];

function FullDuplexBlueprintSketch() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [animKey, setAnimKey] = useState(0);
  const [drawActive, setDrawActive] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawActive(true);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const replayDrawing = () => {
    setDrawActive(false);
    setAnimKey((k) => k + 1);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setDrawActive(true));
    });
  };

  return (
    <div
      ref={containerRef}
      key={animKey}
      className={`relative w-full max-w-[640px] select-none ${
        drawActive ? "blueprint-draw-active" : ""
      }`}
    >
      <div className="flex items-center justify-between mb-2 px-1">
        <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-amber-400/80">
          ELEVATION DWG • A-104 DUPLEX
        </span>
        <button
          type="button"
          onClick={replayDrawing}
          className="inline-flex items-center gap-1.5 text-[11px] font-mono text-neutral-400 hover:text-amber-400 transition cursor-pointer"
        >
          <RotateCw className="w-3 h-3" /> Replay Sketch
        </button>
      </div>

      <svg
        viewBox="0 0 640 380"
        className="w-full h-auto text-amber-300/45 overflow-visible"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Subtle Architectural Grid & Ground Datum */}
        <g stroke="rgba(255,255,255,0.08)" strokeWidth="0.7" strokeDasharray="4 4">
          <line x1="20" y1="335" x2="620" y2="335" className="blueprint-line" />
          <line x1="90" y1="30" x2="90" y2="355" className="blueprint-line" />
          <line x1="320" y1="30" x2="320" y2="355" className="blueprint-line" />
          <line x1="540" y1="30" x2="540" y2="355" className="blueprint-line" />
        </g>

        {/* Soft Architectural Shading Fills */}
        <polygon
          points="115,175 320,120 525,175 525,330 115,330"
          fill="rgba(251, 191, 36, 0.04)"
          stroke="none"
          className="blueprint-fill"
        />
        <polygon
          points="335,195 505,195 505,255 335,255"
          fill="rgba(251, 191, 36, 0.07)"
          stroke="none"
          className="blueprint-fill"
        />

        {/* Roof Parapet & Stepped Crown */}
        <polygon
          points="105,118 320,56 535,118 535,144 320,86 105,144"
          strokeWidth="1.6"
          className="blueprint-line"
        />
        <line x1="320" y1="56" x2="320" y2="86" strokeWidth="1.4" className="blueprint-line-short" />
        <line x1="105" y1="118" x2="105" y2="330" strokeWidth="1.5" className="blueprint-line" />
        <line x1="535" y1="118" x2="535" y2="330" strokeWidth="1.5" className="blueprint-line" />

        {/* Upper Floor Slab & Central Divider */}
        <line x1="115" y1="215" x2="525" y2="215" strokeWidth="1.5" className="blueprint-line" />
        <line x1="320" y1="86" x2="320" y2="330" strokeWidth="1.4" className="blueprint-line" />

        {/* Cantilevered Balcony & Railings (Upper Left & Right) */}
        <rect x="130" y="172" width="165" height="43" strokeWidth="1.3" className="blueprint-line" />
        <line x1="155" y1="172" x2="155" y2="215" strokeWidth="1" className="blueprint-line-short" />
        <line x1="185" y1="172" x2="185" y2="215" strokeWidth="1" className="blueprint-line-short" />
        <line x1="215" y1="172" x2="215" y2="215" strokeWidth="1" className="blueprint-line-short" />
        <line x1="245" y1="172" x2="245" y2="215" strokeWidth="1" className="blueprint-line-short" />
        <line x1="270" y1="172" x2="270" y2="215" strokeWidth="1" className="blueprint-line-short" />

        {/* Upper Curtain Glazing & Mullions (Right Wing) */}
        <rect x="345" y="128" width="160" height="72" strokeWidth="1.3" className="blueprint-line" />
        <line x1="385" y1="128" x2="385" y2="200" strokeWidth="1" className="blueprint-line-short" />
        <line x1="425" y1="128" x2="425" y2="200" strokeWidth="1" className="blueprint-line-short" />
        <line x1="465" y1="128" x2="465" y2="200" strokeWidth="1" className="blueprint-line-short" />
        <line x1="345" y1="164" x2="505" y2="164" strokeWidth="1" className="blueprint-line-short" />

        {/* Ground Floor Windows, Double Door & Portico */}
        <rect x="135" y="238" width="65" height="68" strokeWidth="1.3" className="blueprint-line" />
        <line x1="167" y1="238" x2="167" y2="306" strokeWidth="1" className="blueprint-line-short" />

        <rect x="220" y="232" width="76" height="98" strokeWidth="1.4" className="blueprint-line" />
        <line x1="258" y1="232" x2="258" y2="330" strokeWidth="1.1" className="blueprint-line-short" />

        <rect x="345" y="238" width="82" height="68" strokeWidth="1.3" className="blueprint-line" />
        <line x1="386" y1="238" x2="386" y2="306" strokeWidth="1" className="blueprint-line-short" />

        <rect x="445" y="238" width="58" height="68" strokeWidth="1.3" className="blueprint-line" />

        {/* Entry Steps & Courtyard Paving */}
        <line x1="210" y1="330" x2="306" y2="330" strokeWidth="1.5" className="blueprint-line-short" />
        <line x1="202" y1="338" x2="314" y2="338" strokeWidth="1.2" className="blueprint-line-short" />
        <line x1="194" y1="346" x2="322" y2="346" strokeWidth="1.2" className="blueprint-line-short" />

        {/* Decorative Architectural Trees / Palms on Flanks */}
        <line x1="65" y1="250" x2="65" y2="335" strokeWidth="1.3" className="blueprint-line-short" />
        <path d="M65,252 Q42,235 28,255 M65,252 Q88,235 102,255 M65,252 Q48,220 35,215 M65,252 Q82,220 95,215" strokeWidth="1.1" className="blueprint-line-short" />

        <line x1="578" y1="245" x2="578" y2="335" strokeWidth="1.3" className="blueprint-line-short" />
        <path d="M578,247 Q555,230 542,250 M578,247 Q600,230 614,250 M578,247 Q562,216 548,210 M578,247 Q595,216 608,210" strokeWidth="1.1" className="blueprint-line-short" />
      </svg>
    </div>
  );
}

export default function PropertyMarqueeAndStats() {
  const [currency, setCurrency] = useState<"NGN" | "USD">("NGN");
  const [broken, setBroken] = useState<Record<string, boolean>>({});

  const loopedProperties = [...FEATURED_MARQUEE, ...FEATURED_MARQUEE];
  const loopedInteriors = [...INTERIOR_SLIDES, ...INTERIOR_SLIDES];

  return (
    <section className="w-full bg-neutral-950 text-white py-24 overflow-hidden border-t border-white/10">
      {/* HEADER + CURRENCY SWITCHER */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <ScrollReveal direction="left">
          <div className="flex items-center gap-3 mb-2">
            <span className="w-8 h-0.5 bg-amber-400 inline-block" />
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-amber-400">
              Featured Properties
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            Browse Through Our Top Properties
          </h2>
        </ScrollReveal>

        <ScrollReveal direction="right" className="flex items-center gap-3">
          <div className="inline-flex rounded-full bg-neutral-900 border border-white/15 p-1">
            <button
              type="button"
              onClick={() => setCurrency("NGN")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                currency === "NGN"
                  ? "bg-amber-400 text-neutral-950"
                  : "text-neutral-300 hover:text-white"
              }`}
            >
              ₦ NGN
            </button>
            <button
              type="button"
              onClick={() => setCurrency("USD")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                currency === "USD"
                  ? "bg-amber-400 text-neutral-950"
                  : "text-neutral-300 hover:text-white"
              }`}
            >
              $ USD
            </button>
          </div>

          <Link
            href="/developments"
            className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 transition"
          >
            View All <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </ScrollReveal>
      </div>

      {/* 1. CONTINUOUS LEFT-SCROLLING FEATURED PROPERTY CARDS */}
      <div className="marquee-wrapper w-full overflow-hidden py-2">
        <div className="animate-marquee-left gap-6 px-3">
          {loopedProperties.map((item, idx) => {
            const key = `${item.id}-${idx}`;
            const hasImage = !broken[item.id];
            return (
              <Link
                key={key}
                href="/developments"
                className={`group relative w-[290px] sm:w-[340px] h-[430px] rounded-3xl overflow-hidden border border-white/15 hover:border-amber-400/60 shrink-0 bg-gradient-to-b ${item.fallbackGradient} transition-all duration-300`}
              >
                {hasImage && (
                  <img
                    src={item.imageSrc}
                    alt={item.title}
                    onError={() =>
                      setBroken((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/40 to-transparent" />

                <div className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-xs font-bold text-amber-300">
                  {currency === "NGN" ? item.priceNgn : item.priceUsd}
                </div>

                <div className="absolute bottom-0 inset-x-0 p-6 z-10">
                  <h3 className="text-xl font-bold text-white group-hover:text-amber-300 transition">
                    {item.title}
                  </h3>
                  <p className="text-xs text-neutral-300 mt-1.5 leading-relaxed line-clamp-3">
                    {item.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* 2. ANIMATED ARCHITECTURAL DUPLEX SKETCH + COMPANY STATEMENT + METRICS */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <FullDuplexBlueprintSketch />
          </div>

          <ScrollReveal direction="right" className="lg:col-span-6 lg:text-right">
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight leading-[1.18] text-white">
              A premium real estate company in Nigeria, committed to creating{" "}
              <span className="text-amber-400 font-normal">
                value through trusted property expertise.
              </span>
            </h3>
            <p className="text-neutral-400 text-sm md:text-base mt-5 max-w-2xl lg:ml-auto leading-relaxed">
              We connect buyers, investors, and developers to high-value real estate across Lagos and Ibadan. From serviced land plots to contemporary duplexes and off-plan opportunities, we deliver verified guidance backed by architectural precision.
            </p>
          </ScrollReveal>
        </div>

        {/* THREE BOLD METRICS */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16 pt-10 border-t border-white/10 text-left sm:text-center">
          <ScrollReveal direction="left" delayMs={0}>
            <p className="text-4xl md:text-6xl font-light tracking-tight text-amber-400">
              2018
            </p>
            <p className="text-xs uppercase tracking-widest text-neutral-400 mt-2">
              Founded
            </p>
          </ScrollReveal>

          <ScrollReveal direction="up" delayMs={100}>
            <p className="text-4xl md:text-6xl font-light tracking-tight text-white">
              $500M+
            </p>
            <p className="text-xs uppercase tracking-widest text-neutral-400 mt-2">
              Transaction Volume
            </p>
          </ScrollReveal>

          <ScrollReveal direction="right" delayMs={200}>
            <p className="text-4xl md:text-6xl font-light tracking-tight text-amber-400">
              2500+
            </p>
            <p className="text-xs uppercase tracking-widest text-neutral-400 mt-2">
              Units Closed
            </p>
          </ScrollReveal>
        </div>
      </div>

      {/* 3. CONTINUOUS LEFT-SCROLLING INTERIOR & FINISHES STRIP */}
      <div className="marquee-wrapper w-full overflow-hidden">
        <div className="animate-marquee-left-slow gap-4 px-2">
          {loopedInteriors.map((slide, idx) => {
            const hasImg = !broken[slide.id];
            return (
              <div
                key={`${slide.id}-${idx}`}
                className={`relative w-[240px] sm:w-[290px] h-[220px] rounded-2xl overflow-hidden border border-white/10 shrink-0 bg-gradient-to-br ${slide.gradient}`}
              >
                {hasImg && (
                  <img
                    src={slide.imageSrc}
                    alt={slide.label}
                    onError={() =>
                      setBroken((prev) => ({ ...prev, [slide.id]: true }))
                    }
                    className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
                <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-black/60 text-[10px] font-mono text-neutral-300">
                  {slide.tag}
                </span>
                <p className="absolute bottom-3 left-3.5 right-3.5 text-xs font-medium text-white truncate">
                  {slide.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
