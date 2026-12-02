import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-neutral-950 py-12 px-6 lg:px-10 text-xs text-neutral-400">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <p className="font-semibold text-neutral-100 tracking-wider uppercase text-sm">
            Aurelia Estates & Developments
          </p>
          <p className="mt-1">
            Interactive Plot-to-Duplex Architecture • Verified Land & Luxury Residences
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-neutral-300">
          <Link href="/" className="hover:text-amber-400 transition">
            Home
          </Link>
          <Link href="/developments" className="hover:text-amber-400 transition">
            Developments
          </Link>
          <Link href="/land-banking" className="hover:text-amber-400 transition">
            Land Banking
          </Link>
          <Link href="/roi-simulator" className="hover:text-amber-400 transition">
            ROI Simulator
          </Link>
          <Link href="/contact" className="hover:text-amber-400 transition">
            Contact Us
          </Link>
        </div>
      </div>
    </footer>
  );
}
