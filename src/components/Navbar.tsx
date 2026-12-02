"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/developments", label: "Developments" },
  { href: "/land-banking", label: "Land Banking" },
  { href: "/roi-simulator", label: "ROI Simulator" },
  { href: "/contact", label: "Contact Us" },
];

export default function Navbar({ transparent = false }: { transparent?: boolean }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className={`relative z-30 border-b border-white/10 ${
        transparent ? "backdrop-blur-md bg-black/45" : "bg-neutral-950/95 backdrop-blur-md"
      }`}
    >
      <div className="flex items-center justify-between px-4 sm:px-6 lg:px-10 py-3.5 lg:py-5 gap-3">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 shrink-0 group"
        >
          <div className="w-9 h-9 rounded-lg bg-amber-500 text-neutral-950 font-bold flex items-center justify-center group-hover:bg-amber-400 transition">
            AE
          </div>
          <div className="leading-tight">
            <span className="font-semibold tracking-wider text-xs sm:text-sm uppercase block text-white whitespace-nowrap">
              Aurelia Estates
            </span>
            <span className="hidden sm:block text-[10px] text-neutral-400 tracking-widest uppercase whitespace-nowrap">
              Land • Architecture • Developments
            </span>
          </div>
        </Link>

        {/* DESKTOP NAV */}
        <nav className="hidden lg:flex items-center gap-8 text-sm">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap transition ${
                  isActive
                    ? "text-amber-400 font-semibold"
                    : "text-neutral-300 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/contact"
            className="px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white text-neutral-950 text-[11px] sm:text-xs font-semibold uppercase tracking-wider hover:bg-amber-400 transition flex items-center gap-1.5 whitespace-nowrap"
          >
            <span>Inspect</span>
            <span className="hidden sm:inline">Site</span>
            <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="lg:hidden w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* MOBILE DROPDOWN MENU */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-neutral-950/95 backdrop-blur-xl px-4 py-4 space-y-1">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-3 rounded-xl text-sm transition ${
                  isActive
                    ? "bg-amber-400/15 text-amber-400 font-semibold"
                    : "text-neutral-200 hover:bg-white/5"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
