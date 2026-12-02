"use client";

import React, { useEffect, useState } from "react";
import { X, CheckCircle2, Sparkles } from "lucide-react";

const STORAGE_KEY = "aurelia_exclusive_modal_dismissed";

export default function ExclusiveListingsModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem(STORAGE_KEY);
    if (dismissed) return;

    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem(STORAGE_KEY, "true");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    sessionStorage.setItem(STORAGE_KEY, "true");
  };

  if (!isOpen) return null;

  return (
    <div
      onClick={handleClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl rounded-3xl bg-neutral-900 border border-white/15 shadow-[0_25px_80px_rgba(0,0,0,0.85)] overflow-hidden grid grid-cols-1 md:grid-cols-12"
      >
        {/* CLOSE BUTTON */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-neutral-300 hover:text-white flex items-center justify-center transition cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* LEFT HALF: ARCHITECTURAL PROPERTY IMAGE */}
        <div className="relative md:col-span-6 min-h-[240px] md:min-h-[460px] bg-neutral-950 overflow-hidden">
          <img
            src="/frames/ezgif-frame-048.jpg"
            alt="Aurelia Estates Luxury Duplex"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/20 to-transparent" />

          <div className="absolute bottom-5 left-5 right-5 z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/65 backdrop-blur-md border border-amber-400/30 text-[10px] font-mono uppercase tracking-widest text-amber-300">
              <Sparkles className="w-3 h-3" /> Private Investor Access
            </span>
            <p className="text-xs text-neutral-300 mt-2">
              Early-bird plot allocations & off-plan duplex releases across Lagos & Ibadan.
            </p>
          </div>
        </div>

        {/* RIGHT HALF: SIGNUP CONTENT IN AURELIA DARK & AMBER PALETTE */}
        <div className="md:col-span-6 p-8 md:p-11 flex flex-col justify-center text-center bg-neutral-900">
          {submitted ? (
            <div className="py-6 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-400/15 border border-amber-400/30 text-amber-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-white">
                You&apos;re on the Priority List
              </h2>
              <p className="text-sm text-neutral-300 leading-relaxed">
                We&apos;ve registered <span className="text-amber-400 font-semibold">{email}</span> for early access to new duplex launches and serviced plot releases.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-2 w-full py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 text-xs font-bold uppercase tracking-widest transition cursor-pointer"
              >
                Explore Aurelia Estates
              </button>
            </div>
          ) : (
            <>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white leading-[1.15]">
                Be First to Nigeria&apos;s{" "}
                <span className="text-amber-400">Finest Properties</span>
              </h2>

              <p className="text-sm text-neutral-300 mt-4 leading-relaxed">
                Join thousands of buyers and investors receiving exclusive listings, off-market land deals, and architectural releases before anyone else.
              </p>

              <form onSubmit={handleSubmit} className="mt-7 space-y-3.5">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full px-4 py-3.5 rounded-xl bg-neutral-950 border border-white/15 focus:border-amber-400 outline-none text-sm text-white placeholder:text-neutral-500 transition"
                />

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 text-xs font-bold uppercase tracking-[0.16em] transition shadow-lg shadow-amber-500/20 cursor-pointer"
                >
                  Get Exclusive Listings
                </button>
              </form>

              <p className="text-[11px] text-neutral-500 mt-4">
                No spam — unsubscribe anytime.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
