"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  ExternalLink,
  Smartphone,
  Send,
  CheckCircle2,
  Share2,
} from "lucide-react";
import TornPaperCard from "@/components/TornPaperCard";
import TornPaperEdge from "@/components/TornPaperEdge";
import PaperCutBox from "@/components/PaperCutBox";

// Centralized contact config — replace placeholder URLs/numbers when finalized by EVION
const CONTACT_DETAILS = {
  phoneDisplay: "+91 6238-887611",
  phoneHref: "tel:+916238887611",
  whatsappDisplay: "+91 6238-887611",
  whatsappHref: "https://wa.me/916238887611",
  emailDisplay: "Info@evioncharging.com",
  emailHref: "mailto:Info@evioncharging.com",
  officeCompany: "Evion Power Solutions Pvt. Ltd.",
  officeAddress: "Infopark Expressway, Kakkanad, Kochi, Kerala 682042",
  officeNote: "[Exact suite / floor to be supplied]",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=Infopark%20Expressway,%20Kakkanad,%20Kochi,%20Kerala&t=&z=14&ie=UTF8&iwloc=&output=embed",
  mapLinkUrl: "https://maps.google.com/?q=Infopark+Expressway+Kakkanad+Kochi+Kerala",
  officeHours: [
    { day: "Monday – Saturday", time: "9:30 AM – 6:30 PM IST" },
    { day: "Sunday", time: "Closed (Office)" },
    { day: "24x7 Control Room", time: "Active Around the Clock (Charger Support)" },
  ],
  socials: [
    { code: "IG", name: "Instagram", href: "#instagram", status: "To be supplied" },
    { code: "IN", name: "LinkedIn", href: "#linkedin", status: "To be supplied" },
    { code: "X", name: "X (Twitter)", href: "#x", status: "To be supplied" },
    { code: "YT", name: "YouTube", href: "#youtube", status: "To be supplied" },
  ],
  appStores: [
    {
      store: "Google Play",
      subtitle: "Android App",
      href: "#play-store",
      status: "To be supplied",
    },
    {
      store: "App Store",
      subtitle: "iOS App",
      href: "#app-store",
      status: "To be supplied",
    },
  ],
};

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState("Franchise & Investment");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [pendingNotice, setPendingNotice] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    const els = document.querySelectorAll(".fade-up, .fade-up-slow");
    els.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        requestAnimationFrame(() => el.classList.add("in-view"));
      } else {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, []);

  const handlePlaceholderClick = (label: string) => {
    setPendingNotice(`${label} link is to be supplied by EVION.`);
    setTimeout(() => setPendingNotice(null), 3500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white text-neutral-700 selection:bg-[#00b4d8] selection:text-white font-sans antialiased overflow-x-hidden">
      {/* 1. Sticky Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-neutral-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-neutral-600 hover:text-[#00b4d8] transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 text-neutral-400 group-hover:text-[#00b4d8] group-hover:-translate-x-1 transition-all" />
              <span>Home</span>
            </Link>
            <span className="hidden sm:inline-block h-4 w-px bg-neutral-200" />
            <Image
              src="/images/evion-logo.png"
              alt="EVION"
              width={110}
              height={20}
              className="hidden sm:block h-5 w-auto object-contain"
              style={{ width: "auto" }}
            />
          </div>

          <nav className="hidden md:flex items-center gap-6 text-xs font-bold text-neutral-600 uppercase tracking-wider">
            <Link href="/service" className="hover:text-[#00b4d8] transition-colors">
              Service
            </Link>
            <Link href="/about" className="hover:text-[#00b4d8] transition-colors">
              About Us
            </Link>
            <Link href="/franchise" className="hover:text-[#00b4d8] transition-colors">
              Franchise
            </Link>
            <span className="text-[#00b4d8] border-b-2 border-[#00b4d8] pb-0.5">
              Contact
            </span>
          </nav>

          <Link href="/franchise#apply">
            <PaperCutBox
              as="span"
              fillColor="#00b4d8"
              className="px-5 py-2 text-white font-display font-black text-xs sm:text-sm uppercase tracking-wider cursor-pointer hover:brightness-105"
            >
              PARTNER WITH US
            </PaperCutBox>
          </Link>
        </div>
      </header>

      {/* 2. Hero Band */}
      <section className="relative bg-[#00b4d8] text-white pt-10 sm:pt-14 pb-8 sm:pb-12 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3 fade-up">
              <span className="inline-block text-[11px] font-mono font-bold tracking-widest uppercase bg-white/15 px-3 py-1 border border-white/25">
                CONTACT EVION • SUPPORT &amp; HEAD OFFICE
              </span>
              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[0.95]">
                Talk to Our Team.{" "}
                <span className="text-[#7ee3ce] block sm:inline">
                  24x7 Network Support &amp; Partner Desk.
                </span>
              </h1>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 divide-x divide-white/25 border-y border-white/25 py-3 fade-up fade-delay-1">
              <div className="pr-4">
                <div className="font-display font-black text-xl sm:text-2xl text-white">
                  24x7 Desk
                </div>
                <div className="text-[11px] text-white/85 mt-0.5">
                  Live Control Room Support
                </div>
              </div>
              <div className="pl-4">
                <div className="font-display font-black text-xl sm:text-2xl text-white">
                  &lt; 24 Hours
                </div>
                <div className="text-[11px] text-white/85 mt-0.5">
                  Franchise Callback SLA
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Torn Paper Edge Transition */}
      <div className="w-full bg-[#00b4d8] leading-none -mt-[1px] -mb-[1px] pointer-events-none relative z-10">
        <TornPaperEdge fillColor="#f1f6fa" heightClass="h-8 sm:h-12" />
      </div>

      {/* Main Content Canvas */}
      <main className="bg-[#f1f6fa]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-10 sm:py-14 space-y-12 sm:space-y-16">
          {pendingNotice && (
            <div className="p-3 bg-white border-l-4 border-[#00b4d8] text-xs font-mono font-semibold text-neutral-700 shadow-xs">
              {pendingNotice}
            </div>
          )}

          {/* 3. Direct Contact Channels & Head Office Info (Unboxed Editorial Grid) */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start fade-up">
            {/* Left Column: Phone, WhatsApp, Email, Address & Hours */}
            <div className="lg:col-span-6 space-y-8">
              <div>
                <span className="text-[11px] font-mono font-bold tracking-widest uppercase text-[#00b4d8]">
                  DIRECT CHANNELS
                </span>
                <h2 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tight text-neutral-700 mt-1">
                  Reach Us Directly
                </h2>
                <p className="text-xs text-neutral-500 mt-1">
                  Final official handles, store URLs, and branch details marked below are ready to be updated once confirmed.
                </p>
              </div>

              <div className="divide-y divide-neutral-300/75 border-y border-neutral-300/75">
                {/* Phone */}
                <div className="py-4 flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#00b4d8] shrink-0 mt-1" />
                    <div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400 block">
                        Phone / Helpline
                      </span>
                      <a
                        href={CONTACT_DETAILS.phoneHref}
                        className="text-base sm:text-lg font-bold text-neutral-800 hover:text-[#00b4d8] transition-colors"
                      >
                        {CONTACT_DETAILS.phoneDisplay}
                      </a>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-400 shrink-0 mt-1">
                    [To be supplied]
                  </span>
                </div>

                {/* WhatsApp */}
                <div className="py-4 flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                    <div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400 block">
                        WhatsApp Support
                      </span>
                      <a
                        href={CONTACT_DETAILS.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-base sm:text-lg font-bold text-neutral-800 hover:text-emerald-600 transition-colors"
                      >
                        <span>{CONTACT_DETAILS.whatsappDisplay}</span>
                        <ExternalLink className="w-3.5 h-3.5 text-neutral-400" />
                      </a>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-400 shrink-0 mt-1">
                    [To be supplied]
                  </span>
                </div>

                {/* Email */}
                <div className="py-4 flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#00b4d8] shrink-0 mt-1" />
                    <div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400 block">
                        Email
                      </span>
                      <a
                        href={CONTACT_DETAILS.emailHref}
                        className="text-base sm:text-lg font-bold text-neutral-800 hover:text-[#00b4d8] transition-colors"
                      >
                        {CONTACT_DETAILS.emailDisplay}
                      </a>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-400 shrink-0 mt-1">
                    [To be supplied]
                  </span>
                </div>

                {/* Head Office Address */}
                <div className="py-4 flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#00b4d8] shrink-0 mt-1" />
                    <div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400 block">
                        Head Office Address
                      </span>
                      <p className="text-sm font-bold text-neutral-800">
                        {CONTACT_DETAILS.officeCompany}
                      </p>
                      <p className="text-xs sm:text-sm text-neutral-600 mt-0.5">
                        {CONTACT_DETAILS.officeAddress}
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-400 shrink-0 mt-1">
                    {CONTACT_DETAILS.officeNote}
                  </span>
                </div>

                {/* Office Hours */}
                <div className="py-4 flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 w-full">
                    <Clock className="w-4 h-4 text-[#00b4d8] shrink-0 mt-1" />
                    <div className="w-full space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400">
                          Office Hours
                        </span>
                        <span className="text-[10px] font-mono text-neutral-400">
                          [To be supplied]
                        </span>
                      </div>
                      <div className="space-y-1 text-xs sm:text-sm">
                        {CONTACT_DETAILS.officeHours.map((item) => (
                          <div key={item.day} className="flex items-center justify-between gap-2">
                            <span className="font-semibold text-neutral-700">{item.day}</span>
                            <span className="font-mono text-xs text-neutral-600">{item.time}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Links & EVION App Store Links (Unboxed Horizontal Strips) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1">
                {/* Social Links */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-600">
                      <Share2 className="w-3.5 h-3.5 text-[#00b4d8]" />
                      Social Links
                    </span>
                    <span className="text-[10px] font-mono text-neutral-400">[To be supplied]</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    {CONTACT_DETAILS.socials.map((s) => (
                      <button
                        key={s.code}
                        type="button"
                        onClick={() => handlePlaceholderClick(s.name)}
                        title={`${s.name} (${s.status})`}
                        className="w-10 h-10 bg-white border border-neutral-300 text-neutral-700 font-mono font-bold text-xs flex items-center justify-center hover:border-[#00b4d8] hover:text-[#00b4d8] hover:-translate-y-0.5 transition-all cursor-pointer"
                      >
                        {s.code}
                      </button>
                    ))}
                  </div>
                </div>

                {/* App Store Links */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-600">
                      <Smartphone className="w-3.5 h-3.5 text-[#00b4d8]" />
                      EVION App
                    </span>
                    <span className="text-[10px] font-mono text-neutral-400">[To be supplied]</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {CONTACT_DETAILS.appStores.map((app) => (
                      <button
                        key={app.store}
                        type="button"
                        onClick={() => handlePlaceholderClick(`EVION ${app.store}`)}
                        className="px-3.5 py-2 bg-neutral-800 hover:bg-[#00b4d8] text-white text-left transition-colors cursor-pointer flex items-center gap-2"
                      >
                        <Smartphone className="w-3.5 h-3.5 shrink-0" />
                        <div>
                          <span className="block text-[9px] font-mono uppercase text-white/75 leading-none">
                            {app.subtitle}
                          </span>
                          <span className="block text-xs font-display font-black uppercase tracking-wide leading-tight">
                            {app.store}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Head Office Map + Quick Message Papercut Card */}
            <div className="lg:col-span-6 space-y-6">
              {/* Head Office Map in Torn Paper Card */}
              <TornPaperCard
                variant={2}
                borderPadding="p-2"
                outerBgClassName="bg-white"
                innerBgClassName="bg-neutral-100"
                shadowClassName="drop-shadow-[0_12px_24px_rgba(0,0,0,0.10)]"
              >
                <div className="relative">
                  <iframe
                    src={CONTACT_DETAILS.mapEmbedUrl}
                    title="EVION Head Office Map"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-64 sm:h-72 border-0"
                  />
                  <div className="bg-white px-4 py-2.5 border-t border-neutral-200 flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-neutral-700 truncate">
                      {CONTACT_DETAILS.officeAddress}
                    </span>
                    <a
                      href={CONTACT_DETAILS.mapLinkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-display font-black uppercase text-[#0077b6] hover:text-[#00b4d8] shrink-0"
                    >
                      <span>Open Map</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </TornPaperCard>

              {/* Compact Quick Message Box */}
              <TornPaperCard
                variant={1}
                borderPadding="p-2"
                outerBgClassName="bg-[#00b4d8]"
                innerBgClassName="bg-white"
                shadowClassName="drop-shadow-[0_12px_26px_rgba(0,180,216,0.16)]"
              >
                <div className="p-5 sm:p-6">
                  {submitted ? (
                    <div className="py-6 text-center space-y-3">
                      <div className="w-11 h-11 bg-[#00b4d8] text-white flex items-center justify-center mx-auto">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <h3 className="font-display font-black text-xl uppercase text-neutral-800">
                        Message Received
                      </h3>
                      <p className="text-xs text-neutral-600 max-w-sm mx-auto">
                        Thank you, <strong>{name || "there"}</strong>. Our team will respond to your message about <strong>{topic}</strong> shortly.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setMessage("");
                        }}
                        className="text-xs font-bold text-[#00b4d8] hover:underline cursor-pointer"
                      >
                        Send another message
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-3.5">
                      <div className="flex items-center justify-between border-b border-neutral-100 pb-2">
                        <h3 className="font-display font-black text-lg uppercase text-neutral-800">
                          Send a Quick Message
                        </h3>
                        <span className="text-[10px] font-mono text-neutral-400">
                          Response within 24 hrs
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          required
                          placeholder="Full Name *"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full px-3 py-2 bg-[#f8fbfd] border border-neutral-300 text-xs sm:text-sm text-neutral-800 focus:bg-white focus:outline-none focus:border-[#00b4d8]"
                        />
                        <input
                          type="tel"
                          required
                          placeholder="Phone / WhatsApp *"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full px-3 py-2 bg-[#f8fbfd] border border-neutral-300 text-xs sm:text-sm text-neutral-800 focus:bg-white focus:outline-none focus:border-[#00b4d8]"
                        />
                      </div>

                      <select
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full px-3 py-2 bg-[#f8fbfd] border border-neutral-300 text-xs sm:text-sm text-neutral-800 focus:bg-white focus:outline-none focus:border-[#00b4d8]"
                      >
                        <option value="Franchise & Investment">Franchise &amp; Investment (FICO / FICO-JV / I-COCO)</option>
                        <option value="Host a Charger">Host a Charger at My Property</option>
                        <option value="Fleet & Corporate Charging">Fleet &amp; Corporate Charging</option>
                        <option value="Driver / App Support">Driver / App Support</option>
                      </select>

                      <textarea
                        rows={3}
                        required
                        placeholder="How can we help you? *"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full px-3 py-2 bg-[#f8fbfd] border border-neutral-300 text-xs sm:text-sm text-neutral-800 focus:bg-white focus:outline-none focus:border-[#00b4d8]"
                      />

                      <PaperCutBox
                        as="button"
                        fillColor="#00b4d8"
                        className="w-full py-2.5 text-white font-display font-black text-xs sm:text-sm uppercase tracking-wider cursor-pointer hover:brightness-105"
                      >
                        <span className="inline-flex items-center gap-2">
                          <span>SEND MESSAGE</span>
                          <Send className="w-3.5 h-3.5" />
                        </span>
                      </PaperCutBox>
                    </form>
                  )}
                </div>
              </TornPaperCard>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
