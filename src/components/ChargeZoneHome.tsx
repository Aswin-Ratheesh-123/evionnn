"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ExternalLink,
  MapPin,
  Zap,
  ShieldCheck,
  Building2,
  Calendar,
  ChevronRight,
  Phone,
  Mail,
  User,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import TornPaperEdge from "@/components/TornPaperEdge";
import PaperCutBox from "@/components/PaperCutBox";
import TornPaperCard from "@/components/TornPaperCard";
import FloatingHeader from "@/components/FloatingHeader";

interface ChargeZoneHomeProps {
  onOpenFranchiseModal: () => void;
}

export default function ChargeZoneHome({ onOpenFranchiseModal }: ChargeZoneHomeProps) {
  const [selectedClass, setSelectedClass] = useState<"A" | "B" | "C" | "D" | "E">("A");
  const [activeStationIdx, setActiveStationIdx] = useState(0);
  const [mapWidthBucket, setMapWidthBucket] = useState(0);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const lastMapWidthRef = useRef(0);
  const [activeChargeMode, setActiveChargeMode] = useState<"app" | "auto" | "rfid">("app");
  const chargeModeRefs = useRef<Record<"app" | "auto" | "rfid", HTMLDivElement | null>>({
    app: null,
    auto: null,
    rfid: null,
  });

  const GRID_STATIONS = [
    {
      id: "kannur",
      name: "Evion Kannur Superhub",
      city: "Kannur",
      highway: "NH-66 Malabar Spine",
      power: "120kW DC",
      guns: "2 / 2 Guns Online",
      address: "NH-66 Thazhe Chovva, Kannur, Kerala",
      mapQuery: "Kannur, Kerala",
      lat: 11.8745,
      lng: 75.3704,
    },
    {
      id: "kasaragod",
      name: "Evion Kasaragod Hub",
      city: "Kasaragod",
      highway: "NH-66 North Gateway",
      power: "120kW DC",
      guns: "2 / 2 Guns Online",
      address: "NH-66 Vidyanagar, Kasaragod, Kerala",
      mapQuery: "Kasaragod, Kerala",
      lat: 12.4996,
      lng: 74.9869,
    },
    {
      id: "wayanad",
      name: "Evion Wayanad Gateway",
      city: "Wayanad",
      highway: "NH-766 Foothills",
      power: "120kW DC",
      guns: "2 / 2 Guns Online",
      address: "NH-766 Kalpetta Bypass, Wayanad, Kerala",
      mapQuery: "Kalpetta, Wayanad, Kerala",
      lat: 11.6103,
      lng: 76.0828,
    },
    {
      id: "kozhikode",
      name: "Evion Malabar Coast Hub",
      city: "Kozhikode",
      highway: "NH-66 Malabar Spine",
      power: "120kW DC",
      guns: "2 / 2 Guns Online",
      address: "Beach Road & Mini Bypass, Kozhikode, Kerala",
      mapQuery: "Kozhikode, Kerala",
      lat: 11.2588,
      lng: 75.7804,
    },
    {
      id: "malappuram",
      name: "Evion Malappuram Hub",
      city: "Malappuram",
      highway: "NH-66 Corridor",
      power: "120kW DC",
      guns: "2 / 2 Guns Online",
      address: "NH-66 Kottakkal Junction, Malappuram, Kerala",
      mapQuery: "Malappuram, Kerala",
      lat: 11.0046,
      lng: 76.0044,
    },
    {
      id: "palakkad",
      name: "Evion Palakkad Gateway",
      city: "Palakkad",
      highway: "NH-544 Gateway",
      power: "180kW DC",
      guns: "3 / 4 Guns Online",
      address: "NH-544 Chandranagar Bypass, Palakkad, Kerala",
      mapQuery: "Palakkad, Kerala",
      lat: 10.7867,
      lng: 76.6548,
    },
    {
      id: "thrissur",
      name: "Evion Mannuthy Superhub",
      city: "Thrissur",
      highway: "NH-544 Corridor",
      power: "180kW DC",
      guns: "4 / 4 Guns Online",
      address: "Highway Food Street Complex, Mannuthy, Thrissur",
      mapQuery: "Mannuthy, Thrissur, Kerala",
      lat: 10.5303,
      lng: 76.2650,
    },
    {
      id: "ernakulam",
      name: "Evion Superhub Edappally",
      city: "Ernakulam",
      highway: "NH-66 / NH-544 Junction",
      power: "180kW DC",
      guns: "3 / 4 Guns Online",
      address: "Near Lulu Mall, Edappally, Kochi, Ernakulam",
      mapQuery: "Edappally, Kochi, Ernakulam, Kerala",
      lat: 10.0261,
      lng: 76.3125,
    },
    {
      id: "idukki",
      name: "Evion Tea Highlands Hub",
      city: "Idukki",
      highway: "NH-85 Hill Corridor",
      power: "60kW DC + 22kW AC",
      guns: "2 / 3 Guns Online",
      address: "Munnar Corridor, Idukki, Kerala",
      mapQuery: "Munnar, Idukki, Kerala",
      lat: 10.0889,
      lng: 77.0595,
    },
    {
      id: "kottayam",
      name: "Evion Kottayam Hub",
      city: "Kottayam",
      highway: "MC Road Spine",
      power: "120kW DC",
      guns: "2 / 2 Guns Online",
      address: "MC Road Nagampadam, Kottayam, Kerala",
      mapQuery: "Kottayam, Kerala",
      lat: 9.5916,
      lng: 76.5222,
    },
    {
      id: "alappuzha",
      name: "Evion Cherthala Waypoint",
      city: "Alappuzha",
      highway: "NH-66 Coastal Route",
      power: "120kW DC",
      guns: "2 / 2 Guns Online",
      address: "NH-66 Cherthala Bypass, Alappuzha, Kerala",
      mapQuery: "Alappuzha, Kerala",
      lat: 9.6836,
      lng: 76.3360,
    },
    {
      id: "pathanamthitta",
      name: "Evion Pathanamthitta Hub",
      city: "Pathanamthitta",
      highway: "Central Travancore Route",
      power: "120kW DC",
      guns: "2 / 2 Guns Online",
      address: "TK Road Junction, Pathanamthitta, Kerala",
      mapQuery: "Pathanamthitta, Kerala",
      lat: 9.2648,
      lng: 76.7870,
    },
    {
      id: "kollam",
      name: "Evion Kollam Coastal Hub",
      city: "Kollam",
      highway: "NH-66 Bypass",
      power: "120kW DC",
      guns: "2 / 2 Guns Online",
      address: "Chinnakada NH-66 Bypass, Kollam, Kerala",
      mapQuery: "Kollam, Kerala",
      lat: 8.8932,
      lng: 76.6141,
    },
    {
      id: "thiruvananthapuram",
      name: "Evion Flagship Technopark",
      city: "Thiruvananthapuram",
      highway: "NH-66 Bypass",
      power: "180kW DC",
      guns: "3 / 4 Guns Online",
      address: "Opposite Technopark Phase 3 Gate, Thiruvananthapuram",
      mapQuery: "Technopark Phase 3, Thiruvananthapuram, Kerala",
      lat: 8.5499,
      lng: 76.8794,
    },
  ];

  const activeStation = GRID_STATIONS[activeStationIdx] || GRID_STATIONS[0];

  const STATION_FORMATS = {
    A: {
      name: "Evion Hub",
      where: "Large sites on highways and city edges",
      offers: "Charging plus food court, shops, ATM and parking",
    },
    B: {
      name: "Evion Express",
      where: "Roadside, city and highway-edge sites",
      offers: "Fast charging, petrol-pump style, open to all",
    },
    C: {
      name: "Host Premises",
      where: "Malls, hotels, offices, hospitals, apartments",
      offers: "Charging while you dine, shop, stay or work",
    },
    D: {
      name: "Fleet & Depot",
      where: "Taxi, delivery and bus depots",
      offers: "High-power and overnight charging for fleets",
    },
    E: {
      name: "Evion Spark",
      where: "Cafes, colleges, markets and high-footfall spots",
      offers: "Dedicated two-wheeler charging on specific spots",
    },
  } as const;

  // Luxury Slow Fade-Up Scroll & Entrance Animation Observer
  useEffect(() => {
    if (typeof window === "undefined") return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll(".fade-up, .fade-up-slow").forEach((el) => {
        el.classList.add("in-view");
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    const elements = document.querySelectorAll(".fade-up, .fade-up-slow");
    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        requestAnimationFrame(() => {
          setTimeout(() => el.classList.add("in-view"), 60);
        });
      } else {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, []);

  // Mobile scroll-linked spotlight for 01 / 02 / 03 in Plug In. Tap. Or Go.
  useEffect(() => {
    if (typeof window === "undefined") return;

    const mobileObserver = new IntersectionObserver(
      (entries) => {
        if (window.innerWidth >= 768) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const mode = entry.target.getAttribute("data-charge-mode") as
              | "app"
              | "auto"
              | "rfid"
              | null;
            if (mode) setActiveChargeMode(mode);
          }
        });
      },
      {
        threshold: 0.35,
        rootMargin: "-20% 0px -25% 0px",
      }
    );

    (["app", "auto", "rfid"] as const).forEach((m) => {
      const node = chargeModeRefs.current[m];
      if (node) mobileObserver.observe(node);
    });

    return () => mobileObserver.disconnect();
  }, []);

  // Re-initialize Google Maps embed cleanly when viewport switches between desktop and mobile
  useEffect(() => {
    const el = mapContainerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;

    let timer: ReturnType<typeof setTimeout>;
    const ro = new ResizeObserver((entries) => {
      const width = Math.round(entries[0]?.contentRect.width || 0);
      if (!width) return;
      if (lastMapWidthRef.current === 0) {
        lastMapWidthRef.current = width;
        return;
      }
      if (Math.abs(width - lastMapWidthRef.current) > 24) {
        lastMapWidthRef.current = width;
        clearTimeout(timer);
        timer = setTimeout(() => {
          setMapWidthBucket((n) => n + 1);
        }, 200);
      }
    });

    ro.observe(el);
    return () => {
      clearTimeout(timer);
      ro.disconnect();
    };
  }, []);

  // Reusable Hero Media Collage with Authentic Paper Cut Border & Deckle Edge
  const heroMediaCollage = (
    <div className="relative flex flex-col items-center lg:items-end w-full pt-0 lg:pt-16">
      {/* Primary Cutout Media Card with Hand-Torn Deckle Matte Aligned to Right on Desktop */}
      <div className="relative w-full max-w-[330px] sm:max-w-[360px] md:max-w-[390px] lg:max-w-[420px] xl:max-w-[450px] group lg:mr-24 xl:mr-36">
        {/* Hand-Torn Paper Cut Photographic Print Card with Authentic Deckle Matte */}
        <TornPaperCard className="w-full aspect-[316/468]">
          <Image
            src="/images/hero-station-charger-family-v5.jpg"
            alt="EVION Highway Superhub Fast Charging with MG ZS EV in Kerala"
            fill
            sizes="(max-width: 768px) 100vw, 450px"
            className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
        </TornPaperCard>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white text-neutral-700 selection:bg-[#00b4d8] selection:text-white font-sans antialiased overflow-x-hidden">
      {/* ========================================================================= */}
      {/* 1. TOP NAVBAR (Floating Frosted Glass Pill matching Reference)            */}
      {/* ========================================================================= */}
      <FloatingHeader
        items={[
          { label: "Home", href: "/", active: true },
          { label: "What We Do", href: "/service" },
          { label: "About Us", href: "/about" },
          { label: "Franchise", href: "/franchise" },
          { label: "Contact", href: "/contact" },
        ]}
        ctaLabel="PARTNER WITH US"
        onCtaClick={onOpenFranchiseModal}
      />

      {/* ========================================================================= */}
      {/* 2. HERO SECTION (Exact Reference: Red Block, Torn Edge, Sky Blue Wash)    */}
      {/* ========================================================================= */}
      <section className="relative z-20 w-full overflow-x-clip bg-[#00b4d8]">
        {/* Subtle Diagonal Paper Crease across Hero Canvas */}
        <div
          className="absolute inset-0 pointer-events-none z-0 opacity-20"
          style={{
            background: "linear-gradient(125deg, transparent 40%, rgba(0,0,0,0.15) 42.5%, rgba(255,255,255,0.3) 43.5%, transparent 45%)",
          }}
        />

        {/* Authentic Kerala Cultural Heritage Line Art Motif Overlay */}
        <div className="absolute top-0 inset-x-0 h-[380px] sm:h-[460px] md:h-[520px] lg:h-[580px] xl:h-[640px] pointer-events-none z-0 overflow-hidden opacity-30 sm:opacity-35 select-none">
          <Image
            src="/images/kerala-cultural-overlay.png"
            alt="Kerala Cultural Heritage Line Art and Map Motif"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Upper Turquoise Canvas: Bold Headline + Mobile Overhanging Poster Stack + Desktop Media Collage */}
        <div className="max-w-[1480px] xl:max-w-[1520px] mx-auto px-4 sm:px-8 pt-24 sm:pt-28 lg:pt-28 pb-0 lg:pb-14 relative z-30">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            {/* Left Column: Bold Headline Typography + Mobile Poster CTA Block */}
            <div className="lg:col-span-6 text-white relative">
              <div className="relative block lg:inline-block ml-2 sm:ml-8 md:ml-12 lg:ml-14 xl:ml-16 mt-8 sm:mt-14 md:mt-16 lg:mt-24 xl:mt-28">
                <h1 className="font-montserrat font-extrabold tracking-tight text-2xl sm:text-3xl md:text-4xl lg:text-[2.65rem] xl:text-[3.25rem] leading-[1.08] sm:leading-[1.05] select-none relative z-0 pb-4 sm:pb-6 lg:pb-8">
                  <span className="block text-white animate-hero-line animate-hero-line-1">
                    Be a part of India&apos;s
                  </span>
                  <span className="block text-white mt-1.5 sm:mt-2 lg:mt-2.5 animate-hero-line animate-hero-line-2">
                    fast-growing
                  </span>
                  <span className="block text-[#7ee3ce] drop-shadow-sm whitespace-nowrap mt-2 sm:mt-2.5 lg:mt-3.5 animate-hero-line animate-hero-line-3">
                    EV Charging Network
                  </span>
                </h1>

                {/* Mobile Only: Reference Poster Stacked Black Cutouts + White APPLY Button + Links */}
                <div className="lg:hidden mt-3 space-y-5 relative z-10">
                  {/* Two Stacked Black Cutout Strips */}
                  <div className="flex flex-col items-start gap-2.5">
                    <span className="inline-block bg-[#111111] text-white font-mono font-bold text-xl sm:text-2xl uppercase tracking-[0.14em] px-4 py-2 -rotate-[0.6deg] shadow-[0_6px_16px_rgba(0,0,0,0.22)] animate-reveal-ltr animate-reveal-ltr-delay-1">
                      HOW WILL
                    </span>
                    <span className="inline-block bg-[#111111] text-white font-mono font-bold text-xl sm:text-2xl uppercase tracking-[0.14em] px-4 py-2 rotate-[0.4deg] shadow-[0_6px_16px_rgba(0,0,0,0.22)] animate-reveal-ltr animate-reveal-ltr-delay-2">
                      YOU CHARGE?
                    </span>
                  </div>

                  {/* White Rectangular APPLY Button + Stacked White Arrow Links */}
                  <div className="pt-2 flex items-center gap-5 fade-up fade-delay-2">
                    <button
                      type="button"
                      onClick={onOpenFranchiseModal}
                      className="px-7 py-3.5 bg-white hover:bg-[#f1f6fa] text-[#00b4d8] font-display font-black text-base sm:text-lg tracking-widest uppercase shadow-[0_10px_24px_rgba(6,40,61,0.22)] active:scale-95 transition-all cursor-pointer shrink-0"
                    >
                      APPLY
                    </button>

                    <div className="flex flex-col gap-1.5 text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-white">
                      <a href="#network" className="inline-flex items-center gap-1.5 hover:text-[#7ee3ce] transition-colors">
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                        <span>EXPLORE STATIONS</span>
                      </a>
                      <Link href="/franchise" className="inline-flex items-center gap-1.5 hover:text-[#7ee3ce] transition-colors">
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                        <span>GET INFO</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mobile Only: Hero Photo Card Starting in Turquoise Block & Overhanging into Sky Band */}
              <div className="lg:hidden relative mt-10 mx-auto max-w-[330px] sm:max-w-[360px] -mb-[260px] sm:-mb-[290px] z-40 fade-up-slow">
                {heroMediaCollage}
              </div>
            </div>

            {/* Right Column (Desktop): Hero Media Collage Overhanging the Paper Cut matching OSU Reference */}
            <div className="hidden lg:flex lg:col-span-6 relative flex-col items-center lg:items-end w-full pt-8 lg:pt-16 xl:pt-24 -mb-[420px] lg:-mb-[450px] xl:-mb-[480px] z-40 pr-0 lg:pr-0 xl:pr-2 fade-up-slow fade-delay-2">
              {heroMediaCollage}
            </div>
          </div>
        </div>

        {/* Mobile Only: Mid Sky-Cyan Paper Layer Behind Overhanging Bottom Half of Photo */}
        <div className="lg:hidden relative z-10 bg-[#00b4d8]">
          <div className="w-full leading-none -mb-[1px] pointer-events-none">
            <TornPaperEdge fillColor="#67d5ea" heightClass="h-10" />
          </div>
          <div className="bg-[#67d5ea] pt-[272px] sm:pt-[304px] pb-4" />
          <div className="w-full bg-[#67d5ea] leading-none -mb-[1px] pointer-events-none">
            <TornPaperEdge fillColor="#f1f6fa" flipX heightClass="h-11" />
          </div>
        </div>

        {/* Desktop Only: Authentic Torn Paper Cutting Edge in the Middle */}
        <div className="hidden lg:block w-full bg-[#00b4d8] leading-none -mb-[1px] pointer-events-none relative z-10 -mt-2.5">
          <TornPaperEdge fillColor="#f1f6fa" heightClass="h-16" className="z-10" />
        </div>

        {/* Desktop Only Lower White Paper Area: HOW WILL YOU CHARGE + Action Buttons */}
        <div className="hidden lg:block w-full bg-[#f1f6fa] relative z-20 pt-1 pb-24 xl:pb-28 px-8">
          <div className="max-w-[1480px] xl:max-w-[1520px] mx-auto">
            <div className="grid grid-cols-12 gap-10 items-start">
              {/* Desktop Only Left Column: High-Contrast Black Block Tags & Action Buttons */}
              <div className="col-span-6 space-y-3.5 -mt-2 ml-14 xl:ml-16">
                {/* High-Contrast Grey Block Tags with Paper Cut Background Box */}
                <div className="flex flex-wrap gap-2.5">
                  <PaperCutBox
                    as="span"
                    fillColor="#525252"
                    className="px-3.5 py-1.5 text-white font-poster text-2xl uppercase tracking-tight animate-reveal-ltr animate-reveal-ltr-delay-1"
                  >
                    HOW WILL
                  </PaperCutBox>
                  <PaperCutBox
                    as="span"
                    fillColor="#525252"
                    className="px-3.5 py-1.5 text-white font-poster text-2xl uppercase tracking-tight animate-reveal-ltr animate-reveal-ltr-delay-2"
                  >
                    YOU CHARGE?
                  </PaperCutBox>
                </div>

                {/* Action Buttons & Quick Nav Links */}
                <div className="pt-2 flex flex-wrap items-center gap-6 fade-up fade-delay-2">
                  <PaperCutBox
                    as="button"
                    onClick={onOpenFranchiseModal}
                    fillColor="#00b4d8"
                    className="px-8 py-3.5 text-white font-display font-black text-base uppercase tracking-wider hover:-translate-y-0.5 hover:brightness-105 active:scale-95 cursor-pointer shadow-xl"
                  >
                    APPLY FOR FRANCHISE
                  </PaperCutBox>

                  <div className="flex items-center gap-4 text-sm font-bold uppercase tracking-wider text-[#00b4d8]">
                    <a href="#network" className="hover:underline hover:text-[#0077b6] flex items-center gap-1">
                      <span>&gt; EXPLORE STATIONS</span>
                    </a>
                    <Link href="/franchise" className="hover:underline hover:text-[#0077b6] flex items-center gap-1">
                      <span>&gt; GET INFO</span>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Desktop Spacer (6 columns) */}
              <div className="col-span-6 pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. SECTION: WHY EVION? (India Gate Artwork Full-Bleed Background)          */}
      {/* ========================================================================= */}
      <section id="why-evion" className="relative z-10 pt-8 sm:pt-12 lg:pt-28 pb-0 lg:pb-16 overflow-hidden bg-[#f1f6fa]">
        {/* Desktop Full-Bleed Background Image (Left 58% Clear for India Gate) */}
        <div className="hidden lg:block absolute inset-0 z-0 pointer-events-none">
          <div className="relative w-full h-full lg:translate-x-12 xl:translate-x-20">
            <Image
              src="/images/why-evion-india-gate.jpg"
              alt="India Gate Landmark Watercolor Background - EVION Infrastructure"
              fill
              priority
              sizes="100vw"
              className="object-cover object-bottom"
            />
          </div>
          {/* Soft Left Edge Blend so desktop rightward shift melts smoothly into #f1f6fa */}
          <div className="hidden lg:block absolute inset-y-0 left-0 lg:w-36 xl:w-44 bg-gradient-to-r from-[#f1f6fa] via-[#f1f6fa] via-50% to-transparent pointer-events-none" />
          {/* Directional protective watercolor wash: clear on left (58%+) to showcase India Gate, soft on far right so text never mixes */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent via-58% to-white/90 lg:to-white/95" />
          {/* Upper Section Fade: Smooth gradient fade from upper paper surface into India Gate artwork */}
          <div className="absolute inset-x-0 top-0 h-36 sm:h-48 md:h-60 bg-gradient-to-b from-[#f1f6fa] via-[#f1f6fa]/80 to-transparent pointer-events-none" />
          {/* Lower Section Fade: Seamless watercolor mist blend into What We Do section */}
          <div className="absolute inset-x-0 bottom-0 h-24 sm:h-32 md:h-36 bg-gradient-to-t from-[#f1f6fa] via-[#f1f6fa]/85 via-45% to-transparent pointer-events-none" />
        </div>

        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10">
          {/* Section Header: Grey Styling */}
          <div className="mb-8 sm:mb-12 fade-up">
            <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight text-neutral-600">
              Why EVION?
            </h2>
            <div className="w-16 sm:w-20 h-1.5 bg-neutral-400 mt-2" />
          </div>

          {/* 2-Column Arrangement: Left 58% clear for India Gate, Right 42% dedicated for editorial text */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center lg:min-h-[520px]">
            {/* Left Column Spacer: Keeps the entire left 50%-58% clear for India Gate */}
            <div className="hidden lg:block lg:col-span-6 xl:col-span-7" />

            {/* Right Column: Moved far to the right edge */}
            <div className="lg:col-span-6 xl:col-span-5 flex flex-col items-start lg:items-end">
              <div className="w-full max-w-lg xl:max-w-xl space-y-8 sm:space-y-10 fade-up fade-delay-1">
                {/* Lead Editorial Paragraph in Grey */}
                <div className="space-y-3">
                  <p className="text-base sm:text-lg text-neutral-600 leading-relaxed font-medium">
                    <strong className="font-bold text-neutral-700">
                      Ranked No. 1 for High-Speed EV Infrastructure and Arterial Network Reliability across Kerala
                    </strong>{" "}
                    (Clean Mobility Index, 2026), EVION is a place that&apos;s big on opportunity and making a difference. There are countless reasons to join the EVION franchise family, and we can&apos;t wait to welcome you as a hub partner so you can make meaningful returns and build Kerala&apos;s clean energy future.
                  </p>
                </div>

                {/* Prominent Action Links with Arrows & Grey Underlines */}
                <div className="flex flex-col space-y-5 sm:space-y-6">
                  <Link
                    href="/franchise"
                    className="group inline-flex items-center font-display font-black text-2xl sm:text-3xl md:text-4xl uppercase tracking-tight text-neutral-600 hover:text-neutral-800 transition-colors"
                  >
                    <span className="border-b-4 sm:border-b-[5px] border-neutral-400 group-hover:border-neutral-500 pb-1 transition-colors">
                      300+ ARTERIAL HIGHWAY BAYS &amp; HUBS
                    </span>
                    <ArrowRight className="w-6 h-6 sm:w-7 sm:h-7 ml-3 text-neutral-500 group-hover:text-neutral-700 group-hover:translate-x-2 transition-all" />
                  </Link>

                  <Link
                    href="/franchise"
                    className="group inline-flex items-center font-display font-black text-2xl sm:text-3xl md:text-4xl uppercase tracking-tight text-neutral-600 hover:text-neutral-800 transition-colors"
                  >
                    <span className="border-b-4 sm:border-b-[5px] border-neutral-400 group-hover:border-neutral-500 pb-1 transition-colors">
                      180kW DUAL GUN CCS FAST CHARGING
                    </span>
                    <ArrowRight className="w-6 h-6 sm:w-7 sm:h-7 ml-3 text-neutral-500 group-hover:text-neutral-700 group-hover:translate-x-2 transition-all" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Only: India Gate Artwork Placed Below Text so It Is Fully Visible */}
        <div className="lg:hidden relative w-full h-72 sm:h-96 mt-6 overflow-hidden pointer-events-none">
          <Image
            src="/images/why-evion-india-gate.jpg"
            alt="India Gate Landmark Watercolor Background - EVION Infrastructure"
            fill
            sizes="100vw"
            className="object-cover object-[28%_bottom]"
          />
          <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#f1f6fa] via-[#f1f6fa]/75 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#f1f6fa] via-[#f1f6fa]/75 to-transparent" />
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3B. SECTION: WHAT WE DO (Taj Mahal Artwork Full-Bleed Background)         */}
      {/* ========================================================================= */}
      <section id="what-we-do" className="relative z-10 pt-8 sm:pt-12 pb-0 lg:pb-40 overflow-hidden bg-[#f1f6fa]">
        {/* Desktop Full-Bleed Background Image (Right 58% Clear for Taj Mahal) */}
        <div className="hidden lg:block absolute inset-0 z-0 pointer-events-none">
          <Image
            src="/images/what-we-do-taj-mahal.jpg"
            alt="Taj Mahal Landmark Watercolor Background - EVION Services & Turnkey Network"
            fill
            priority
            sizes="100vw"
            className="object-cover object-bottom"
          />
          {/* Directional protective watercolor wash: clear on right (55%+) to showcase Taj Mahal, soft on left so text stays crisp */}
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent via-55% to-white/90 lg:to-white/95" />
          {/* Upper Section Fade: Exact matching #f1f6fa mist blend from Why EVION into Taj Mahal sky */}
          <div className="absolute inset-x-0 top-0 h-24 sm:h-32 md:h-36 bg-gradient-to-b from-[#f1f6fa] via-[#f1f6fa]/85 via-45% to-transparent pointer-events-none" />
          {/* Lower Section Fade: Soft blend into white stats mosaic section */}
          <div className="absolute inset-x-0 bottom-0 h-28 sm:h-36 bg-gradient-to-t from-white via-white/70 to-transparent pointer-events-none" />
        </div>

        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10">
          {/* Section Header: Aligned Upper-Right above Taj Mahal */}
          <div className="mb-6 sm:mb-10 flex flex-col items-end text-right fade-up">
            <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight text-neutral-600">
              What We Do
            </h2>
            <div className="w-16 sm:w-20 h-1.5 bg-neutral-400 mt-2" />
          </div>

          {/* 2-Column Arrangement: Left 42% editorial content, Right 58% clear for Taj Mahal */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center lg:min-h-[520px]">
            {/* Left Column: Curated Services Summary, Key Capabilities & Station Formats */}
            <div className="lg:col-span-6 xl:col-span-5 flex flex-col items-start">
              <div className="w-full max-w-lg xl:max-w-xl space-y-8 sm:space-y-10 fade-up fade-delay-1">
                {/* Lead Editorial Intro */}
                <div className="space-y-3">
                  <p className="text-base sm:text-lg text-neutral-600 leading-relaxed font-medium">
                    <strong className="font-bold text-neutral-700">
                      EVION handles every step of a charging station, from finding the site to running it day and night.
                    </strong>{" "}
                    Partners invest; we do the rest — delivering public DC fast charging up to 120 kW, turnkey station set-up, 24x7 central network operations, fleet plans, and the EVION app.
                  </p>
                </div>

                {/* Two Prominent Action Links with Arrows & Grey Underlines (Matching Why EVION) */}
                <div className="flex flex-col space-y-5 sm:space-y-6">
                  <Link
                    href="/franchise"
                    className="group inline-flex items-center font-display font-black text-2xl sm:text-3xl md:text-4xl uppercase tracking-tight text-neutral-600 hover:text-neutral-800 transition-colors"
                  >
                    <span className="border-b-4 sm:border-b-[5px] border-neutral-400 group-hover:border-neutral-500 pb-1 transition-colors">
                      TURNKEY SET-UP &amp; 24x7 OPS
                    </span>
                    <ArrowRight className="w-6 h-6 sm:w-7 sm:h-7 ml-3 text-neutral-500 group-hover:text-neutral-700 group-hover:translate-x-2 transition-all" />
                  </Link>

                  <Link
                    href="/franchise"
                    className="group inline-flex items-center font-display font-black text-2xl sm:text-3xl md:text-4xl uppercase tracking-tight text-neutral-600 hover:text-neutral-800 transition-colors"
                  >
                    <span className="border-b-4 sm:border-b-[5px] border-neutral-400 group-hover:border-neutral-500 pb-1 transition-colors">
                      120kW DC &amp; FLEET CHARGING
                    </span>
                    <ArrowRight className="w-6 h-6 sm:w-7 sm:h-7 ml-3 text-neutral-500 group-hover:text-neutral-700 group-hover:translate-x-2 transition-all" />
                  </Link>
                </div>

                {/* Compact Station Formats Selector */}
                <div className="pt-2 w-full space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    {(["A", "B", "C", "D", "E"] as const).map((cls) => {
                      const active = selectedClass === cls;
                      return (
                        <button
                          key={cls}
                          type="button"
                          onClick={() => setSelectedClass(cls)}
                          className={`pl-4 pr-6 py-2 text-[11px] sm:text-xs font-display font-black uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap shadow-xs ${active
                            ? "bg-[#00b4d8] text-white shadow-md scale-[1.03]"
                            : "bg-white text-neutral-700 hover:bg-neutral-100"
                            }`}
                          style={{
                            clipPath: "polygon(0 0, 90% 0, 100% 50%, 90% 100%, 0 100%, 6% 50%)",
                          }}
                        >
                          {STATION_FORMATS[cls].name}
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      onClick={onOpenFranchiseModal}
                      className="px-4 sm:px-5 py-2 bg-neutral-600 hover:bg-neutral-700 text-white font-display font-black text-[11px] sm:text-xs tracking-widest uppercase cursor-pointer transition-colors shrink-0 shadow-xs"
                    >
                      INVEST
                    </button>
                  </div>

                  <div className="p-3 border border-neutral-200 bg-white/95 shadow-xs text-xs text-neutral-600 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                    <div>
                      <span
                        className="inline-block pl-3 pr-5 py-0.5 mr-2 bg-[#06283d] text-white font-display font-black uppercase tracking-wider text-[11px]"
                        style={{
                          clipPath: "polygon(0 0, 88% 0, 100% 50%, 88% 100%, 0 100%)",
                        }}
                      >
                        {STATION_FORMATS[selectedClass].name}
                      </span>
                      <span>{STATION_FORMATS[selectedClass].offers}</span>
                    </div>
                    <span className="text-[11px] font-mono text-neutral-500 shrink-0">
                      {STATION_FORMATS[selectedClass].where}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column Spacer: Keeps the entire right 50%-58% clear for Taj Mahal */}
            <div className="hidden lg:block lg:col-span-6 xl:col-span-7" />
          </div>
        </div>

        {/* Mobile Only: Taj Mahal Artwork Placed Below Text so It Is Fully Visible */}
        <div className="lg:hidden relative w-full h-72 sm:h-96 mt-6 overflow-hidden pointer-events-none">
          <Image
            src="/images/what-we-do-taj-mahal.jpg"
            alt="Taj Mahal Landmark Watercolor Background - EVION Services & Turnkey Network"
            fill
            sizes="100vw"
            className="object-cover object-[78%_bottom]"
          />
          <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#f1f6fa] via-[#f1f6fa]/75 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white via-white/75 to-transparent" />
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. SECTION: STATS & RECOGNITION MOSAIC (Exact Reference Layout)            */}
      {/* ========================================================================= */}
      <section className="pt-12 sm:pt-20 pb-0 bg-white relative">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 pb-10 sm:pb-16">
          {/* Asymmetric 6-Card Mosaic Grid (Full Paper Cut Design) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 items-stretch">
            {/* ----------------------------------------------------------------- */}
            {/* LEFT CLUSTER: Top Wide Turquoise Card + Bottom [Photo + White Card] */}
            {/* ----------------------------------------------------------------- */}
            <div className="flex flex-col gap-5 sm:gap-6 justify-between">
              {/* Box 1: Solid Vibrant Turquoise Paper Cutout with Thick White Deckle Matte */}
              <TornPaperCard
                variant={1}
                borderPadding="p-2.5 sm:p-3.5"
                outerBgClassName="bg-white"
                innerBgClassName="bg-[#00b4d8]"
                shadowClassName="drop-shadow-[0_18px_36px_rgba(0,0,0,0.22)]"
                className="relative -mt-16 sm:-mt-24 lg:-mt-32 z-20 min-h-[220px] sm:min-h-[260px] fade-up"
              >
                <div className="relative flex-1 flex flex-col justify-center items-center text-center p-8 sm:p-12 text-white">
                  <Image
                    src="/images/evion-station-cafe-plaza-travelers-desktop-wide.jpg"
                    alt="Top 50 Fast-Charging Superhubs in South India"
                    fill
                    sizes="(max-width: 1024px) 100vw, 700px"
                    className="object-cover mix-blend-multiply opacity-25"
                  />
                  <div className="relative z-10 max-w-md mx-auto space-y-3">
                    <h3 className="font-display font-black text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight leading-[0.95] text-white">
                      Easy to charge
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold tracking-normal text-white">
                      <span className="underline decoration-1 underline-offset-4">Simple, guided charging from plug-in to payment.</span>
                    </p>
                  </div>
                </div>
              </TornPaperCard>

              {/* Bottom Row: Photo Tile (col-span-5) + White Framed Card (col-span-7) */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-6 flex-1 items-stretch">
                {/* Box 2: Portrait Photo Tile with Hand-Torn Paper Border */}
                <TornPaperCard
                  variant={2}
                  borderPadding="p-2 sm:p-2.5"
                  shadowClassName="drop-shadow-[0_12px_24px_rgba(0,0,0,0.16)]"
                  className="sm:col-span-5 min-h-[240px] sm:min-h-[270px] group fade-up fade-delay-1"
                >
                  <Image
                    src="/images/evion-family-fast-charging-2.jpg"
                    alt="EV Drivers in Kerala"
                    fill
                    sizes="(max-width: 640px) 100vw, 320px"
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                </TornPaperCard>

                {/* Box 3: Two-Layer Turquoise + White Torn Paper Cutout */}
                <TornPaperCard
                  variant={3}
                  borderPadding="p-2 sm:p-2.5"
                  outerBgClassName="bg-[#00b4d8]"
                  innerBgClassName="bg-white"
                  shadowClassName="drop-shadow-[0_12px_24px_rgba(0,180,216,0.22)]"
                  className="sm:col-span-7 min-h-[240px] sm:min-h-[270px] fade-up fade-delay-2"
                >
                  <div className="flex-1 flex flex-col justify-center items-center text-center p-6 sm:p-8">
                    <div className="max-w-xs mx-auto space-y-3">
                      <h3 className="font-display font-black text-2xl sm:text-3xl md:text-4xl uppercase tracking-tight leading-[0.95] text-neutral-600">
                        Clear pricing
                      </h3>
                      <p className="text-xs sm:text-sm font-semibold tracking-normal text-neutral-500">
                        <span className="underline decoration-1 underline-offset-4">Price per kWh shown before you plug in. No hidden costs.</span>
                      </p>
                    </div>
                  </div>
                </TornPaperCard>
              </div>
            </div>

            {/* ----------------------------------------------------------------- */}
            {/* RIGHT CLUSTER: Top [Tall Photo + White Card] + Bottom Wide Black Card */}
            {/* ----------------------------------------------------------------- */}
            <div className="flex flex-col gap-5 sm:gap-6 justify-between">
              {/* Top Row: Tall Vertical Portrait Photo (col-span-5) + White Framed Card (col-span-7) */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-6 flex-1 items-stretch">
                {/* Box 4: Tall Vertical Portrait Photo with Hand-Torn Paper Border */}
                <TornPaperCard
                  variant={4}
                  borderPadding="p-2 sm:p-2.5"
                  shadowClassName="drop-shadow-[0_12px_24px_rgba(0,0,0,0.16)]"
                  className="sm:col-span-5 min-h-[260px] sm:min-h-[300px] group fade-up fade-delay-1"
                >
                  <Image
                    src="/images/hero-station-charger-mobile-optimized.jpg"
                    alt="Kerala EV Highway Superhub Corridor"
                    fill
                    sizes="(max-width: 640px) 100vw, 320px"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                </TornPaperCard>

                {/* Box 5: Two-Layer Turquoise + White Torn Paper Cutout */}
                <TornPaperCard
                  variant={1}
                  borderPadding="p-2 sm:p-2.5"
                  outerBgClassName="bg-[#00b4d8]"
                  innerBgClassName="bg-white"
                  shadowClassName="drop-shadow-[0_12px_24px_rgba(0,180,216,0.22)]"
                  className="sm:col-span-7 sm:self-end min-h-[240px] sm:min-h-[270px] fade-up fade-delay-2"
                >
                  <div className="flex-1 flex flex-col justify-center items-center text-center p-6 sm:p-8">
                    <div className="max-w-xs mx-auto space-y-3">
                      <h3 className="font-display font-black text-2xl sm:text-3xl md:text-4xl uppercase tracking-tight leading-[0.95] text-neutral-600">
                        Reliable service
                      </h3>
                      <p className="text-xs sm:text-sm font-semibold tracking-normal text-neutral-500">
                        <span className="underline decoration-1 underline-offset-4">Stations monitored 24x7 from our central control room.</span>
                      </p>
                    </div>
                  </div>
                </TornPaperCard>
              </div>

              {/* Box 6: Wide Dark Paper Cutout with White Deckle Matte */}
              <TornPaperCard
                variant={2}
                borderPadding="p-2 sm:p-2.5"
                outerBgClassName="bg-white"
                innerBgClassName="bg-neutral-950"
                shadowClassName="drop-shadow-[0_14px_28px_rgba(0,0,0,0.22)]"
                className="min-h-[200px] sm:min-h-[220px] fade-up fade-delay-3"
              >
                <div className="relative flex-1 flex flex-col justify-center items-center text-center p-8 sm:p-12 text-white">
                  <Image
                    src="/images/evion-station-evening-travelers-hero-wide.jpg"
                    alt="EVION Sustainability Recognition"
                    fill
                    sizes="(max-width: 1024px) 100vw, 700px"
                    className="object-cover grayscale opacity-25"
                  />
                  <div className="relative z-10 max-w-md mx-auto space-y-3">
                    <h3 className="font-display font-black text-2xl sm:text-3xl md:text-4xl uppercase tracking-tight leading-[0.95] text-white">
                      Real support
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold tracking-normal text-neutral-300">
                      <span className="underline decoration-1 underline-offset-4">Real people on call, 24x7.</span>
                    </p>
                  </div>
                </div>
              </TornPaperCard>
            </div>
          </div>
        </div>

        {/* Authentic Torn Paper Cutting Edge Transition into Sky Blue Stories Section */}
        <div className="w-full relative z-20 -mb-[1px] bg-white leading-none pointer-events-none">
          <TornPaperEdge fillColor="#7ec8e3" heightClass="h-12 sm:h-16 lg:h-20" />
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. SECTION: LIFE ON THE GRID (Torn-Open Paper Reveal over Google Maps)    */}
      {/* ========================================================================= */}
      <section id="stories" className="pt-4 sm:pt-6 pb-0 bg-[#7ec8e3] relative overflow-x-clip">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10">
          {/* Centered Header (Exact Reference Typography & Accent Bar) */}
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-14 fade-up">
            <h2 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl text-white tracking-tight">
              Find evion Near You
            </h2>
            {/* Small Horizontal Accent Bar Directly Under Header Text (Exact Reference Style) */}
            <div className="w-14 sm:w-16 h-1 sm:h-1.5 bg-white mx-auto mt-3 sm:mt-5 shadow-sm" />
          </div>

          {/* Open Paper-Cut Hub Selector & Unboxed Telemetry Header Bar */}
          <div className="space-y-5 pb-6 sm:pb-8 fade-up fade-delay-1">
            {/* Horizontal Swipe Strip on Mobile, Centered Wrap on Desktop */}
            <div className="flex flex-nowrap md:flex-wrap items-center md:justify-center gap-2.5 sm:gap-3 overflow-x-auto md:overflow-visible pb-2 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
              {GRID_STATIONS.map((station, idx) => {
                const isActive = idx === activeStationIdx;
                return (
                  <button
                    key={station.id}
                    type="button"
                    onClick={() => setActiveStationIdx(idx)}
                    className={`shrink-0 px-5 py-2 font-display font-black text-xs sm:text-sm uppercase tracking-wider transition-all cursor-pointer ${isActive
                      ? "bg-[#06283d] text-[#7ee3ce] md:scale-105 shadow-lg"
                      : "bg-white/90 text-neutral-700 hover:bg-white md:hover:scale-[1.03] shadow-sm"
                      }`}
                    style={{
                      clipPath: "polygon(0 0, 93% 0, 100% 50%, 93% 100%, 0 100%, 5% 50%)",
                    }}
                  >
                    {station.city}
                  </button>
                );
              })}
            </div>

            {/* Open Typographic Hub Readout Strip (Zero Boxes — Hairline Rules Only) */}
            <div className="border-t border-white/40 pt-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight text-white leading-none">
                  {activeStation.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#06283d] font-semibold flex items-center gap-1.5 pt-0.5">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span>{activeStation.address}</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-5 shrink-0">
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(activeStation.mapQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-display font-black text-sm uppercase tracking-wider text-white border-b-2 border-white hover:text-[#06283d] hover:border-[#06283d] pb-0.5 transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <PaperCutBox
                  as="button"
                  onClick={onOpenFranchiseModal}
                  fillColor="#06283d"
                  className="px-5 py-2.5 text-[#7ee3ce] font-display font-black text-xs sm:text-sm uppercase tracking-wider cursor-pointer hover:brightness-110"
                >
                  Partner Near This Hub
                </PaperCutBox>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Torn-Open Paper Window Revealing Live Google Maps Underneath */}
        <div className="w-full relative">
          {/* Upper Sky-Blue Torn Paper Overhang (Clean edge on mobile to avoid WebGL/iframe compositing issues) */}
          <div className="w-full leading-none md:-mb-9 pointer-events-none relative z-20">
            <TornPaperEdge fillColor="#7ec8e3" flipY={true} heightClass="h-8 sm:h-10 md:h-14" />
          </div>

          {/* Interactive Live Google Map (Modern Responsive Vector Embed) */}
          <div
            ref={mapContainerRef}
            className="w-full h-[360px] sm:h-[460px] lg:h-[680px] bg-[#e6eff5] relative z-10 overflow-hidden"
          >
            <iframe
              key={`${activeStation.id}-${mapWidthBucket}`}
              src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15000!2d${activeStation.lng}!3d${activeStation.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s${encodeURIComponent(activeStation.mapQuery)}!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin`}
              title={`Google Map - ${activeStation.name}`}
              width="100%"
              height="100%"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              style={{ width: "100%", height: "100%", border: 0 }}
              className="w-full h-full block"
            />
          </div>
        </div>
      </section>

      {/* Authentic Torn Paper Cutting Edge Directly Transitioning Google Map into The State's Network */}
      <div className="w-full leading-none md:-mt-10 -mb-[1px] pointer-events-none relative z-30">
        <TornPaperEdge fillColor="#ffffff" flipX={true} heightClass="h-8 sm:h-10 md:h-14" />
      </div>

      {/* ========================================================================= */}
      {/* 6. SECTION: BECOME A FRANCHISEE (The State's Network Banner in Brand Colors)*/}
      {/* ========================================================================= */}
      <section id="states-network" className="relative w-full overflow-hidden bg-white">
        {/* Full-Bleed Artwork Banner Image in Website Color Scheme */}
        <div className="relative w-full min-h-[500px] sm:min-h-[560px] md:min-h-[620px] lg:min-h-[700px] flex items-center">
          <Image
            src="/images/the-states-network-banner-evion.jpg"
            alt="The State's Network - Become a Franchisee"
            fill
            priority
            sizes="100vw"
            className="object-cover object-right md:object-center pointer-events-none"
          />

          {/* Directional Softening on Small Screens (ensures text readability over artwork on mobile) */}
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-transparent md:hidden pointer-events-none" />

          {/* Content Container Aligned to the Left & Founder Portrait on the Right (Light Blue Area) */}
          <div className="max-w-[1400px] w-full mx-auto px-6 sm:px-10 lg:px-16 pt-20 sm:pt-24 md:pt-28 pb-20 sm:pb-24 md:pb-28 relative z-10">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16">
              {/* Left Column: Heading & Button */}
              <div className="max-w-xl lg:max-w-xl space-y-6 sm:space-y-8 w-full fade-up fade-delay-1">
                <div>
                  <span className="text-xs sm:text-sm font-mono font-black tracking-widest text-neutral-700 uppercase block mb-3">
                    THE STATE&apos;S NETWORK • KERALA ARTERIAL CORRIDORS
                  </span>
                  <h2 className="font-display font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl uppercase tracking-tighter leading-[0.9] text-neutral-700">
                    THE MINDS
                    <br />
                    WHO KEEP US
                    <br />
                    CHARGED
                  </h2>
                  <p className="mt-4 sm:mt-6 text-sm sm:text-base md:text-lg text-neutral-800 font-medium leading-relaxed max-w-lg">
                    Pioneering Kerala&apos;s electric mobility revolution. Driven by a bold mission to build an uninterrupted high-speed charging spine connecting every highway, district, and community from Kasaragod to Kanyakumari.
                  </p>
                </div>

                <div>
                  <button
                    onClick={onOpenFranchiseModal}
                    className="inline-flex items-center gap-3 px-8 sm:px-10 py-3.5 sm:py-4 bg-[#00b4d8] hover:bg-[#0096b7] text-white font-display font-black text-sm sm:text-base uppercase tracking-wider transition-all shadow-xl hover:shadow-2xl cursor-pointer"
                  >
                    <span>MEET OUR FOUNDER</span>
                    <ArrowRight className="w-5 h-5 text-white" />
                  </button>
                </div>
              </div>

              {/* Right Column: Founder Portrait in the Light Blue Area */}
              <div className="relative w-full max-w-[280px] sm:max-w-[320px] md:max-w-[360px] lg:max-w-[380px] xl:max-w-[420px] shrink-0 fade-up-slow fade-delay-2 group">
                {/* Collegiate Editorial Hand-Torn Paper Cut Frame with Deckle Edge & Shadow */}
                <TornPaperCard className="w-full aspect-[3/4]">
                  <Image
                    src="/images/evion-founder-portrait.jpg"
                    alt="EVION Founder & Leadership"
                    fill
                    sizes="(max-width: 768px) 320px, 420px"
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
                </TornPaperCard>
              </div>
            </div>
          </div>

          {/* Authentic Torn Paper Cutting Edge directly at the bottom of the banner artwork (no straight line) */}
          <div className="absolute bottom-0 left-0 right-0 z-20 leading-none pointer-events-none -mb-[1px]">
            <TornPaperEdge fillColor="#ffffff" heightClass="h-8 sm:h-12 lg:h-16" />
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 10. SECTION: WE ARE ALL CHARGING FORWARD (Collegiate Poster Finale)       */}
      {/* ========================================================================= */}
      <section className="w-full">
        {/* Upper White Strip with Subtle Dry-Brush Scrambles */}
        <div className="bg-white py-6 px-4 sm:px-8 relative overflow-hidden -mt-[1px]">
          {/* Subtle Painterly Chalk / Brush Scrambles in Upper Left (Echoing Reference Poster) */}
          <div className="absolute top-1 left-4 sm:left-12 pointer-events-none opacity-45">
            <svg viewBox="0 0 200 60" fill="none" stroke="currentColor" className="w-40 sm:w-56 h-12 text-[#7ec8e3]">
              <path d="M5,18 C30,8 55,28 85,14 S130,26 155,10 S185,22 198,12" strokeWidth="2" strokeLinecap="round" strokeDasharray="6 3 10 3" />
              <path d="M18,30 C42,16 68,36 98,22 S142,32 168,18 S190,30 199,22" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="4 2 8 3" />
              <path d="M30,42 C52,30 80,48 110,32 S155,42 180,28" strokeWidth="1" strokeLinecap="round" strokeDasharray="3 2 6 2" />
            </svg>
          </div>

          <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left relative z-10 fade-up">
            <div>
              <h4 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-neutral-700">
                EVERY DRIVER ANSWERS THE CALL
              </h4>
              <p className="text-xs sm:text-sm text-neutral-600 max-w-xl font-medium mt-0.5">
                In everything we make, deploy, and power, we are answering a call to unlock zero-emission travel across Kerala.
              </p>
            </div>
            <button
              onClick={onOpenFranchiseModal}
              className="px-8 py-3 bg-neutral-700 hover:bg-neutral-800 text-white font-display font-black text-sm uppercase tracking-wider whitespace-nowrap shadow-md cursor-pointer"
            >
              PARTNER WITH EVION
            </button>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 10B. SECTION: BECOME A FRANCHISE (Connects to /franchise Page)            */}
      {/* ========================================================================= */}
      <section id="become-franchise" className="w-full">
        {/* Authentic Torn Paper Cutting Edge Transition into Deep Navy Franchise Section */}
        <div className="w-full bg-white leading-none -mb-[1px] pointer-events-none">
          <TornPaperEdge fillColor="#06283d" heightClass="h-10 sm:h-14" />
        </div>

        <div className="bg-[#06283d] py-14 sm:py-20 px-4 sm:px-8 text-white">
          <div className="max-w-[1360px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-8 fade-up">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-mono font-black uppercase tracking-[0.22em] text-[#7ee3ce] block">
                PARTNER WITH EVION
              </span>
              <h2 className="font-display font-black text-4xl sm:text-5xl uppercase tracking-tight leading-[0.95] text-white">
                Become a Franchise
              </h2>
              <p className="text-sm sm:text-base text-white/80 font-medium leading-relaxed">
                Own a fast-charging EV hub across Kerala with turnkey setup, 24x7 central monitoring, and flexible FICO, FICO-JV, and I-COCO partnership models.
              </p>
            </div>

            <div className="shrink-0">
              <Link href="/franchise" className="inline-flex">
                <PaperCutBox
                  as="div"
                  fillColor="#00b4d8"
                  className="px-8 py-4 text-white font-display font-black text-sm sm:text-base uppercase tracking-wider hover:brightness-110 hover:-translate-y-0.5 cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <span>EXPLORE FRANCHISE</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </PaperCutBox>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 10C. SECTION: PLUG IN. TAP. OR GO. (Ways to Charge)                       */}
      {/* ========================================================================= */}
      <section id="ways-to-charge" className="w-full">
        {/* Authentic Torn Paper Cutting Edge Transition into Turquoise Ways to Charge Section */}
        <div className="w-full bg-[#06283d] leading-none -mb-[1px] pointer-events-none">
          <TornPaperEdge fillColor="#00b4d8" heightClass="h-10 sm:h-16" />
        </div>

        {/* Lower Section: Balanced 3-Column Showcase + Preserved RFID Card */}
        <div className="bg-[#00b4d8] py-16 sm:py-24 px-4 sm:px-8 relative overflow-hidden text-white">
          {/* Subtle Paper Crease Fold Accent */}
          <div
            className="absolute top-0 left-[22%] w-80 h-full pointer-events-none opacity-20"
            style={{
              background: "linear-gradient(115deg, transparent 48%, rgba(0,0,0,0.3) 49.5%, rgba(255,255,255,0.55) 50.5%, transparent 52%)",
            }}
          />

          <div className="max-w-[1360px] mx-auto relative z-10">
            {/* Section Header + Interactive Cut-Paper Mode Selector */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14 fade-up">
              <div className="max-w-2xl">
                <span className="text-xs font-mono font-black uppercase tracking-[0.22em] text-[#06283d] block mb-2">
                  EFFORTLESS ACCESS • THREE WAYS TO START
                </span>
                <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[0.94] text-white">
                  Plug In. Tap. Or Go.
                </h2>
                <div className="w-16 h-1.5 bg-[#7ee3ce] mt-3 shadow-xs" />
              </div>

              {/* Cut-Paper Arrow Mode Selector */}
              <div className="flex flex-wrap items-center gap-2.5">
                {(
                  [
                    { id: "app", label: "01 Mobile App" },
                    { id: "auto", label: "02 Auto Charge" },
                    { id: "rfid", label: "03 RFID Card" },
                  ] as const
                ).map((mode) => {
                  const isActive = activeChargeMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => {
                        setActiveChargeMode(mode.id);
                        if (typeof window !== "undefined" && window.innerWidth < 768) {
                          chargeModeRefs.current[mode.id]?.scrollIntoView({
                            behavior: "smooth",
                            block: "center",
                          });
                        }
                      }}
                      className={`pl-4 pr-6 py-2 font-display font-black text-xs sm:text-sm uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${isActive
                        ? "bg-[#06283d] text-[#7ee3ce] shadow-lg scale-105"
                        : "bg-white/20 text-white hover:bg-white/30"
                        }`}
                      style={{
                        clipPath: "polygon(0 0, 90% 0, 100% 50%, 90% 100%, 0 100%, 6% 50%)",
                      }}
                    >
                      {mode.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Open 3-Column Unboxed Poster Layout with Watermark Numerals & Interactive Spotlight */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-10 lg:gap-12 items-start border-t border-white/30 pt-10 sm:pt-14">
              {/* Column 1: MOBILE APP (Reveals individually on scroll in mobile) */}
              <div
                ref={(el) => {
                  chargeModeRefs.current.app = el;
                }}
                data-charge-mode="app"
                className="fade-up"
              >
                <div
                  onMouseEnter={() => setActiveChargeMode("app")}
                  onClick={() => setActiveChargeMode("app")}
                  className={`relative flex flex-col items-center text-center md:pr-6 md:border-r md:border-white/25 group cursor-pointer transition-all duration-500 ${activeChargeMode === "app" ? "opacity-100 scale-[1.02]" : "opacity-85 hover:opacity-100"
                    }`}
                >
                  {/* Giant Editorial Watermark Numeral */}
                  <span
                    aria-hidden="true"
                    className={`absolute -top-4 left-1/2 -translate-x-1/2 font-display font-black text-[124px] sm:text-[148px] leading-none select-none pointer-events-none transition-colors duration-500 ${activeChargeMode === "app" ? "text-white/22" : "text-white/10"
                      }`}
                  >
                    01
                  </span>

                  {/* Tilted EVION Smartphone App Mockup Floating Directly */}
                  <div className="h-52 sm:h-56 w-full flex items-center justify-center mb-6 relative z-10">
                    <div
                      className={`absolute inset-4 rounded-full blur-2xl pointer-events-none transition-opacity duration-500 ${activeChargeMode === "app"
                        ? "bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.42),transparent_70%)] opacity-100"
                        : "bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.22),transparent_70%)] opacity-70"
                        }`}
                    />
                    <div className="relative w-36 sm:w-40 h-52 sm:h-56">
                      <Image
                        src="/images/evion-mobile-app-transparent.png"
                        alt="EVION Mobile App on Google Play"
                        fill
                        sizes="(max-width: 640px) 144px, 160px"
                        className={`object-contain drop-shadow-[0_22px_32px_rgba(6,40,61,0.48)] transition-all duration-500 ${activeChargeMode === "app" ? "-translate-y-2 scale-105" : "group-hover:-translate-y-1.5 group-hover:scale-[1.03]"
                          }`}
                      />
                    </div>
                  </div>

                  {/* Cut-Paper Arrow Tag */}
                  <span
                    className="inline-block pl-3.5 pr-6 py-1 font-mono text-[11px] font-black uppercase tracking-wider text-[#06283d] bg-[#7ee3ce] mb-3 shadow-xs"
                    style={{ clipPath: "polygon(0 0, 90% 0, 100% 50%, 90% 100%, 0 100%)" }}
                  >
                    01 • APP CONTROL
                  </span>
                  <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-wide text-white">
                    MOBILE APP
                  </h3>
                  <p className="text-xs sm:text-sm text-white/95 font-medium leading-relaxed mt-2 max-w-xs">
                    Select The Charger Connect Your Vehicle. Click Start Charging.
                  </p>

                  {/* Store Badges */}
                  <div className="flex flex-wrap items-center justify-center gap-2.5 pt-5">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#06121d] border border-white/25 hover:border-[#7ee3ce] transition-colors cursor-pointer shadow-md">
                      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
                        <path d="M3.609 1.814L13.793 12 3.61 22.186A1.854 1.854 0 0 1 3 20.88V3.12c0-.528.225-.996.609-1.306z" fill="#00E676" />
                        <path d="M17.18 8.613l-3.387 3.387 3.387 3.387 3.82-2.17a1.69 1.69 0 0 0 0-2.434l-3.82-2.17z" fill="#FFD600" />
                        <path d="M13.793 12L3.609 1.814A1.85 1.85 0 0 1 4.887 1.5c.57 0 1.13.167 1.61.44l10.683 6.073-3.387 3.387z" fill="#00B0FF" />
                        <path d="M13.793 12l3.387 3.387L6.497 21.46a2.825 2.825 0 0 1-1.61.44 1.85 1.85 0 0 1-1.278-.314L13.793 12z" fill="#FF3D00" />
                      </svg>
                      <div className="text-left">
                        <div className="text-[7px] uppercase tracking-wider text-neutral-400 font-semibold leading-none">
                          GET IT ON
                        </div>
                        <div className="text-[11px] font-bold text-white tracking-tight leading-tight">
                          Google Play
                        </div>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#06121d] border border-white/25 hover:border-[#7ee3ce] transition-colors cursor-pointer shadow-md">
                      <svg className="w-4 h-4 shrink-0 fill-white" viewBox="0 0 24 24">
                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.38c.62-.75 1.04-1.8 0.93-2.85-.9.04-1.99.6-2.63 1.35-.57.65-1.06 1.71-.93 2.73 1 .08 2.02-.48 2.63-1.23z" />
                      </svg>
                      <div className="text-left">
                        <div className="text-[7px] uppercase tracking-wider text-neutral-400 font-semibold leading-none">
                          Download on the
                        </div>
                        <div className="text-[11px] font-bold text-white tracking-tight leading-tight">
                          App Store
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Column 2: JUST - PLUG & CHARGE (Reveals individually on scroll in mobile) */}
              <div
                ref={(el) => {
                  chargeModeRefs.current.auto = el;
                }}
                data-charge-mode="auto"
                className="fade-up"
              >
                <div
                  onMouseEnter={() => setActiveChargeMode("auto")}
                  onClick={() => setActiveChargeMode("auto")}
                  className={`relative flex flex-col items-center text-center pt-8 border-t border-white/25 md:pt-0 md:border-t-0 md:pr-6 md:border-r md:border-white/25 group cursor-pointer transition-all duration-500 ${activeChargeMode === "auto" ? "opacity-100 scale-[1.02]" : "opacity-85 hover:opacity-100"
                    }`}
                >
                  {/* Giant Editorial Watermark Numeral */}
                  <span
                    aria-hidden="true"
                    className={`absolute -top-4 left-1/2 -translate-x-1/2 font-display font-black text-[124px] sm:text-[148px] leading-none select-none pointer-events-none transition-colors duration-500 ${activeChargeMode === "auto" ? "text-white/22" : "text-white/10"
                      }`}
                  >
                    02
                  </span>

                  {/* Minimalist Auto Charge Stage Floating Directly */}
                  <div className="h-52 sm:h-56 w-full flex flex-col items-center justify-center mb-6 relative z-10">
                    {/* Soft Breathing Halo Ring */}
                    <div className="w-40 h-40 rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.34),transparent_70%)] border border-white/40 animate-autocharge-breath pointer-events-none absolute" />

                    {/* Sleek Skewed AUTO CHARGE Emblem with Periodic Light Sheen */}
                    <div
                      className={`relative z-10 transition-transform duration-500 ${activeChargeMode === "auto" ? "scale-105" : "group-hover:scale-[1.03]"
                        }`}
                    >
                      <span className="block text-right text-[10px] font-display font-black italic tracking-widest text-[#06283d] mb-1 pr-1">
                        EVION
                      </span>
                      <div className="relative -skew-x-12 px-6 py-3 bg-[#041826] border-2 border-white shadow-[0_14px_30px_rgba(6,40,61,0.38)] overflow-hidden">
                        <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-autocharge-sheen pointer-events-none" />
                        <span className="relative z-10 font-display font-black italic text-2xl sm:text-3xl tracking-wide text-[#7ee3ce] uppercase flex items-center gap-2 whitespace-nowrap">
                          <Zap className="w-5 h-5 text-[#7ee3ce] fill-[#7ee3ce] shrink-0" />
                          <span>AUTO CHARGE</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Cut-Paper Arrow Tag */}
                  <span
                    className="inline-block pl-3.5 pr-6 py-1 font-mono text-[11px] font-black uppercase tracking-wider text-[#06283d] bg-[#7ee3ce] mb-3 shadow-xs"
                    style={{ clipPath: "polygon(0 0, 90% 0, 100% 50%, 90% 100%, 0 100%)" }}
                  >
                    02 • ZERO HASSLE
                  </span>
                  <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-wide text-white">
                    JUST - PLUG &amp; CHARGE
                  </h3>
                  <p className="text-xs sm:text-sm text-white/95 font-medium leading-relaxed mt-2 max-w-xs">
                    Avoid The Hassle Just Start Charging!
                  </p>

                  {/* Open Editorial Micro Flow (No Box) */}
                  <div className="pt-5 inline-flex items-center justify-center gap-2 text-[11px] font-mono font-black uppercase tracking-wider text-[#06283d]">
                    <span>Plug In</span>
                    <ArrowRight className="w-3.5 h-3.5 text-white group-hover:translate-x-0.5 transition-transform" />
                    <span>Auto Auth</span>
                    <ArrowRight className="w-3.5 h-3.5 text-white group-hover:translate-x-0.5 transition-transform" />
                    <span className="text-white">Charge</span>
                  </div>
                </div>
              </div>

              {/* Column 3: RFID CARD (Reveals individually on scroll in mobile) */}
              <div
                ref={(el) => {
                  chargeModeRefs.current.rfid = el;
                }}
                data-charge-mode="rfid"
                className="fade-up"
              >
                <div
                  onMouseEnter={() => setActiveChargeMode("rfid")}
                  onClick={() => setActiveChargeMode("rfid")}
                  className={`relative flex flex-col items-center text-center pt-8 border-t border-white/25 md:pt-0 md:border-t-0 group cursor-pointer transition-all duration-500 ${activeChargeMode === "rfid" ? "opacity-100 scale-[1.02]" : "opacity-85 hover:opacity-100"
                    }`}
                >
                  {/* Giant Editorial Watermark Numeral */}
                  <span
                    aria-hidden="true"
                    className={`absolute -top-4 left-1/2 -translate-x-1/2 font-display font-black text-[124px] sm:text-[148px] leading-none select-none pointer-events-none transition-colors duration-500 ${activeChargeMode === "rfid" ? "text-white/22" : "text-white/10"
                      }`}
                  >
                    03
                  </span>

                  {/* Official EVION Dual RFID Smart Cards Floating Over Soft NFC Ring */}
                  <div className="h-52 sm:h-56 w-full flex items-center justify-center mb-6 relative z-10">
                    <div className="w-40 h-40 rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.30),transparent_70%)] border border-white/30 animate-autocharge-breath pointer-events-none absolute" />
                    <Image
                      src="/images/evion-rfid-card-transparent.png"
                      alt="Official EVION Dual RFID Smart Cards"
                      width={1024}
                      height={652}
                      className={`w-48 sm:w-56 h-auto object-contain drop-shadow-[0_20px_30px_rgba(6,40,61,0.42)] transition-all duration-500 relative z-10 ${activeChargeMode === "rfid" ? "rotate-0 scale-105" : "-rotate-6 group-hover:rotate-0 group-hover:scale-105"
                        }`}
                    />
                  </div>

                  {/* Cut-Paper Arrow Tag */}
                  <span
                    className="inline-block pl-3.5 pr-6 py-1 font-mono text-[11px] font-black uppercase tracking-wider text-[#06283d] bg-[#7ee3ce] mb-3 shadow-xs"
                    style={{ clipPath: "polygon(0 0, 90% 0, 100% 50%, 90% 100%, 0 100%)" }}
                  >
                    03 • TAP &amp; GO
                  </span>
                  <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-wide text-white">
                    RFID CARD
                  </h3>
                  <p className="text-xs sm:text-sm text-white/95 font-medium leading-relaxed mt-2 max-w-xs">
                    Connect Your Vehicle. Tap Your RFID Card To Start.
                  </p>

                  <div className="pt-5 text-[11px] font-mono font-black uppercase tracking-wider text-[#06283d]">
                    Tap &amp; Go <span className="text-white">• Fleet Ready</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 11. FOOTER (Clean White Background with Upper Torn Paper Cut Edge)         */}
      {/* ========================================================================= */}
      {/* Authentic Torn Paper Cutting Edge Transition into White Footer */}
      <div className="w-full bg-[#00b4d8] leading-none -mb-[1px] pointer-events-none relative z-10">
        <TornPaperEdge fillColor="#ffffff" heightClass="h-10 sm:h-14 lg:h-16" />
      </div>

      <footer id="contact" className="bg-white text-neutral-700 pt-10 sm:pt-14 pb-12 relative z-20">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-neutral-200">
            {/* Col 1: Brand & Headquarters */}
            <div className="lg:col-span-4 space-y-4 fade-up fade-delay-1">
              <div className="flex items-center gap-2">
                <Image
                  src="/images/evion-logo.png"
                  alt="EVION"
                  width={140}
                  height={24}
                  className="h-6 w-auto object-contain"
                  style={{ width: "auto" }}
                />
              </div>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-sm">
                Evion Power Solutions Pvt. Ltd. Powering Kerala&apos;s highway EV charging revolution.
              </p>
              <div className="space-y-2 text-xs text-neutral-600 font-mono pt-2">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#00b4d8] shrink-0" />
                  <span>Infopark Expressway, Kakkanad, Kochi, Kerala 682042</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#00b4d8] shrink-0" />
                  <a href="tel:+916238887611" className="hover:text-[#00b4d8] transition-colors">
                    +91 6238-887611 (Franchise Helpline)
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#00b4d8] shrink-0" />
                  <a href="mailto:Info@evioncharging.com" className="hover:text-[#00b4d8] transition-colors">
                    Info@evioncharging.com
                  </a>
                </div>
              </div>
            </div>

            {/* Col 2: Network & Solutions */}
            <div className="lg:col-span-3 space-y-3 fade-up fade-delay-2">
              <h5 className="font-display font-black text-lg uppercase tracking-tight text-neutral-700 border-b border-neutral-200 pb-1.5">
                Charging Network
              </h5>
              <ul className="space-y-2 text-xs text-neutral-600">
                <li><Link href="/service" className="hover:text-[#00b4d8] transition-colors">Services &amp; Station Formats</Link></li>
                <li><Link href="/about" className="hover:text-[#00b4d8] transition-colors">About Us &amp; Our Story</Link></li>
                <li><a href="#why-evion" className="hover:text-[#00b4d8] transition-colors">Why EVION Charging</a></li>
                <li><a href="#what-we-do" className="hover:text-[#00b4d8] transition-colors">What We Do &amp; Services</a></li>
                <li><a href="#network" className="hover:text-[#00b4d8] transition-colors">NH-66 Arterial Corridors</a></li>
                <li><a href="#network" className="hover:text-[#00b4d8] transition-colors">NH-544 Bypass Superhubs</a></li>
                <li><a href="#stories" className="hover:text-[#00b4d8] transition-colors">180kW DC Dual Gun Specs</a></li>
                <li><a href="#stories" className="hover:text-[#00b4d8] transition-colors">Universal CCS2 Protocol</a></li>
              </ul>
            </div>

            {/* Col 3: Franchise & Partnerships */}
            <div className="lg:col-span-3 space-y-3 fade-up fade-delay-3">
              <h5 className="font-display font-black text-lg uppercase tracking-tight text-neutral-700 border-b border-neutral-200 pb-1.5">
                Franchise Hubs
              </h5>
              <ul className="space-y-2 text-xs text-neutral-600">
                <li><Link href="/franchise" className="hover:text-[#00b4d8] transition-colors">FICO-JV</Link></li>
                <li><Link href="/franchise" className="hover:text-[#00b4d8] transition-colors">FOCO</Link></li>
                <li><Link href="/franchise" className="hover:text-[#00b4d8] transition-colors">COCO</Link></li>
                <li><Link href="/franchise" className="hover:text-[#00b4d8] transition-colors">SBI EV Mitra Loan Support</Link></li>
                <li><Link href="/franchise" className="hover:text-[#00b4d8] transition-colors">Turnkey Site Feasibility Survey</Link></li>
                <li><Link href="/franchise#apply" className="hover:text-[#00b4d8] transition-colors">Do you have land ?</Link></li>
              </ul>
            </div>

            {/* Col 4: Follow Us with Square Boxed Social Icons */}
            <div className="lg:col-span-2 space-y-3 fade-up fade-delay-4">
              <h5 className="font-display font-black text-lg uppercase tracking-tight text-neutral-700 border-b border-neutral-200 pb-1.5">
                Follow EVION
              </h5>
              <div className="flex items-center gap-2">
                {["X", "IN", "IG", "YT"].map((social) => (
                  <div
                    key={social}
                    className="w-9 h-9 border border-neutral-300 bg-neutral-100 text-neutral-700 flex items-center justify-center font-mono font-bold text-xs hover:border-[#00b4d8] hover:text-[#00b4d8] hover:bg-white transition-colors cursor-pointer"
                  >
                    {social}
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-neutral-500 font-mono pt-2">
                EVION EV Partner Network
              </p>
            </div>
          </div>

          {/* Bottom Copyright */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500 font-mono fade-up fade-delay-2">
            <p>© 2026 EVION Power Solutions Pvt. Ltd. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-neutral-800 transition-colors">Privacy Policy</a>
              <span>•</span>
              <a href="#" className="hover:text-neutral-800 transition-colors">Terms of Service</a>
              <span>•</span>
              <a href="#" className="hover:text-neutral-800 transition-colors">KSEB EV Tariffs</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
