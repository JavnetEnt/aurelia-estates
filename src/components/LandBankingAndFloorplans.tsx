"use client";

import React, { useState } from "react";
import { ShieldCheck, Layers, Ruler, Sparkles } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const FLOORPLANS = {
  ground: {
    label: "Ground Floor • 260 SQM",
    rooms: [
      { name: "Double-Height Living & Lounge", dim: "8.4m × 6.2m", note: "Floor-to-ceiling sliding glass to pool deck" },
      { name: "Show & Wet Kitchen + Pantry", dim: "5.5m × 4.4m", note: "Central island, quartz tops & utility door" },
      { name: "Guest Suite (En-Suite)", dim: "4.8m × 4.2m", note: "Private garden view & walk-in wardrobe" },
      { name: "Poolside Patio & Carport", dim: "12.0m × 5.0m", note: "Covered entry + space for 3–4 vehicles" },
    ],
  },
  upper: {
    label: "Upper Suite • 260 SQM",
    rooms: [
      { name: "Master Sanctuary Suite", dim: "7.2m × 5.6m", note: "Private balcony, dual vanity & freestanding tub" },
      { name: "3 En-Suite Family Bedrooms", dim: "4.6m × 4.0m ea", note: "Built-in closets & acoustic glazing" },
      { name: "Upper Family Lounge & Study", dim: "5.8m × 4.1m", note: "Quiet media/work zone overlooking atrium" },
      { name: "Cantilevered Sky Terrace", dim: "6.5m × 2.8m", note: "Sunset view over lawn & swimming pool" },
    ],
  },
};

export default function LandBankingAndFloorplans() {
  const [level, setLevel] = useState<"ground" | "upper">("ground");
  const currentPlan = FLOORPLANS[level];

  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-10 py-24 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
        {/* LEFT COLUMN: SLIDES IN FROM LEFT */}
        <ScrollReveal direction="left" id="land-banking" className="h-full">
          <div className="h-full rounded-3xl bg-neutral-900/75 border border-white/10 p-7 md:p-9 flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-amber-400">
                <ShieldCheck className="w-4 h-4" /> Land Banking & Acquisition
              </span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mt-3">
                Acquire Prime Land Before Price Peaks
              </h2>
              <p className="text-neutral-300 text-sm md:text-base mt-3 leading-relaxed">
                Whether you buy bare land today to hold for appreciation or build step-by-step into a completed duplex, every plot comes with transparent documentation.
              </p>

              <div className="mt-7 space-y-4">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <p className="font-semibold text-sm text-white">01. Verified Title & Survey</p>
                  <p className="text-xs text-neutral-400 mt-1">
                    Charted survey plans and verified C of O / Governor&apos;s Consent records.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <p className="font-semibold text-sm text-white">02. Flexible Milestone Payments</p>
                  <p className="text-xs text-neutral-400 mt-1">
                    Outright purchase discounts or structured 6- to 18-month installment schedules.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <p className="font-semibold text-sm text-white">03. Turnkey Build Option</p>
                  <p className="text-xs text-neutral-400 mt-1">
                    Transition smoothly from plot owner to completed duplex owner with our site team.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-xs text-neutral-400">
              <span>Avg. Corridor Appreciation</span>
              <span className="text-base font-bold text-amber-400">+28% – 42% / yr</span>
            </div>
          </div>
        </ScrollReveal>

        {/* RIGHT COLUMN: SLIDES IN FROM RIGHT */}
        <ScrollReveal direction="right" id="floorplans" delayMs={100} className="h-full">
          <div className="h-full rounded-3xl bg-neutral-900/75 border border-white/10 p-7 md:p-9 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-amber-400">
                  <Layers className="w-4 h-4" /> Architectural Layout
                </span>

                <div className="flex rounded-xl bg-neutral-950 p-1 border border-white/10">
                  <button
                    type="button"
                    onClick={() => setLevel("ground")}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                      level === "ground"
                        ? "bg-amber-400 text-neutral-950"
                        : "text-neutral-300 hover:text-white"
                    }`}
                  >
                    Ground Floor
                  </button>
                  <button
                    type="button"
                    onClick={() => setLevel("upper")}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                      level === "upper"
                        ? "bg-amber-400 text-neutral-950"
                        : "text-neutral-300 hover:text-white"
                    }`}
                  >
                    Upper Floor
                  </button>
                </div>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold mt-4">{currentPlan.label}</h3>
              <p className="text-xs text-neutral-400 mt-1 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                Designed for natural cross-ventilation, double-volume light & privacy
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {currentPlan.rooms.map((room) => (
                  <div
                    key={room.name}
                    className="p-4 rounded-2xl bg-neutral-950/80 border border-white/10 hover:border-amber-400/40 transition"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-sm text-white">{room.name}</span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-amber-400 mt-1.5">
                      <Ruler className="w-3 h-3" /> {room.dim}
                    </span>
                    <p className="text-xs text-neutral-400 mt-2 leading-relaxed">{room.note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-xs text-neutral-300">
              <span>Ceiling Clear Height</span>
              <span className="font-semibold text-white">3.4m Standard • 6.2m Atrium</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
