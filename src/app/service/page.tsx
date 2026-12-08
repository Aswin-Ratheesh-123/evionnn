"use client";

import React, { useEffect, useId, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Zap,
  Wrench,
  Activity,
  Handshake,
  Truck,
  Smartphone,
  MapPin,
  PlugZap,
  Gauge,
  CheckCircle2,
} from "lucide-react";
import PaperCutBox from "@/components/PaperCutBox";
import TornPaperEdge from "@/components/TornPaperEdge";

/* -------------------------------------------------------------------------- */
/* Authentic Normal Torn-Paper Contours & Freeform Paper Cutouts              */
/* (Distinct Editorial Accordion/Blueprint Layout — Zero Box-Model Design)    */
/* -------------------------------------------------------------------------- */

/* Organic Hand-Torn Pebble / Paper-Cut Seal (Non-Box Badge) */
const SCALLOP_CLIP =
  "polygon(48% 2%, 66% 4%, 82% 14%, 93% 29%, 98% 48%, 94% 68%, 84% 84%, 68% 95%, 50% 98%, 31% 94%, 15% 84%, 5% 68%, 2% 49%, 6% 30%, 17% 14%, 32% 5%)";

/* Hand-Cut Rough Torn Disc for Step Numbers (Non-Box) */
const TORN_DISC_CLIP =
  "polygon(48% 2%, 67% 4%, 83% 13%, 94% 28%, 98% 47%, 95% 67%, 85% 83%, 69% 94%, 51% 98%, 31% 95%, 16% 85%, 5% 69%, 2% 50%, 6% 31%, 17% 15%, 33% 5%)";

/* Organic Kirigami Curved Fan Arch for Hero Charger Visual */
const FAN_ARCH_CLIP =
  "M 0.04,0.96 L 0.04,0.44 C 0.04,0.14 0.28,0.02 0.56,0.02 C 0.84,0.02 0.96,0.22 0.96,0.48 L 0.94,0.72 L 0.97,0.95 L 0.78,0.97 L 0.54,0.94 L 0.30,0.97 Z";

/* -------------------------------------------------------------------------- */
/* Content Data (Strictly Grounded in User's Provided Content Brief Images)   */
/* -------------------------------------------------------------------------- */

const SERVICES = [
  {
    num: "01",
    title: "Public DC fast charging",
    text: "Up to 120 kW charging for cars, taxis and fleets at highway, city and destination sites.",
    icon: Zap,
    medallionBg: "#00b4d8",
    medallionInk: "#ffffff",
  },
  {
    num: "02",
    title: "Turnkey station set-up",
    text: "Site study, design, approvals, installation and commissioning through our charging network partner.",
    icon: Wrench,
    medallionBg: "#06283d",
    medallionInk: "#7ee3ce",
  },
  {
    num: "03",
    title: "24x7 network operations",
    text: "Our central control room watches every charger, every session and every fault, around the clock.",
    icon: Activity,
    medallionBg: "#7ee3ce",
    medallionInk: "#06283d",
  },
  {
    num: "04",
    title: "Franchise and investment models",
    text: "Own a station, co-invest with EVION, or invest in an EVION-owned station.",
    icon: Handshake,
    medallionBg: "#0086a8",
    medallionInk: "#ffffff",
  },
  {
    num: "05",
    title: "Fleet and corporate charging",
    text: "Charging plans and bulk arrangements for taxi, delivery, logistics and corporate fleets.",
    icon: Truck,
    medallionBg: "#06283d",
    medallionInk: "#ffffff",
  },
  {
    num: "06",
    title: "EVION app",
    text: "Find a station, check availability, start charging and pay in one app.",
    icon: Smartphone,
    medallionBg: "#00b4d8",
    medallionInk: "#ffffff",
  },
];

const STATION_FORMATS = [
  {
    cls: "A",
    name: "Mobility Hub",
    where: "Large sites on highways and city edges",
    offers: "Charging plus food court, shops, ATM and parking",
    pennantColor: "#00b4d8",
    pennantText: "#ffffff",
  },
  {
    cls: "B",
    name: "Public Charging Station",
    where: "Roadside, city and highway-edge sites",
    offers: "Fast charging, petrol-pump style, open to all",
    pennantColor: "#06283d",
    pennantText: "#7ee3ce",
  },
  {
    cls: "C",
    name: "Host Premises",
    where: "Malls, hotels, offices, hospitals, apartments",
    offers: "Charging while you dine, shop, stay or work",
    pennantColor: "#7ee3ce",
    pennantText: "#06283d",
  },
  {
    cls: "D",
    name: "Fleet & Depot",
    where: "Taxi, delivery and bus depots",
    offers: "High-power and overnight charging for fleets",
    pennantColor: "#0086a8",
    pennantText: "#ffffff",
  },
] as const;

const STANDARD_STATION_SPECS = [
  "one 120 kW DC fast charger",
  "metering and distribution panels",
  "canopy",
  "500 sq.ft. bay",
  "CCTV surveillance",
  "battery back-up",
  "EVION branding",
  "160 kVA transformer where the site needs one",
];

const CHARGING_STEPS = [
  {
    step: "1",
    text: "Find a station in the EVION app.",
    icon: MapPin,
    discBg: "#00b4d8",
    discInk: "#ffffff",
  },
  {
    step: "2",
    text: "Plug in and scan or tap Start.",
    icon: PlugZap,
    discBg: "#06283d",
    discInk: "#7ee3ce",
  },
  {
    step: "3",
    text: "Watch the charge live in the app.",
    icon: Gauge,
    discBg: "#7ee3ce",
    discInk: "#06283d",
  },
  {
    step: "4",
    text: "Pay in the app and drive on.",
    icon: CheckCircle2,
    discBg: "#0086a8",
    discInk: "#ffffff",
  },
];

export default function ServicePage() {
  const [activeFormat, setActiveFormat] = useState<"A" | "B" | "C" | "D">("A");
  const archClipId = useId().replace(/[^a-zA-Z0-9]/g, "_");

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
            <span className="text-[#00b4d8] border-b-2 border-[#00b4d8] pb-0.5">
              Service
            </span>
            <Link href="/about" className="hover:text-[#00b4d8] transition-colors">
              About Us
            </Link>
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
      {/* 2. HERO: CONCENTRIC KIRIGAMI PAPER FAN ARCHES ("What we do")        */}
      {/* =================================================================== */}
      <section className="relative bg-[#06283d] text-white pt-10 sm:pt-16 pb-0 overflow-hidden">
        {/* Radial Layered Kirigami Paper Fan Petals in Background */}
        <svg
          viewBox="0 0 1440 600"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none z-0"
          aria-hidden="true"
        >
          <path
            d="M1440,0 L1440,600 L420,600 C540,360 800,120 1240,0 Z"
            fill="#0b3a55"
          />
          <path
            d="M1440,80 L1440,600 L640,600 C740,400 960,210 1320,80 Z"
            fill="#0086a8"
          />
          <path
            d="M1440,180 L1440,600 L860,600 C950,430 1120,290 1440,180 Z"
            fill="#00b4d8"
          />
        </svg>

        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10 pb-12 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Open Typography Field (Zero Boxes) */}
            <div className="lg:col-span-7 space-y-6 fade-up">
              {/* Slanted Hand-Cut Kirigami Flag Eyebrow */}
              <div
                className="inline-block bg-[#7ee3ce] text-[#06283d] font-mono font-black text-[11px] sm:text-xs uppercase tracking-[0.2em] px-6 py-2 shadow-lg"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 95% 50%, 100% 100%, 0 100%)",
                }}
              >
                03 • WHAT WE DO • EVION SERVICES
              </div>

              <h1 className="font-montserrat font-extrabold tracking-tight text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.06] text-white">
                Turnkey EV charging,{" "}
                <span className="text-[#7ee3ce] block sm:inline">
                  handled end-to-end.
                </span>
              </h1>

              <p className="text-base sm:text-lg lg:text-xl text-white/90 font-medium leading-relaxed max-w-2xl">
                EVION handles every step of a charging station, from finding the site to running it
                day and night. Partners invest; we do the rest.
              </p>

              {/* Open Unboxed Quick Jump Anchors */}
              <div className="pt-3 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/20 max-w-xl">
                <a
                  href="#services-list"
                  className="pt-3 text-xs font-mono font-bold uppercase tracking-wider text-[#7ee3ce] hover:text-white transition-colors"
                >
                  ↓ 6 Core Services
                </a>
                <a
                  href="#station-formats"
                  className="pt-3 text-xs font-mono font-bold uppercase tracking-wider text-white/80 hover:text-[#7ee3ce] transition-colors"
                >
                  ↓ 4 Site Classes
                </a>
                <a
                  href="#standard-station"
                  className="pt-3 text-xs font-mono font-bold uppercase tracking-wider text-white/80 hover:text-[#7ee3ce] transition-colors"
                >
                  ↓ 120 kW Spec
                </a>
                <a
                  href="#how-it-works"
                  className="pt-3 text-xs font-mono font-bold uppercase tracking-wider text-white/80 hover:text-[#7ee3ce] transition-colors"
                >
                  ↓ How Charging Works
                </a>
              </div>
            </div>

            {/* Right: Kirigami Arch Photo Mask + Charger Silhouette Diorama */}
            <div className="lg:col-span-5 relative flex justify-center lg:justify-end fade-up-slow fade-delay-1">
              <div className="relative w-full max-w-[380px] sm:max-w-[420px] h-[380px] sm:h-[430px]">
                <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
                  <defs>
                    <clipPath id={archClipId} clipPathUnits="objectBoundingBox">
                      <path d={FAN_ARCH_CLIP} />
                    </clipPath>
                  </defs>
                </svg>

                {/* Mint Offset Kirigami Fan Shadow Behind */}
                <div
                  className="absolute inset-0 translate-x-4 translate-y-4 bg-[#7ee3ce]/90 pointer-events-none"
                  style={{ clipPath: `url(#${archClipId})` }}
                />

                {/* Clipped Lifestyle Photo Backdrop */}
                <div
                  className="relative w-full h-full bg-[#00b4d8] overflow-hidden filter drop-shadow-[0_24px_38px_rgba(0,0,0,0.45)]"
                  style={{ clipPath: `url(#${archClipId})` }}
                >
                  <Image
                    src="/images/evion-station-cafe-plaza-travelers-desktop-wide.jpg"
                    alt="EVION Public DC Fast Charging Station"
                    fill
                    sizes="(max-width: 768px) 380px, 440px"
                    className="object-cover object-center opacity-85"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06283d]/70 via-transparent to-transparent" />
                </div>

                {/* Overlapping Free-Cut 120kW Charger Silhouette Peeking Over Foreground */}
                <div className="absolute -bottom-6 -left-6 sm:-left-10 w-36 sm:w-44 h-48 sm:h-56 pointer-events-none z-20">
                  <Image
                    src="/images/evion-dc-dual-gun-charger.png"
                    alt="EVION 120 kW DC Fast Charger"
                    fill
                    sizes="180px"
                    className="object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.5)]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Normal Authentic Torn Paper Edge Transition into Folded Accordion Services Sheet */}
        <div className="w-full leading-none -mb-6 sm:-mb-9 pointer-events-none relative z-10">
          <TornPaperEdge fillColor="#7ee3ce" heightClass="h-10 sm:h-14" />
        </div>
        <div className="w-full leading-none -mb-[1px] pointer-events-none relative z-20">
          <TornPaperEdge fillColor="#ffffff" flipX={true} heightClass="h-10 sm:h-16" />
        </div>
      </section>

      {/* =================================================================== */}
      {/* 3. CORE SERVICES: ORIGAMI ACCORDION PLEAT FOLDS + SCALLOP MEDALLIONS*/}
      {/*    (Zero Boxes, Zero Card Borders — Pure Folded Paper Sheet)        */}
      {/* =================================================================== */}
      <section
        id="services-list"
        className="relative py-16 sm:py-24 overflow-hidden"
        style={{
          background:
            "repeating-linear-gradient(90deg, #ffffff 0px, #ffffff 240px, #f7fbfd 240px, #f2f8fb 280px, #eaf4f8 300px, #f7fbfd 320px, #ffffff 560px)",
        }}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10">
          {/* Open Section Heading */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b-2 border-neutral-300/75 fade-up">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#00b4d8] block">
                END-TO-END CAPABILITIES
              </span>
              <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-neutral-800 mt-1">
                Our Services
              </h2>
            </div>
            <p className="text-xs sm:text-sm font-mono text-neutral-500 max-w-sm">
              Six core pillars powering every EVION charging hub across Kerala and India.
            </p>
          </div>

          {/* 6 Open Unboxed Editorial Streams with Hand-Cut Kirigami Scallop Seals */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 lg:gap-x-20 gap-y-12 sm:gap-y-16 pt-12 sm:pt-16">
            {SERVICES.map((svc, idx) => {
              const Icon = svc.icon;
              return (
                <div
                  key={svc.num}
                  className={`flex items-start gap-6 sm:gap-8 fade-up ${
                    idx % 2 === 1 ? "md:translate-y-6" : ""
                  }`}
                >
                  {/* Hand-Cut 12-Lobe Scalloped Kirigami Seal (NO Square Box!) */}
                  <div className="relative shrink-0 pt-1">
                    <div
                      className="w-20 h-20 sm:w-24 sm:h-24 flex flex-col items-center justify-center filter drop-shadow-[0_12px_18px_rgba(6,40,61,0.18)]"
                      style={{
                        backgroundColor: svc.medallionBg,
                        color: svc.medallionInk,
                        clipPath: SCALLOP_CLIP,
                      }}
                    >
                      <Icon className="w-6 h-6 sm:w-7 sm:h-7 mb-0.5" />
                      <span className="font-mono font-black text-[10px] tracking-widest opacity-90">
                        {svc.num}
                      </span>
                    </div>
                  </div>

                  {/* Open Flowing Copy Directly on Folded Paper Sheet */}
                  <div className="flex-1 space-y-2 border-b border-dashed border-neutral-300/85 pb-8">
                    <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-neutral-800 leading-tight">
                      {svc.title}
                    </h3>
                    <p className="text-sm sm:text-base lg:text-lg text-neutral-600 leading-relaxed">
                      {svc.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Normal Authentic Torn Paper Edge Transition into Site Classes */}
      <div className="w-full bg-white leading-none -mb-[1px] pointer-events-none relative z-10">
        <TornPaperEdge fillColor="#eef7fa" flipX={true} heightClass="h-10 sm:h-14" />
      </div>

      {/* =================================================================== */}
      {/* 4. STATION FORMATS (4 SITE CLASSES — PENNANTS & OPEN TIMELINE LANES)*/}
      {/* =================================================================== */}
      <section
        id="station-formats"
        className="bg-[#eef7fa] py-16 sm:py-24 relative overflow-hidden"
      >
        {/* Subtle Paper-Cut Skyline Silhouette Across Top Background */}
        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="absolute bottom-0 inset-x-0 w-full h-24 sm:h-36 opacity-[0.07] pointer-events-none text-[#06283d]"
          aria-hidden="true"
        >
          <path
            d="M0,160 L0,110 L90,110 L90,65 L210,65 L210,110 L310,110 L310,80 L450,80 L450,115 L560,115 L560,38 L700,38 L700,115 L840,115 L840,55 L980,55 L980,105 L1120,105 L1120,45 L1290,45 L1290,110 L1440,110 L1440,160 Z"
            fill="currentColor"
          />
        </svg>

        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10 fade-up">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#00b4d8] block">
                STATION FORMATS
              </span>
              <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-neutral-800 mt-1">
                Four Site Classes
              </h2>
            </div>

            {/* Interactive Cut-Paper Filter Pennants (Not Boxes!) */}
            <div className="flex flex-wrap items-center gap-3">
              {STATION_FORMATS.map((fmt) => {
                const active = activeFormat === fmt.cls;
                return (
                  <button
                    key={fmt.cls}
                    type="button"
                    onClick={() => setActiveFormat(fmt.cls)}
                    className={`px-5 py-2 font-display font-black text-sm uppercase tracking-wider transition-all cursor-pointer ${
                      active ? "scale-105 shadow-lg" : "opacity-65 hover:opacity-100"
                    }`}
                    style={{
                      backgroundColor: active ? fmt.pennantColor : "#ffffff",
                      color: active ? fmt.pennantText : "#06283d",
                      clipPath: "polygon(0 0, 92% 0, 100% 50%, 92% 100%, 0 100%, 6% 50%)",
                    }}
                  >
                    Class {fmt.cls}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Open 4-Lane Unboxed Editorial Rows (Divided ONLY by Hairline Ink Rules) */}
          <div className="divide-y divide-neutral-300/80 border-y-2 border-neutral-300/80">
            {STATION_FORMATS.map((fmt) => {
              const isSelected = activeFormat === fmt.cls;
              return (
                <div
                  key={fmt.cls}
                  onMouseEnter={() => setActiveFormat(fmt.cls)}
                  onClick={() => setActiveFormat(fmt.cls)}
                  className={`py-7 sm:py-9 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center transition-all duration-300 cursor-pointer ${
                    isSelected ? "pl-3 sm:pl-5" : "opacity-85 hover:opacity-100"
                  }`}
                >
                  {/* Hand-Cut Paper Pennant Class Flag */}
                  <div className="lg:col-span-2 flex items-center gap-4">
                    <span
                      className="inline-flex items-center justify-center px-5 py-2 font-display font-black text-xl sm:text-2xl uppercase tracking-tight shadow-md transition-transform"
                      style={{
                        backgroundColor: fmt.pennantColor,
                        color: fmt.pennantText,
                        clipPath: "polygon(0 0, 88% 0, 100% 50%, 88% 100%, 0 100%)",
                      }}
                    >
                      Class {fmt.cls}
                    </span>
                  </div>

                  {/* Format Name */}
                  <div className="lg:col-span-3">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-neutral-400 block">
                      Format Name
                    </span>
                    <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-neutral-800">
                      {fmt.name}
                    </h3>
                  </div>

                  {/* Where */}
                  <div className="lg:col-span-3">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#0086a8] block">
                      Where
                    </span>
                    <p className="text-sm sm:text-base font-semibold text-neutral-700 mt-0.5">
                      {fmt.where}
                    </p>
                  </div>

                  {/* What it offers */}
                  <div className="lg:col-span-4">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-neutral-400 block">
                      What it offers
                    </span>
                    <p className="text-sm sm:text-base font-bold text-neutral-800 mt-0.5">
                      {fmt.offers}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Normal Authentic Torn Paper Edge Transition into Blueprint Section */}
      <div className="w-full bg-[#eef7fa] leading-none -mb-[1px] pointer-events-none relative z-10">
        <TornPaperEdge fillColor="#06283d" heightClass="h-10 sm:h-16" />
      </div>

      {/* =================================================================== */}
      {/* 5. STANDARD STATION SPEC (EXPLODED OPEN BLUEPRINT — NO SPEC BOX!)   */}
      {/* =================================================================== */}
      <section
        id="standard-station"
        className="bg-[#06283d] text-white py-16 sm:py-24 relative overflow-hidden"
      >
        {/* Subtle Diagonal Engineering Paper Fold Lines */}
        <div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            background:
              "linear-gradient(125deg, transparent 38%, rgba(126,227,206,0.18) 40%, rgba(255,255,255,0.25) 40.5%, transparent 43%)",
          }}
        />

        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 fade-up">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.22em] text-[#7ee3ce] block">
              HARDWARE &amp; SITE CONFIGURATION
            </span>
            <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white mt-1">
              Standard Station
            </h2>
            <p className="text-xs sm:text-sm font-mono text-white/70 mt-2">
              Every standard EVION site is engineered around a unified 120 kW footprint.
            </p>
          </div>

          {/* Exploded Radial Callouts Flanking Free-Floating Charger Cutout (Zero Boxes!) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
            {/* Left 4 Callout Stems */}
            <div className="lg:col-span-4 space-y-8 fade-up">
              {STANDARD_STATION_SPECS.slice(0, 4).map((spec, idx) => (
                <div
                  key={spec}
                  className="lg:text-right border-b border-dashed border-[#7ee3ce]/35 pb-4 relative"
                >
                  <span className="font-mono text-[11px] font-bold text-[#7ee3ce] uppercase tracking-widest block mb-1">
                    Spec 0{idx + 1}
                  </span>
                  <p className="font-montserrat font-bold text-base sm:text-lg text-white leading-snug">
                    {spec}
                  </p>
                </div>
              ))}
            </div>

            {/* Center Free-Floating Charger Cutout */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center relative py-4 fade-up-slow">
              {/* Soft Paper-Cut Radial Halo Behind Charger (Circular Cutout) */}
              <div
                className="w-64 h-64 sm:w-80 sm:h-80 bg-[#00b4d8]/25 absolute pointer-events-none"
                style={{ clipPath: TORN_DISC_CLIP }}
              />
              <div className="relative w-60 sm:w-72 h-80 sm:h-96 z-10">
                <Image
                  src="/images/evion-dc-dual-gun-charger.png"
                  alt="Standard 120 kW DC Fast Charger Station"
                  fill
                  sizes="300px"
                  className="object-contain drop-shadow-[0_26px_45px_rgba(0,0,0,0.55)]"
                />
              </div>
              <span className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#7ee3ce]">
                120 kW DC Standard Footprint
              </span>
            </div>

            {/* Right 4 Callout Stems */}
            <div className="lg:col-span-4 space-y-8 fade-up fade-delay-1">
              {STANDARD_STATION_SPECS.slice(4, 8).map((spec, idx) => (
                <div
                  key={spec}
                  className="border-b border-dashed border-[#7ee3ce]/35 pb-4 relative"
                >
                  <span className="font-mono text-[11px] font-bold text-[#7ee3ce] uppercase tracking-widest block mb-1">
                    Spec 0{idx + 5}
                  </span>
                  <p className="font-montserrat font-bold text-base sm:text-lg text-white leading-snug">
                    {spec}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Normal Authentic Torn Paper Edge Transition into Light Mint Sheet */}
      <div className="w-full bg-[#06283d] leading-none -mb-[1px] pointer-events-none relative z-10">
        <TornPaperEdge fillColor="#7ee3ce" flipX={true} heightClass="h-10 sm:h-16" />
      </div>

      {/* =================================================================== */}
      {/* 6. HOW CHARGING WORKS (4 STEPS) & ACCEPTED CONNECTORS               */}
      {/*    (Ascending Diagonal Step-Path + Torn Discs — Zero Boxes!)        */}
      {/* =================================================================== */}
      <section
        id="how-it-works"
        className="bg-[#7ee3ce] text-[#06283d] py-16 sm:py-24 relative overflow-hidden"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10">
          <div className="max-w-2xl mb-14 sm:mb-16 fade-up">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#06283d]/75 block">
              DRIVER EXPERIENCE
            </span>
            <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-[#06283d] mt-1">
              How charging works
            </h2>
            <p className="text-sm sm:text-base font-bold text-[#06283d]/80 mt-2">
              Four simple steps from arrival to departure.
            </p>
          </div>

          {/* 4-Step Diagonal Stepped Trajectory (No Boxes!) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 relative">
            {CHARGING_STEPS.map((s, idx) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.step}
                  className={`flex flex-col items-start fade-up ${
                    idx === 1
                      ? "lg:mt-8"
                      : idx === 2
                      ? "lg:mt-16"
                      : idx === 3
                      ? "lg:mt-24"
                      : ""
                  }`}
                >
                  {/* Rough Torn Circular Disc (Zero Rectangular Card) */}
                  <div className="flex items-center gap-4 mb-5">
                    <div
                      className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center filter drop-shadow-[0_10px_18px_rgba(6,40,61,0.22)]"
                      style={{
                        backgroundColor: s.discBg,
                        color: s.discInk,
                        clipPath: TORN_DISC_CLIP,
                      }}
                    >
                      <span className="font-display font-black text-3xl sm:text-4xl leading-none">
                        {s.step}
                      </span>
                    </div>
                    <Icon className="w-6 h-6 text-[#06283d]" />
                  </div>

                  {/* Open Step Copy */}
                  <div className="border-t-2 border-[#06283d]/25 pt-4 w-full">
                    <p className="font-montserrat font-extrabold text-xl sm:text-2xl leading-snug text-[#06283d]">
                      {s.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Perforated Open Strip: Accepted Connectors & Payment Methods */}
          <div className="mt-16 sm:mt-24 pt-8 border-t-2 border-dashed border-[#06283d]/30 flex flex-col md:flex-row md:items-center justify-between gap-6 fade-up">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#06283d]/70 block">
                COMPATIBILITY &amp; CHECKOUT
              </span>
              <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#06283d] mt-1">
                Accepted connectors and payment methods
              </h3>
            </div>
            <div
              className="inline-block bg-white text-[#06283d] font-mono font-bold text-xs sm:text-sm px-7 py-3 shadow-md"
              style={{
                clipPath: "polygon(3% 0, 100% 4%, 97% 100%, 0 95%)",
              }}
            >
              [To be supplied]
            </div>
          </div>

          {/* Open Call-to-Action Links */}
          <div className="mt-14 pt-8 border-t border-[#06283d]/15 flex flex-col sm:flex-row items-center justify-between gap-6 fade-up">
            <Link
              href="/franchise"
              className="group inline-flex items-center gap-3 font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#06283d] hover:text-white transition-colors"
            >
              <span className="border-b-4 border-[#06283d] group-hover:border-white pb-1 transition-colors">
                Partner &amp; Own a Station
              </span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </Link>

            <Link href="/contact">
              <PaperCutBox
                as="span"
                fillColor="#06283d"
                className="px-7 py-3 text-white font-display font-black text-sm sm:text-base uppercase tracking-wider cursor-pointer hover:brightness-110"
              >
                Talk to Our Team
              </PaperCutBox>
            </Link>
          </div>
        </div>
      </section>

      {/* Torn Paper Edge Transition into White Footer */}
      <div className="w-full bg-[#7ee3ce] leading-none -mb-[1px] pointer-events-none relative z-10">
        <TornPaperEdge fillColor="#ffffff" heightClass="h-10 sm:h-14" />
      </div>

      {/* =================================================================== */}
      {/* 7. FOOTER                                                           */}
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
            <Link href="/about" className="hover:text-[#00b4d8] transition-colors">
              About Us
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
