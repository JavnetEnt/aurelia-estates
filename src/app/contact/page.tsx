"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

export default function ContactPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState("Site Inspection Booking");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col justify-between">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-6 lg:px-10 py-20 overflow-hidden">
        <div className="mb-12">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-amber-400 block mb-2">
            Get In Touch
          </span>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            Contact Aurelia Estates
          </h1>
          <p className="text-neutral-400 mt-3 max-w-2xl text-sm md:text-base">
            Speak with our land acquisition desk, request architectural floorplans, or schedule a private site walkthrough.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* LEFT COLUMN: SLIDES IN FROM LEFT */}
          <ScrollReveal direction="left" className="lg:col-span-5">
            <div className="h-full rounded-3xl bg-neutral-900/75 border border-white/10 p-7 md:p-8 flex flex-col justify-between">
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-white">Advisory & Sales Desk</h2>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-400/30 text-amber-400 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-neutral-400">
                      Regional Hubs
                    </p>
                    <p className="text-sm text-white font-medium mt-0.5">
                      Bodija / Ring Road, Ibadan • Lekki Phase 1, Lagos
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-400/30 text-amber-400 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-neutral-400">
                      Direct Line
                    </p>
                    <p className="text-sm text-white font-medium mt-0.5">
                      +234 (0) 800 555 0194
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-400/30 text-amber-400 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-neutral-400">
                      Email
                    </p>
                    <p className="text-sm text-white font-medium mt-0.5">
                      advisory@aureliaestates.example
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-400/30 text-amber-400 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-neutral-400">
                      Hours & Site Tours
                    </p>
                    <p className="text-sm text-white font-medium mt-0.5">
                      Mon – Sat: 8:30 AM – 6:00 PM WAT
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-white/10 text-xs text-neutral-400">
                Verified survey dossiers and payment schedules available upon request.
              </div>
            </div>
          </ScrollReveal>

          {/* RIGHT COLUMN: SLIDES IN FROM RIGHT */}
          <ScrollReveal direction="right" delayMs={100} className="lg:col-span-7">
            <div className="h-full rounded-3xl bg-neutral-900/75 border border-white/10 p-7 md:p-8">
              {sent ? (
                <div className="h-full flex flex-col items-start justify-center py-10">
                  <div className="inline-flex items-center gap-2 text-emerald-400 font-semibold text-base">
                    <CheckCircle2 className="w-5 h-5" /> Message Received
                  </div>
                  <h2 className="text-2xl font-bold mt-3">
                    Thank you, {fullName}.
                  </h2>
                  <p className="text-sm text-neutral-300 mt-2 max-w-lg">
                    Your inquiry regarding <span className="text-amber-300">{topic}</span> has been recorded. We will respond to{" "}
                    <span className="font-semibold">{email}</span> shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setFullName("");
                      setEmail("");
                      setPhone("");
                      setMessage("");
                    }}
                    className="mt-6 px-5 py-2.5 rounded-xl bg-amber-400 text-neutral-950 text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1.5">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your name"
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
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-neutral-950 border border-white/15 focus:border-amber-400 outline-none text-sm text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1.5">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+234 ..."
                        className="w-full px-4 py-3 rounded-xl bg-neutral-950 border border-white/15 focus:border-amber-400 outline-none text-sm text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1.5">
                        Inquiry Topic
                      </label>
                      <select
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-neutral-950 border border-white/15 focus:border-amber-400 outline-none text-sm text-white"
                      >
                        <option>Site Inspection Booking</option>
                        <option>Duplex Purchase & Payment Plan</option>
                        <option>Land Banking & Plot Allocation</option>
                        <option>Custom Build-On-Your-Land</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1.5">
                      Message & Preferred Dates
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us which plot or duplex interests you, or when you'd like to visit..."
                      className="w-full px-4 py-3 rounded-xl bg-neutral-950 border border-white/15 focus:border-amber-400 outline-none text-sm text-white resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 text-xs font-bold uppercase tracking-wider transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" /> Send Inquiry
                  </button>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </main>

      <Footer />
    </div>
  );
}
