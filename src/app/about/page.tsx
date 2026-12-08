"use client";

import React, { useEffect, useId, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Zap,
  IndianRupee,
  Activity,
  PhoneCall,
  Utensils,
  ShoppingBag,
  BedDouble,
  ExternalLink,
} from "lucide-react";
import PaperCutBox from "@/components/PaperCutBox";
import TornPaperEdge from "@/components/TornPaperEdge";

/* -------------------------------------------------------------------------- */
/* Unique Full-Bleed Organic & Diagonal Torn-Paper Horizon Geometries         */
/* (Zero Box-Model Design — Pure Layered Construction Paper Strata)           */
/* -------------------------------------------------------------------------- */

const WAVE_CONTOURS = [
  // Asymmetric sweeping left-crest torn wave
  "M0,96 L0,44 L18,40 L36,43 L58,36 L82,38 L108,31 L135,34 L162,28 L194,25 L226,27 L258,21 L292,23 L325,18 L360,21 L396,17 L432,21 L468,26 L504,24 L540,31 L578,34 L615,41 L654,44 L692,49 L730,54 L768,52 L805,57 L844,54 L882,58 L920,53 L958,49 L992,45 L1024,42 L1024,96 Z",
  // Sweeping right-crest jagged valley tear
  "M0,96 L0,52 L28,55 L58,50 L90,56 L124,52 L158,57 L194,53 L230,58 L268,54 L305,49 L342,52 L380,45 L418,41 L456,37 L494,31 L532,33 L570,26 L608,28 L646,22 L684,24 L722,19 L760,22 L798,18 L836,21 L874,26 L912,24 L950,29 L988,27 L1024,33 L1024,96 Z",
  // Double-ridge topographic paper tear
  "M0,96 L0,36 L30,32 L64,35 L98,28 L134,24 L170,27 L206,20 L242,23 L278,28 L314,33 L350,39 L386,44 L422,42 L458,47 L494,43 L530,38 L566,33 L602,27 L638,29 L674,23 L710,25 L746,21 L782,24 L818,29 L854,34 L890,39 L926,43 L962,40 L996,46 L1024,43 L1024,96 Z",
  // Steep diagonal craft-knife paper tear
  "M0,96 L0,18 L40,21 L82,25 L124,23 L166,29 L208,32 L250,37 L292,35 L334,41 L376,45 L418,49 L460,47 L502,52 L544,56 L586,54 L628,59 L670,63 L712,61 L754,66 L796,64 L838,68 L880,65 L922,69 L964,66 L1000,70 L1024,67 L1024,96 Z",
  // Reverse steep diagonal craft-knife paper tear
  "M0,96 L0,66 L38,69 L76,63 L114,67 L152,61 L190,64 L228,57 L266,59 L304,52 L342,54 L380,47 L418,49 L456,42 L494,44 L532,37 L570,39 L608,32 L646,34 L684,28 L722,31 L760,24 L798,27 L836,21 L874,23 L912,18 L950,21 L988,17 L1024,20 L1024,96 Z",
];

function OrganicPaperHorizon({
  fillColor,
  bgColor = "transparent",
  variant = 0,
  heightClass = "h-14 sm:h-20 lg:h-24",
  className = "",
}: {
  fillColor: string;
  bgColor?: string;
  variant?: number;
  heightClass?: string;
  className?: string;
}) {
  const rawId = useId();
  const filterId = `horizon-shadow-${rawId.replace(/[^a-zA-Z0-9]/g, "_")}`;
  const path = WAVE_CONTOURS[variant % WAVE_CONTOURS.length];

  return (
    <div
      className={`w-full overflow-hidden leading-none relative pointer-events-none select-none ${className}`}
      style={{ backgroundColor: bgColor }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1024 96"
        fill="none"
        preserveAspectRatio="none"
        className={`w-full ${heightClass} block`}
      >
        <defs>
          <filter id={filterId} x="-4%" y="-40%" width="108%" height="180%">
            <feDropShadow
              dx="0"
              dy="-4"
              stdDeviation="4.5"
              floodColor="#06283d"
              floodOpacity="0.16"
            />
          </filter>
        </defs>
        {/* Ambient Shadow Cast onto Sheet Behind */}
        <path d={path} fill={fillColor} filter={`url(#${filterId})`} />
        {/* Torn Paper Pulp Deckle Rim */}
        <path
          d={path}
          fill="rgba(255, 255, 255, 0.92)"
          transform="translate(0, -1.8)"
        />
        <path
          d={path}
          fill="rgba(255, 255, 255, 0.45)"
          transform="translate(0, -0.9)"
        />
        {/* Primary Sheet */}
        <path d={path} fill={fillColor} />
      </svg>
    </div>
  );
}

/* Organic Non-Box Hand-Torn Arch / Brush Silhouette Clip for Photography */
const TORN_ARCH_OUTER =
  "M 0.06,0.48 C 0.03,0.22 0.19,0.03 0.50,0.02 C 0.81,0.01 0.96,0.19 0.95,0.46 L 0.96,0.54 L 0.94,0.60 L 0.97,0.68 L 0.93,0.75 L 0.96,0.83 L 0.92,0.91 L 0.95,0.97 L 0.84,0.98 L 0.72,0.96 L 0.61,0.99 L 0.49,0.96 L 0.37,0.99 L 0.25,0.96 L 0.14,0.98 L 0.04,0.96 L 0.06,0.87 L 0.03,0.78 L 0.06,0.69 L 0.03,0.59 Z";

const TORN_ARCH_INNER =
  "M 0.08,0.48 C 0.05,0.24 0.20,0.05 0.50,0.04 C 0.80,0.03 0.94,0.21 0.93,0.46 L 0.94,0.54 L 0.92,0.60 L 0.95,0.68 L 0.91,0.75 L 0.94,0.83 L 0.90,0.90 L 0.93,0.95 L 0.84,0.96 L 0.72,0.94 L 0.61,0.97 L 0.49,0.94 L 0.37,0.97 L 0.25,0.94 L 0.14,0.96 L 0.06,0.94 L 0.08,0.87 L 0.05,0.78 L 0.08,0.69 L 0.05,0.59 Z";

/* Diagonal Cutout Diamond / Polygonal Shard for Hero Artwork */
const TORN_SHARD_OUTER =
  "M 0.05,0.12 L 0.19,0.08 L 0.34,0.05 L 0.51,0.02 L 0.69,0.05 L 0.86,0.02 L 0.97,0.08 L 0.95,0.25 L 0.98,0.44 L 0.94,0.63 L 0.97,0.81 L 0.88,0.94 L 0.71,0.97 L 0.54,0.94 L 0.36,0.98 L 0.18,0.93 L 0.04,0.88 L 0.02,0.69 L 0.05,0.51 L 0.02,0.31 Z";

const TORN_SHARD_INNER =
  "M 0.07,0.14 L 0.20,0.10 L 0.35,0.07 L 0.51,0.04 L 0.68,0.07 L 0.85,0.04 L 0.95,0.10 L 0.93,0.26 L 0.96,0.44 L 0.92,0.63 L 0.95,0.80 L 0.87,0.92 L 0.71,0.95 L 0.54,0.92 L 0.36,0.96 L 0.19,0.91 L 0.06,0.86 L 0.04,0.69 L 0.07,0.51 L 0.04,0.31 Z";

function TornSilhouetteCutout({
  children,
  variant = "arch",
  className = "",
  matColorClass = "bg-white",
}: {
  children: React.ReactNode;
  variant?: "arch" | "shard";
  className?: string;
  matColorClass?: string;
}) {
  const rawId = useId();
  const safeId = rawId.replace(/[^a-zA-Z0-9]/g, "_");
  const outerId = `sil-outer-${safeId}`;
  const innerId = `sil-inner-${safeId}`;
  const outerPath = variant === "arch" ? TORN_ARCH_OUTER : TORN_SHARD_OUTER;
  const innerPath = variant === "arch" ? TORN_ARCH_INNER : TORN_SHARD_INNER;

  return (
    <div
      className={`relative select-none filter drop-shadow-[0_24px_38px_rgba(6,40,61,0.28)] ${className}`}
    >
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <clipPath id={outerId} clipPathUnits="objectBoundingBox">
            <path d={outerPath} />
          </clipPath>
          <clipPath id={innerId} clipPathUnits="objectBoundingBox">
            <path d={innerPath} />
          </clipPath>
        </defs>
      </svg>
      <div
        className={`w-full h-full relative ${matColorClass}`}
        style={{ clipPath: `url(#${outerId})` }}
      >
        <div
          className="w-full h-full relative overflow-hidden bg-neutral-900"
          style={{ clipPath: `url(#${innerId})` }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Content Data (Strictly Grounded in User's Provided Content Brief Images)   */
/* -------------------------------------------------------------------------- */

const COMPANY_FACTS = [
  { label: "Legal name", value: "EVION Charging Private Limited" },
  { label: "Base", value: "Kerala, India" },
  { label: "Head office address", value: "[To be supplied]" },
  { label: "Station type", value: "120 kW DC fast charger, unmanned, monitored 24x7" },
  { label: "Team", value: "15 people at launch, 31 in Phase 2" },
  { label: "Operating models", value: "COCO, FICO, FICO-JV, I-COCO" },
  { label: "CIN / GST", value: "[To be supplied]" },
];

const STAND_FOR_PROMISES = [
  {
    num: "01",
    title: "Easy to find",
    line: "Every station verified on Google Maps and in the EVION app.",
    icon: MapPin,
    bgColor: "#ffffff",
    prevBg: "#ffffff",
    textDark: true,
    accentColor: "#00b4d8",
    alignRight: false,
    waveVariant: 0,
  },
  {
    num: "02",
    title: "Easy to charge",
    line: "Simple, guided charging from plug-in to payment.",
    icon: Zap,
    bgColor: "#f1f6fa",
    prevBg: "#ffffff",
    textDark: true,
    accentColor: "#00b4d8",
    alignRight: true,
    waveVariant: 1,
  },
  {
    num: "03",
    title: "Clear pricing",
    line: "Price per kWh shown before you plug in. No hidden costs.",
    icon: IndianRupee,
    bgColor: "#dff4f9",
    prevBg: "#f1f6fa",
    textDark: true,
    accentColor: "#065f73",
    alignRight: false,
    waveVariant: 2,
  },
  {
    num: "04",
    title: "Reliable service",
    line: "Stations monitored 24x7 from our central control room.",
    icon: Activity,
    bgColor: "#7ee3ce",
    prevBg: "#dff4f9",
    textDark: true,
    accentColor: "#06283d",
    alignRight: true,
    waveVariant: 3,
  },
  {
    num: "05",
    title: "Real support",
    line: "Real people on call, 24x7.",
    icon: PhoneCall,
    bgColor: "#00b4d8",
    prevBg: "#7ee3ce",
    textDark: false,
    accentColor: "#ffffff",
    alignRight: false,
    waveVariant: 4,
  },
];

export default function AboutPage() {
  const [linkedInNotice, setLinkedInNotice] = useState(false);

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
      { threshold: 0.06, rootMargin: "0px 0px -30px 0px" }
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

  const handleLinkedInClick = () => {
    setLinkedInNotice(true);
    setTimeout(() => setLinkedInNotice(false), 3500);
  };

  return (
    <div className="min-h-screen bg-white text-neutral-700 selection:bg-[#00b4d8] selection:text-white font-sans antialiased overflow-x-hidden">
      {/* =================================================================== */}
      {/* 1. STICKY NAVBAR                                                    */}
      {/* =================================================================== */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-neutral-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-neutral-600 hover:text-[#00b4d8] transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 text-neutral-400 group-hover:text-[#00b4d8] group-hover:-translate-x-1 transition-all" />
              <span>Home</span>
            </Link>
            <span className="hidden sm:inline-block h-4 w-px bg-neutral-200" />
            <Link href="/" className="hidden sm:flex items-center">
              <Image
                src="/images/evion-logo.png"
                alt="EVION"
                width={130}
                height={24}
                className="h-5 sm:h-6 w-auto object-contain"
                style={{ width: "auto" }}
                priority
              />
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-7 text-xs sm:text-sm font-bold text-neutral-600 uppercase tracking-wider">
            <Link href="/service" className="hover:text-[#00b4d8] transition-colors">
              Service
            </Link>
            <span className="text-[#00b4d8] border-b-2 border-[#00b4d8] pb-0.5">
              About Us
            </span>
            <Link href="/franchise" className="hover:text-[#00b4d8] transition-colors">
              Franchise
            </Link>
            <Link href="/contact" className="hover:text-[#00b4d8] transition-colors">
              Contact
            </Link>
          </nav>

          <Link href="/franchise#apply">
            <PaperCutBox
              as="span"
              fillColor="#00b4d8"
              className="px-5 py-2.5 text-white font-display font-black text-xs sm:text-sm uppercase tracking-wider cursor-pointer hover:brightness-105"
            >
              PARTNER WITH US
            </PaperCutBox>
          </Link>
        </div>
      </header>

      {/* =================================================================== */}
      {/* 2. HERO: LAYERED PAPER DIORAMA HORIZON ("Who we are")               */}
      {/* =================================================================== */}
      <section className="relative bg-[#00b4d8] text-white pt-10 sm:pt-16 pb-0 overflow-hidden">
        {/* Stacked Background Paper Cut Waves & Kerala Cultural Texture */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
          <div className="absolute inset-0 opacity-25">
            <Image
              src="/images/kerala-cultural-overlay.png"
              alt="Kerala Corridor Motif"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
          {/* Sculptural Layered Paper Ridge Silhouette Rising Behind Hero */}
          <svg
            viewBox="0 0 1440 420"
            preserveAspectRatio="none"
            className="absolute bottom-0 inset-x-0 w-full h-[55%] opacity-35"
            aria-hidden="true"
          >
            <path
              d="M0,420 L0,210 C220,110 460,290 740,170 C1020,50 1240,190 1440,120 L1440,420 Z"
              fill="#06283d"
            />
            <path
              d="M0,420 L0,290 C280,220 560,340 860,240 C1120,150 1280,260 1440,210 L1440,420 Z"
              fill="#0086a8"
            />
          </svg>
        </div>

        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10 pb-10 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Open Typography Field (Zero Boxes) */}
            <div className="lg:col-span-7 space-y-6 fade-up">
              {/* Hand-Cut Notched Paper Tape Eyebrow */}
              <div
                className="inline-block bg-[#06283d]/80 text-[#7ee3ce] font-mono font-bold text-[11px] sm:text-xs uppercase tracking-[0.18em] px-5 py-2 shadow-md"
                style={{
                  clipPath: "polygon(0 0, 96% 0, 100% 50%, 96% 100%, 0 100%, 2% 50%)",
                }}
              >
                01 • WHO WE ARE • ABOUT EVION
              </div>

              <h1 className="font-montserrat font-extrabold tracking-tight text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.06] text-white drop-shadow-sm">
                Your reliable{" "}
                <span className="text-[#7ee3ce] block sm:inline">
                  EV charging network.
                </span>
              </h1>

              <p className="text-base sm:text-lg lg:text-xl text-white/95 font-medium leading-relaxed max-w-2xl">
                EVION Charging Private Limited is a Kerala-based EV charging company. We design,
                install, run and monitor DC fast-charging stations, so EV drivers can charge with
                confidence and partners can own a share of India&apos;s charging network. We start in
                Kerala and grow one city and one corridor at a time.
              </p>

              {/* Open Ruled Trajectory Marker (No Box) */}
              <div className="pt-2 flex flex-wrap items-center gap-6 sm:gap-10 border-t border-white/25 max-w-xl">
                <div className="pt-4">
                  <span className="font-display font-black text-2xl sm:text-3xl text-[#7ee3ce] block leading-none">
                    25 → 500
                  </span>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-white/80">
                    Stations • Kerala to India
                  </span>
                </div>
                <div className="pt-4">
                  <span className="font-display font-black text-2xl sm:text-3xl text-white block leading-none">
                    120 kW DC
                  </span>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-white/80">
                    Unmanned • Monitored 24x7
                  </span>
                </div>
              </div>
            </div>

            {/* Right Non-Rectangular Torn Paper Shard Diorama */}
            <div className="lg:col-span-5 relative flex justify-center lg:justify-end fade-up-slow fade-delay-1">
              <div className="relative w-full max-w-[380px] sm:max-w-[430px]">
                {/* Mint Decorative Offset Torn Layer Behind */}
                <div
                  className="absolute -inset-3 translate-x-3 translate-y-4 bg-[#7ee3ce]/85 -rotate-2 pointer-events-none"
                  style={{
                    clipPath:
                      "polygon(4% 10%, 88% 2%, 98% 28%, 92% 94%, 14% 98%, 2% 66%)",
                  }}
                />
                <TornSilhouetteCutout
                  variant="shard"
                  className="w-full aspect-[4/5]"
                  matColorClass="bg-white"
                >
                  <Image
                    src="/images/evion-station-family-hub.jpg"
                    alt="EVION Fast-Charging Hub in Kerala"
                    fill
                    sizes="(max-width: 768px) 380px, 440px"
                    className="object-cover object-center"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06283d]/45 via-transparent to-transparent pointer-events-none" />
                </TornSilhouetteCutout>

                {/* Slanted Paper Bookmark Tag Peeking Over Cutout */}
                <div
                  className="absolute -bottom-3 -left-3 sm:-left-6 bg-white text-[#06283d] px-6 py-2.5 shadow-xl -rotate-2 z-20"
                  style={{
                    clipPath: "polygon(0 0, 95% 0, 100% 50%, 95% 100%, 0 100%)",
                  }}
                >
                  <span className="font-display font-black text-sm sm:text-base uppercase tracking-wider block">
                    Charge Ahead, Together.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Multi-Layered Diagonal Torn Paper Horizon Transition into Cream Story Sheet */}
        <OrganicPaperHorizon
          fillColor="#7ee3ce"
          variant={2}
          heightClass="h-10 sm:h-14"
          className="-mb-6 sm:-mb-9 z-10"
        />
        <OrganicPaperHorizon
          fillColor="#ffffff"
          variant={0}
          heightClass="h-12 sm:h-18 lg:h-20"
          className="z-20 -mb-[1px]"
        />
      </section>

      {/* =================================================================== */}
      {/* 3. OUR STORY & FOUNDER SPOTLIGHT (Zero-Box Editorial Scrapbook)     */}
      {/* =================================================================== */}
      <section className="bg-white relative py-14 sm:py-20 lg:py-24 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left: Organic Torn-Arch Silhouette for Founder Portrait (No Box!) */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-start fade-up">
              <div className="relative w-full max-w-[330px] sm:max-w-[370px]">
                {/* Secondary Pale Cyan Torn Arch Offset Behind */}
                <div
                  className="absolute inset-0 -translate-x-4 translate-y-4 bg-[#d9f2f9] pointer-events-none"
                  style={{
                    clipPath:
                      "ellipse(47% 49% at 50% 51%)",
                  }}
                />
                <TornSilhouetteCutout
                  variant="arch"
                  className="w-full aspect-[3/4]"
                  matColorClass="bg-[#f1f6fa]"
                >
                  <Image
                    src="/images/evion-founder-portrait.jpg"
                    alt="Sayanth Suresh — Founder & Managing Director, EVION Charging"
                    fill
                    sizes="(max-width: 768px) 340px, 380px"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
                </TornSilhouetteCutout>

                {/* Slanted Paper Strip Nameplate Cutting Across Base */}
                <div
                  className="relative -mt-8 mx-auto w-[92%] bg-[#06283d] text-white px-6 py-4 shadow-xl -rotate-1 z-20"
                  style={{
                    clipPath: "polygon(2% 0, 100% 3%, 98% 100%, 0 96%)",
                  }}
                >
                  <div className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight leading-none text-white">
                    Sayanth Suresh
                  </div>
                  <div className="text-xs font-mono uppercase tracking-widest text-[#7ee3ce] mt-1">
                    Founder &amp; Managing Director
                  </div>
                </div>
              </div>

              {/* Photo & LinkedIn Metadata Directly on Paper (No Box) */}
              <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-mono text-neutral-500 pl-2">
                <span>Photo: [To be supplied]</span>
                <span>•</span>
                <button
                  type="button"
                  onClick={handleLinkedInClick}
                  className="inline-flex items-center gap-1 text-[#00b4d8] font-bold hover:underline cursor-pointer"
                >
                  <span>LinkedIn: [To be supplied]</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>
              {linkedInNotice && (
                <p className="mt-2 pl-2 text-[11px] font-mono text-[#0086a8]">
                  Official LinkedIn profile link is to be supplied by EVION.
                </p>
              )}
            </div>

            {/* Right: Our Story + Founder Line Open Editorial Flow */}
            <div className="lg:col-span-7 space-y-8 fade-up fade-delay-1">
              <div className="space-y-4">
                <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#00b4d8] block">
                  OUR STORY
                </span>
                <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[0.95] text-neutral-800">
                  Franchise discipline, built for{" "}
                  <span className="text-[#00b4d8]">EV charging.</span>
                </h2>
              </div>

              <p className="text-base sm:text-lg lg:text-xl text-neutral-600 leading-relaxed">
                EVION was founded by{" "}
                <strong className="font-bold text-neutral-800">Sayanth Suresh</strong>, a mechanical
                engineer who chose entrepreneurship straight after his degree. He began in retail in
                2021 and runs two FirstCry (Brainbees) franchise outlets. Operating those franchises
                showed him how a well-run partner model can scale, and where EV drivers were being let
                down. EVION brings that franchise discipline to EV charging.
              </p>

              {/* Sculptural Open Pull Quote (Zero Box Borders — Paper Slash Accent Only) */}
              <div className="pt-4 relative pl-6 sm:pl-8 border-l-4 border-[#7ee3ce]">
                <span
                  className="font-display font-black text-6xl text-[#00b4d8]/25 leading-none absolute -top-2 left-3 select-none pointer-events-none"
                  aria-hidden="true"
                >
                  &ldquo;
                </span>
                <blockquote className="font-montserrat font-extrabold text-xl sm:text-2xl lg:text-[1.65rem] text-neutral-800 leading-snug tracking-tight">
                  Building businesses today. Powering India&apos;s electric future tomorrow.
                </blockquote>
                <cite className="block not-italic text-xs font-mono font-bold uppercase tracking-widest text-neutral-500 mt-3">
                  — Sayanth Suresh, Founder &amp; Managing Director
                </cite>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Torn Horizon into Company Facts Paper Strip */}
      <OrganicPaperHorizon
        fillColor="#f1f6fa"
        bgColor="#ffffff"
        variant={1}
        heightClass="h-12 sm:h-16"
        className="-mb-[1px]"
      />

      {/* =================================================================== */}
      {/* 4. COMPANY FACTS STRIP (Open Perforated Ledger — Zero Boxes)        */}
      {/* =================================================================== */}
      <section className="bg-[#f1f6fa] py-14 sm:py-20 relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10 fade-up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b-2 border-neutral-300/80">
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#00b4d8] block">
                COMPANY FACTS STRIP
              </span>
              <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-neutral-800 mt-1">
                At a Glance
              </h2>
            </div>
            <p className="text-xs sm:text-sm font-mono text-neutral-500">
              EVION Charging Private Limited • Kerala, India
            </p>
          </div>

          {/* Open Two-Column Flowing Hairline List — Zero Rectangular Cards */}
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16 divide-y divide-neutral-300/75 border-b border-neutral-300/75">
            {COMPANY_FACTS.map((fact) => (
              <div
                key={fact.label}
                className="py-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-6"
              >
                <dt className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-500 shrink-0">
                  {fact.label}
                </dt>
                <dd
                  className={`text-sm sm:text-base font-bold sm:text-right ${
                    fact.value === "[To be supplied]"
                      ? "font-mono text-xs text-neutral-400"
                      : "text-neutral-800"
                  }`}
                >
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 5. MISSION, VISION & BRAND LINE (Diagonal Stacked Paper Planes)     */}
      {/* =================================================================== */}
      <section className="relative bg-[#f1f6fa] overflow-hidden">
        {/* Diagonal Paper Layer 1: Mission on Deep Cyan Paper Sheet */}
        <OrganicPaperHorizon
          fillColor="#00b4d8"
          bgColor="#f1f6fa"
          variant={3}
          heightClass="h-14 sm:h-20"
          className="-mb-[1px]"
        />
        <div className="bg-[#00b4d8] text-white py-14 sm:py-20 relative overflow-hidden">
          {/* Paper Fold Diagonal Crease Light */}
          <div
            className="absolute inset-0 pointer-events-none opacity-25"
            style={{
              background:
                "linear-gradient(122deg, transparent 44%, rgba(0,0,0,0.16) 46.5%, rgba(255,255,255,0.45) 47.5%, transparent 50%)",
            }}
          />
          <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10 fade-up">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
              <div className="lg:col-span-4">
                <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#06283d] block mb-2">
                  02 • MISSION, VISION AND VALUES
                </span>
                <h2 className="font-display font-black text-5xl sm:text-6xl lg:text-7xl uppercase tracking-tight leading-[0.88] text-white">
                  Our
                  <br />
                  Mission
                </h2>
              </div>
              <div className="lg:col-span-8 lg:pt-4">
                <p className="font-montserrat font-extrabold text-xl sm:text-3xl lg:text-[2.1rem] leading-snug text-white drop-shadow-xs max-w-4xl">
                  To build an EV charging network people can trust: stations that are easy to find,
                  easy to use, clearly priced and always supported, run in partnership with local
                  investors and site owners.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Diagonal Paper Layer 2: Vision on Mint Paper Sheet */}
        <OrganicPaperHorizon
          fillColor="#7ee3ce"
          bgColor="#00b4d8"
          variant={4}
          heightClass="h-14 sm:h-20"
          className="-mb-[1px]"
        />
        <div className="bg-[#7ee3ce] text-[#06283d] py-14 sm:py-20 relative overflow-hidden">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10 fade-up">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
              <div className="lg:col-span-8 order-2 lg:order-1">
                <p className="font-montserrat font-extrabold text-xl sm:text-3xl lg:text-[2.1rem] leading-snug text-[#06283d] max-w-4xl">
                  To become India&apos;s most reliable partner-owned EV charging network, growing
                  from 25 stations in Kerala to 500 stations across India.
                </p>
              </div>
              <div className="lg:col-span-4 lg:text-right order-1 lg:order-2">
                <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#06283d]/70 block mb-2">
                  SCALE ROADMAP
                </span>
                <h2 className="font-display font-black text-5xl sm:text-6xl lg:text-7xl uppercase tracking-tight leading-[0.88] text-[#06283d]">
                  Our
                  <br />
                  Vision
                </h2>
              </div>
            </div>
          </div>
        </div>

        {/* Diagonal Paper Layer 3: Sculptural Brand Line Ridge */}
        <OrganicPaperHorizon
          fillColor="#06283d"
          bgColor="#7ee3ce"
          variant={0}
          heightClass="h-12 sm:h-16"
          className="-mb-[1px]"
        />
        <div className="bg-[#06283d] text-white py-14 sm:py-20 relative overflow-hidden">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-8 text-center relative z-10 fade-up">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.25em] text-[#7ee3ce] block mb-4">
              BRAND LINE
            </span>
            <p className="font-montserrat font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-white leading-none">
              Charge Ahead,{" "}
              <span className="text-[#7ee3ce]">Together.</span>
            </p>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 6. WHAT WE STAND FOR — 5 CASCADING TORN-PAPER WAVE STRATA           */}
      {/*    (Zero Cards, Zero Boxes — Pure Stacked Colored Paper Sheets)     */}
      {/* =================================================================== */}
      <section className="relative overflow-hidden bg-white">
        <OrganicPaperHorizon
          fillColor="#ffffff"
          bgColor="#06283d"
          variant={2}
          heightClass="h-12 sm:h-16"
          className="-mb-[1px]"
        />

        {/* Intro Heading Directly on White Sheet */}
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 pt-10 sm:pt-14 pb-8 sm:pb-12 fade-up">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#00b4d8] block">
            OUR FIVE PROMISES
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-neutral-800 mt-1">
            What we stand for
          </h2>
          <div className="w-16 h-1.5 bg-[#00b4d8] mt-3" />
        </div>

        {/* 5 Layered Torn-Paper Strata Stacked Seamlessly */}
        <div>
          {STAND_FOR_PROMISES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={item.num} className="relative">
                {idx > 0 && (
                  <OrganicPaperHorizon
                    fillColor={item.bgColor}
                    bgColor={item.prevBg}
                    variant={item.waveVariant}
                    heightClass="h-12 sm:h-16 lg:h-20"
                    className="-mb-[1px]"
                  />
                )}
                <div
                  style={{ backgroundColor: item.bgColor }}
                  className="py-10 sm:py-14 lg:py-16 relative overflow-hidden"
                >
                  {/* Huge Cutout Watermark Numeral Anchored Directly in Paper Layer */}
                  <span
                    className={`font-display font-black text-[7rem] sm:text-[10rem] lg:text-[13rem] leading-none select-none pointer-events-none absolute top-1/2 -translate-y-1/2 ${
                      item.alignRight
                        ? "left-4 sm:left-10"
                        : "right-4 sm:right-10"
                    } ${item.textDark ? "text-black/[0.045]" : "text-white/[0.12]"}`}
                    aria-hidden="true"
                  >
                    {item.num}
                  </span>

                  <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10 fade-up">
                    <div
                      className={`flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-12 ${
                        item.alignRight
                          ? "md:flex-row-reverse md:text-right"
                          : "text-left"
                      }`}
                    >
                      {/* Unboxed Cutout Icon & Index */}
                      <div
                        className={`flex items-center gap-4 shrink-0 ${
                          item.alignRight ? "md:flex-row-reverse" : ""
                        }`}
                      >
                        <span
                          className="font-display font-black text-3xl sm:text-4xl tracking-tight"
                          style={{ color: item.accentColor }}
                        >
                          {item.num}
                        </span>
                        <span
                          className={`w-10 h-[2px] ${
                            item.textDark ? "bg-neutral-400/60" : "bg-white/50"
                          }`}
                        />
                        <Icon
                          className="w-7 h-7 sm:w-8 sm:h-8 shrink-0"
                          style={{ color: item.accentColor }}
                        />
                      </div>

                      {/* Open Typographic Promise Statement */}
                      <div className="flex-1 max-w-2xl">
                        <h3
                          className={`font-display font-black text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight leading-none ${
                            item.textDark ? "text-neutral-800" : "text-white"
                          }`}
                        >
                          {item.title}
                        </h3>
                        <p
                          className={`text-base sm:text-lg lg:text-xl font-medium mt-2.5 leading-relaxed ${
                            item.textDark ? "text-neutral-600" : "text-white/95"
                          }`}
                        >
                          {item.line}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =================================================================== */}
      {/* 7. BANNER LINE: "Charge while you..." (3 Diagonal Paper Ribbons)    */}
      {/* =================================================================== */}
      <section className="relative bg-[#06283d] text-white overflow-hidden">
        <OrganicPaperHorizon
          fillColor="#06283d"
          bgColor="#00b4d8"
          variant={1}
          heightClass="h-14 sm:h-20"
          className="-mb-[1px]"
        />

        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 pt-10 sm:pt-14 pb-16 sm:pb-24 relative z-10 fade-up">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.22em] text-[#7ee3ce] block mb-8 text-center">
            CHARGE WHILE YOU...
          </span>

          {/* Three Overlapping Slanted Paper-Cut Ribbons (No Rectangular Cards) */}
          <div className="space-y-4 sm:space-y-6 max-w-5xl mx-auto">
            <div
              className="bg-[#00b4d8] text-white px-7 sm:px-12 py-5 sm:py-7 shadow-xl -rotate-1 flex items-center justify-between gap-4"
              style={{
                clipPath: "polygon(0 4%, 99% 0, 97% 100%, 2% 95%)",
              }}
            >
              <span className="font-montserrat font-black text-2xl sm:text-4xl lg:text-5xl tracking-tight">
                Charge while you dine.
              </span>
              <Utensils className="w-7 h-7 sm:w-10 sm:h-10 text-[#7ee3ce] shrink-0" />
            </div>

            <div
              className="bg-[#7ee3ce] text-[#06283d] px-7 sm:px-12 py-5 sm:py-7 shadow-xl rotate-1 flex items-center justify-between gap-4"
              style={{
                clipPath: "polygon(2% 0, 100% 5%, 98% 96%, 0 100%)",
              }}
            >
              <ShoppingBag className="w-7 h-7 sm:w-10 sm:h-10 text-[#06283d] shrink-0" />
              <span className="font-montserrat font-black text-2xl sm:text-4xl lg:text-5xl tracking-tight text-right">
                Charge while you shop.
              </span>
            </div>

            <div
              className="bg-white text-[#06283d] px-7 sm:px-12 py-5 sm:py-7 shadow-xl -rotate-1 flex items-center justify-between gap-4"
              style={{
                clipPath: "polygon(0 3%, 98% 0, 100% 96%, 1% 100%)",
              }}
            >
              <span className="font-montserrat font-black text-2xl sm:text-4xl lg:text-5xl tracking-tight">
                Charge while you stay.
              </span>
              <BedDouble className="w-7 h-7 sm:w-10 sm:h-10 text-[#00b4d8] shrink-0" />
            </div>
          </div>

          {/* Open Call-to-Action Strip (Zero Container Box) */}
          <div className="pt-14 sm:pt-16 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10">
            <Link
              href="/franchise"
              className="group inline-flex items-center gap-3 font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-white hover:text-[#7ee3ce] transition-colors"
            >
              <span className="border-b-4 border-[#00b4d8] group-hover:border-[#7ee3ce] pb-1 transition-colors">
                Explore Franchise Models
              </span>
              <ArrowRight className="w-6 h-6 text-[#7ee3ce] group-hover:translate-x-2 transition-transform" />
            </Link>

            <Link href="/contact">
              <PaperCutBox
                as="span"
                fillColor="#00b4d8"
                className="px-7 py-3 text-white font-display font-black text-sm sm:text-base uppercase tracking-wider cursor-pointer hover:brightness-105"
              >
                Talk to Our Team
              </PaperCutBox>
            </Link>
          </div>
        </div>

        {/* Clean White Torn Edge Transition into Footer */}
        <div className="w-full bg-[#06283d] leading-none -mb-[1px] pointer-events-none relative z-10">
          <TornPaperEdge fillColor="#ffffff" heightClass="h-10 sm:h-14" />
        </div>
      </section>

      {/* =================================================================== */}
      {/* 8. FOOTER                                                           */}
      {/* =================================================================== */}
      <footer className="bg-white text-neutral-600 py-10 px-4 sm:px-8">
        <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
          <div className="flex items-center gap-3">
            <Image
              src="/images/evion-logo.png"
              alt="EVION"
              width={110}
              height={20}
              className="h-5 w-auto object-contain"
              style={{ width: "auto" }}
            />
            <span>© 2026 EVION Charging Private Limited. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-6 font-bold uppercase tracking-wider">
            <Link href="/" className="hover:text-[#00b4d8] transition-colors">
              Home
            </Link>
            <Link href="/franchise" className="hover:text-[#00b4d8] transition-colors">
              Franchise
            </Link>
            <Link href="/contact" className="hover:text-[#00b4d8] transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
