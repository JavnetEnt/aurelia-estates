"use client";

import React, { useState } from "react";
import { Calculator, CalendarCheck, CheckCircle2 } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

export default function RoiAndInspectionSection() {
  const [landCost, setLandCost] = useState(120000);
  const [buildCost, setBuildCost] = useState(210000);
  const [exitValue, setExitValue] = useState(450000);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState("5-Bed Smart Duplex ($450k)");
  const [submitted, setSubmitted] = useState(false);

  const totalInvestment = landCost + buildCost;
  const projectedEquityGain = exitValue - totalInvestment;
  const roiPercent = totalInvestment > 0 ? Math.round((projectedEquityGain / totalInvestment) * 100) : 0;

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-10 py-24 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
        {/* LEFT: ROI SIMULATOR (SLIDES IN FROM LEFT) */}
        <ScrollReveal direction="left" id="calculator" className="h-full">
          <div className="h-full rounded-3xl bg-neutral-900/75 border border-white/10 p-7 md:p-9 flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-amber-400">
                <Calculator className="w-4 h-4" /> Investment Simulator
              </span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mt-3">
                Plot-to-Duplex Equity Estimator
              </h2>
              <p className="text-neutral-300 text-sm mt-2">
                Adjust land acquisition, construction budget, and completed market value.
              </p>

              <div className="mt-7 space-y-6">
                <div>
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-neutral-300 font-medium">Plot Acquisition Cost</span>
                    <span className="font-mono font-bold text-amber-400">
                      ${landCost.toLocaleString()}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={60000}
                    max={250000}
                    step={5000}
                    value={landCost}
                    onChange={(e) => setLandCost(Number(e.target.value))}
                    className="w-full accent-amber-400 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-neutral-300 font-medium">Duplex Build & Finishes</span>
                    <span className="font-mono font-bold text-amber-400">
                      ${buildCost.toLocaleString()}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={120000}
                    max={400000}
                    step={5000}
                    value={buildCost}
                    onChange={(e) => setBuildCost(Number(e.target.value))}
                    className="w-full accent-amber-400 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-neutral-300 font-medium">Projected Completed Value</span>
                    <span className="font-mono font-bold text-amber-400">
                      ${exitValue.toLocaleString()}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={250000}
                    max={850000}
                    step={10000}
                    value={exitValue}
                    onChange={(e) => setExitValue(Number(e.target.value))}
                    className="w-full accent-amber-400 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-3 gap-4">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-neutral-400 block">
                  Total Outlay
                </span>
                <span className="text-lg font-bold text-white">
                  ${totalInvestment.toLocaleString()}
                </span>
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-wider text-neutral-400 block">
                  Net Uplift
                </span>
                <span
                  className={`text-lg font-bold ${
                    projectedEquityGain >= 0 ? "text-emerald-400" : "text-rose-400"
                  }`}
                >
                  {projectedEquityGain >= 0 ? "+" : ""}${projectedEquityGain.toLocaleString()}
                </span>
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-wider text-neutral-400 block">
                  Est. ROI
                </span>
                <span className="text-lg font-bold text-amber-400">{roiPercent}%</span>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* RIGHT: SITE INSPECTION FORM (SLIDES IN FROM RIGHT) */}
        <ScrollReveal direction="right" id="inspection" delayMs={100} className="h-full">
          <div className="h-full rounded-3xl bg-neutral-900/75 border border-white/10 p-7 md:p-9 flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-amber-400">
                <CalendarCheck className="w-4 h-4" /> Private Walkthrough
              </span>
              <h3 className="text-3xl md:text-4xl font-bold tracking-tight mt-3">
                Book a Site Inspection
              </h3>
              <p className="text-neutral-300 text-sm mt-2">
                Walk the active plot and finished duplex models with an architectural advisor.
              </p>

              {submitted ? (
                <div className="mt-8 p-6 rounded-2xl bg-emerald-500/10 border border-emerald-400/30">
                  <div className="flex items-center gap-2.5 text-emerald-400 font-semibold">
                    <CheckCircle2 className="w-5 h-5" /> Inspection Request Logged
                  </div>
                  <p className="text-sm text-neutral-200 mt-2">
                    Thank you, <span className="font-semibold">{name}</span>. Our team will reach out to{" "}
                    <span className="font-semibold">{email}</span> regarding{" "}
                    <span className="text-amber-300">{interest}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                    }}
                    className="mt-4 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold cursor-pointer"
                  >
                    Book Another Slot
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="mt-7 space-y-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Tunde Adeyemi"
                      className="w-full px-4 py-3 rounded-xl bg-neutral-950 border border-white/15 focus:border-amber-400 outline-none text-sm text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="tunde@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-neutral-950 border border-white/15 focus:border-amber-400 outline-none text-sm text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1.5">
                      Property or Land Interest
                    </label>
                    <select
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-neutral-950 border border-white/15 focus:border-amber-400 outline-none text-sm text-white"
                    >
                      <option>5-Bed Smart Duplex ($450k)</option>
                      <option>650 SQM Prime Dry Plot ($120k)</option>
                      <option>Crestview Lagoon Villa ($780k)</option>
                      <option>Custom Build-On-Your-Land Inquiry</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 text-xs font-bold uppercase tracking-wider transition cursor-pointer"
                  >
                    Confirm Inspection Request
                  </button>
                </form>
              )}
            </div>

            <p className="text-[11px] text-neutral-500 mt-6">
              Inspections available Tuesday – Saturday • Verified title dossiers provided on site.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
