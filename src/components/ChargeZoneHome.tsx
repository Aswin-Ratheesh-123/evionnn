"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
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

interface ChargeZoneHomeProps {
  onOpenFranchiseModal: () => void;
}

export default function ChargeZoneHome({ onOpenFranchiseModal }: ChargeZoneHomeProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedClass, setSelectedClass] = useState<"A" | "B" | "C" | "D">("A");
  const [activeStationIdx, setActiveStationIdx] = useState(0);

  const GRID_STATIONS = [
    {
      id: "kochi-edappally",
      name: "Evion Superhub Edappally",
      city: "Kochi",
      highway: "NH-66 / NH-544 Junction",
      power: "180kW DC",
      guns: "3 / 4 Guns Online",
      address: "Near Lulu Mall & Metro Pillar 382, Edappally, Kochi",
      mapQuery: "Lulu Mall Edappally, Kochi, Kerala",
      variant: 1 as const,
    },
    {
      id: "kochi-infopark",
      name: "Evion Tech Corridor",
      city: "Kochi (Kakkanad)",
      highway: "Seaport-Airport Road",
      power: "120kW DC",
      guns: "2 / 2 Guns Online",
      address: "Infopark Phase 1 Entrance, Kakkanad, Kochi",
      mapQuery: "Infopark Phase 1, Kakkanad, Kochi, Kerala",
      variant: 2 as const,
    },
    {
      id: "tvm-technopark",
      name: "Evion Flagship Technopark",
      city: "Thiruvananthapuram",
      highway: "NH-66 Bypass",
      power: "180kW DC",
      guns: "3 / 4 Guns Online",
      address: "Opposite Technopark Phase 3 Gate, Kazhakkoottam",
      mapQuery: "Technopark Phase 3, Kazhakkoottam, Thiruvananthapuram, Kerala",
      variant: 3 as const,
    },
    {
      id: "thrissur-nh544",
      name: "Evion Mannuthy Superhub",
      city: "Thrissur",
      highway: "NH-544 Corridor",
      power: "180kW DC",
      guns: "4 / 4 Guns Online",
      address: "Highway Food Street Complex, Mannuthy, Thrissur",
      mapQuery: "Mannuthy, Thrissur, Kerala",
      variant: 4 as const,
    },
    {
      id: "calicut-beach",
      name: "Evion Malabar Coast Hub",
      city: "Kozhikode",
      highway: "NH-66 Malabar Spine",
      power: "120kW DC",
      guns: "1 / 2 Guns Online",
      address: "South Beach Promenade, Kozhikode",
      mapQuery: "Kozhikode Beach, Kozhikode, Kerala",
      variant: 1 as const,
    },
    {
      id: "alappuzha-nh66",
      name: "Evion Cherthala Waypoint",
      city: "Alappuzha",
      highway: "NH-66 Coastal Route",
      power: "120kW DC",
      guns: "2 / 2 Guns Online",
      address: "Highway Plaza, Cherthala, NH-66",
      mapQuery: "Cherthala, NH-66, Alappuzha, Kerala",
      variant: 2 as const,
    },
    {
      id: "munnar-highlands",
      name: "Evion Tea Highlands Hub",
      city: "Munnar",
      highway: "NH-85 Hill Corridor",
      power: "60kW DC + 22kW AC",
      guns: "2 / 3 Guns Online",
      address: "Valley View Retreat, Pallivasal, Munnar",
      mapQuery: "Pallivasal, Munnar, Kerala",
      variant: 3 as const,
    },
    {
      id: "wayanad-foothills",
      name: "Evion Wayanad Gateway",
      city: "Wayanad",
      highway: "NH-766 Foothills",
      power: "120kW DC",
      guns: "2 / 2 Guns Online",
      address: "Adivaram Highway Junction, Wayanad",
      mapQuery: "Adivaram, Wayanad, Kerala",
      variant: 4 as const,
    },
  ];

  const activeStation = GRID_STATIONS[activeStationIdx] || GRID_STATIONS[0];

  const STATION_FORMATS = {
    A: {
      name: "Mobility Hub",
      where: "Large sites on highways and city edges",
      offers: "Charging plus food court, shops, ATM and parking",
    },
    B: {
      name: "Public Charging Station",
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
  } as const;

  // Filtered charging hubs for search bar
  const KERALA_HUBS = [
    "Edappally Superhub, Kochi (180kW DC)",
    "Vyttila Mobility Hub, Kochi (120kW DC)",
    "Kazhakkoottam Technopark, Trivandrum (180kW DC)",
    "Calicut Beach Road, Kozhikode (120kW DC)",
    "NH-66 Highway Express Hub, Alappuzha (180kW DC)",
    "NH-544 Bypass Hub, Thrissur (120kW DC)",
    "Infopark Phase 2, Kakkanad (60kW DC)",
    "Meppadi Wayanad Resort Corridor (60kW DC)",
  ];

  const searchResults = searchQuery.trim()
    ? KERALA_HUBS.filter((h) => h.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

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

  // Reusable Hero Media Collage with Authentic Paper Cut Border & Deckle Edge
  const heroMediaCollage = (
    <div className="relative flex flex-col items-center lg:items-end w-full pt-8 sm:pt-12 lg:pt-16">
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
      {/* 1. TOP NAVBAR (Clean White, ChargeZone Red Brand Accent)                  */}
      {/* ========================================================================= */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-neutral-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 h-20 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="flex items-center">
              <Image
                src="/images/evion-logo.png"
                alt="EVION"
                width={150}
                height={26}
                className="h-6 sm:h-7 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                style={{ width: "auto" }}
                priority
              />
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-bold text-neutral-600 uppercase tracking-wider">
            <Link href="/service" className="hover:text-[#00b4d8] transition-colors">
              Service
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
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href="#search-bar"
              className="w-10 h-10 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-600 hover:border-neutral-500 hover:text-neutral-700 transition-colors"
              aria-label="Search charging locations"
            >
              <Search className="w-4 h-4" />
            </a>

            <button
              onClick={onOpenFranchiseModal}
              className="px-6 py-2.5 bg-[#00b4d8] hover:bg-[#0096b7] text-white font-display font-black text-sm tracking-wider uppercase transition-all shadow-md hover:scale-105 active:scale-95 cursor-pointer"
            >
              APPLY
            </button>
          </div>
        </div>
      </header>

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

        {/* Upper Turquoise Canvas: Bold Headline + Desktop Media Collage */}
        <div className="max-w-[1480px] xl:max-w-[1520px] mx-auto px-4 sm:px-8 pt-7 sm:pt-9 lg:pt-12 pb-8 sm:pb-10 lg:pb-14 relative z-30">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            {/* Left Column: Bold Headline Typography matching User Reference */}
            <div className="lg:col-span-6 text-white fade-up fade-delay-1">
              <div className="relative inline-block ml-4 sm:ml-8 md:ml-12 lg:ml-14 xl:ml-16 mt-11 sm:mt-14 md:mt-16 lg:mt-24 xl:mt-28">
                <h1 className="font-montserrat font-extrabold tracking-tight text-2xl sm:text-3xl md:text-4xl lg:text-[2.65rem] xl:text-[3.25rem] leading-[1.08] sm:leading-[1.05] select-none relative z-0 pb-4 sm:pb-6 lg:pb-8">
                  <span className="block text-white">Be a part of India&apos;s</span>
                  <span className="block text-white mt-1.5 sm:mt-2 lg:mt-2.5">fast-growing</span>
                  <span className="block text-[#7ee3ce] drop-shadow-sm whitespace-nowrap mt-2 sm:mt-2.5 lg:mt-3.5">EV Charging Network</span>
                </h1>
              </div>
            </div>

            {/* Right Column (Desktop): Hero Media Collage Overhanging the Paper Cut matching OSU Reference */}
            <div className="hidden lg:flex lg:col-span-6 relative flex-col items-center lg:items-end w-full pt-8 lg:pt-16 xl:pt-24 -mb-[420px] lg:-mb-[450px] xl:-mb-[480px] z-40 pr-0 lg:pr-0 xl:pr-2 fade-up-slow fade-delay-2">
              {heroMediaCollage}
            </div>
          </div>
        </div>

        {/* Authentic Torn Paper Cutting Edge in the Middle of THE POWER CALLS and HOW WILL YOU CHARGE */}
        <div className="w-full bg-[#00b4d8] leading-none -mb-[1px] pointer-events-none relative z-10 -mt-1 sm:-mt-2 lg:-mt-2.5">
          <TornPaperEdge fillColor="#f1f6fa" heightClass="h-10 sm:h-16" className="z-10" />
        </div>

        {/* Lower White Paper Area: HOW WILL YOU CHARGE + Action Buttons */}
        <div className="w-full bg-[#f1f6fa] relative z-20 pt-0 sm:pt-1 pb-14 sm:pb-18 lg:pb-24 xl:pb-28 px-4 sm:px-8">
          <div className="max-w-[1480px] xl:max-w-[1520px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
              {/* Left Column: High-Contrast Black Block Tags & Action Buttons */}
              <div className="lg:col-span-6 space-y-3 sm:space-y-3.5 -mt-1 sm:-mt-2 ml-4 sm:ml-8 md:ml-12 lg:ml-14 xl:ml-16 fade-up fade-delay-2">
                {/* High-Contrast Grey Block Tags with Paper Cut Background Box */}
                <div className="flex flex-wrap gap-2.5">
                  <PaperCutBox
                    as="span"
                    fillColor="#525252"
                    className="px-3.5 py-1.5 text-white font-poster text-lg sm:text-2xl uppercase tracking-tight"
                  >
                    HOW WILL
                  </PaperCutBox>
                  <PaperCutBox
                    as="span"
                    fillColor="#525252"
                    className="px-3.5 py-1.5 text-white font-poster text-lg sm:text-2xl uppercase tracking-tight"
                  >
                    YOU CHARGE?
                  </PaperCutBox>
                </div>

                {/* Action Buttons & Quick Nav Links */}
                <div className="pt-1.5 sm:pt-2 flex flex-wrap items-center gap-4 sm:gap-6">
                  <PaperCutBox
                    as="button"
                    onClick={onOpenFranchiseModal}
                    fillColor="#00b4d8"
                    className="px-8 py-3.5 text-white font-display font-black text-base uppercase tracking-wider hover:-translate-y-0.5 hover:brightness-105 active:scale-95 cursor-pointer shadow-xl"
                  >
                    APPLY FOR FRANCHISE
                  </PaperCutBox>

                  <div className="flex items-center gap-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#00b4d8]">
                    <a href="#network" className="hover:underline hover:text-[#0077b6] flex items-center gap-1">
                      <span>&gt; EXPLORE STATIONS</span>
                    </a>
                    <Link href="/franchise" className="hover:underline hover:text-[#0077b6] flex items-center gap-1">
                      <span>&gt; GET INFO</span>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Mobile Only: Hero Media Collage */}
              <div className="lg:hidden relative flex flex-col items-center w-full mt-24 sm:mt-32 z-40 fade-up-slow">
                {heroMediaCollage}
              </div>

              {/* Desktop Spacer (6 columns) */}
              <div className="hidden lg:block lg:col-span-6 pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. SECTION: WHY EVION? (India Gate Artwork Full-Bleed Background)          */}
      {/* ========================================================================= */}
      <section id="why-evion" className="relative z-10 pt-20 sm:pt-28 pb-12 sm:pb-16 overflow-hidden bg-[#f1f6fa]">
        {/* Full-Bleed Background Image (Exact User Artwork Filling the Entire Section) */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src="/images/why-evion-india-gate.jpg"
            alt="India Gate Landmark Watercolor Background - EVION Infrastructure"
            fill
            priority
            sizes="100vw"
            className="object-cover object-bottom"
          />
          {/* Directional protective watercolor wash: clear on left (55%+) to showcase India Gate, soft on far right so text never mixes */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent via-55% to-white/90 lg:to-white/95" />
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center min-h-[460px] sm:min-h-[520px]">
            {/* Left Column Spacer: Keeps the entire left 50%-58% clear for India Gate */}
            <div className="hidden lg:block lg:col-span-6 xl:col-span-7" />

            {/* Right Column: Moved far to the right edge */}
            <div className="lg:col-span-6 xl:col-span-5 flex flex-col items-start lg:items-end">
              <div className="w-full max-w-lg xl:max-w-xl space-y-8 sm:space-y-10 bg-white/85 lg:bg-transparent p-6 sm:p-8 lg:p-0 rounded-none backdrop-blur-sm lg:backdrop-blur-none shadow-sm lg:shadow-none border border-white/60 lg:border-0 fade-up fade-delay-1">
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

                {/* Clean Rectangular Search Bar (Exact Reference Style: Input + Black SEARCH Button) */}
                <div id="search-bar" className="pt-2 w-full space-y-2">
                  <div className="flex items-center border border-neutral-300 bg-white shadow-sm overflow-hidden">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search all 50+ Kerala charging locations & corridors..."
                      className="w-full px-4 sm:px-5 py-3.5 text-sm sm:text-base font-normal text-neutral-600 placeholder-neutral-400 bg-transparent focus:outline-none"
                    />
                    <button
                      onClick={() => {
                        const el = document.getElementById("search-results");
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="px-6 sm:px-8 py-3.5 bg-neutral-500 hover:bg-neutral-600 text-white font-display font-black text-xs sm:text-sm tracking-widest uppercase flex items-center gap-2 cursor-pointer transition-colors shrink-0"
                    >
                      <span>SEARCH</span>
                      <Search className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Quick Search Autocomplete Results */}
                  {searchQuery && searchResults.length > 0 && (
                    <div id="search-results" className="p-3 rounded-none border border-neutral-200 bg-white shadow-md space-y-1.5 mt-2">
                      <div className="text-[11px] font-mono font-bold text-neutral-500 uppercase">
                        Matching Fast Chargers ({searchResults.length}):
                      </div>
                      {searchResults.map((hub, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-neutral-700 py-1 border-b border-neutral-200 last:border-0">
                          <MapPin className="w-3.5 h-3.5 text-[#00b4d8] shrink-0" />
                          <span>{hub}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3B. SECTION: WHAT WE DO (Taj Mahal Artwork Full-Bleed Background)         */}
      {/* ========================================================================= */}
      <section id="what-we-do" className="relative z-10 pt-8 sm:pt-12 pb-28 sm:pb-36 lg:pb-40 overflow-hidden bg-[#f1f6fa]">
        {/* Full-Bleed Background Image (Taj Mahal Watercolor Artwork) */}
        <div className="absolute inset-0 z-0 pointer-events-none">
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center min-h-[460px] sm:min-h-[520px]">
            {/* Left Column: Curated Services Summary, Key Capabilities & Station Formats */}
            <div className="lg:col-span-6 xl:col-span-5 flex flex-col items-start">
              <div className="w-full max-w-lg xl:max-w-xl space-y-8 sm:space-y-10 bg-white/85 lg:bg-transparent p-6 sm:p-8 lg:p-0 rounded-none backdrop-blur-sm lg:backdrop-blur-none shadow-sm lg:shadow-none border border-white/60 lg:border-0 fade-up fade-delay-1">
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

                {/* Compact Station Formats Selector (Class A - D) */}
                <div className="pt-2 w-full space-y-2">
                  <div className="flex items-center justify-between border border-neutral-300 bg-white shadow-sm overflow-hidden">
                    <div className="flex items-center flex-1 divide-x divide-neutral-200">
                      {(["A", "B", "C", "D"] as const).map((cls) => (
                        <button
                          key={cls}
                          type="button"
                          onClick={() => setSelectedClass(cls)}
                          className={`flex-1 py-3 text-xs sm:text-sm font-display font-black uppercase tracking-wider transition-colors cursor-pointer ${
                            selectedClass === cls
                              ? "bg-[#00b4d8] text-white"
                              : "bg-white text-neutral-600 hover:bg-neutral-50"
                          }`}
                        >
                          Class {cls}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={onOpenFranchiseModal}
                      className="px-4 sm:px-6 py-3 bg-neutral-500 hover:bg-neutral-600 text-white font-display font-black text-xs sm:text-sm tracking-widest uppercase cursor-pointer transition-colors shrink-0"
                    >
                      INVEST
                    </button>
                  </div>

                  <div className="p-3 border border-neutral-200 bg-white/95 shadow-xs text-xs text-neutral-600 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                    <div>
                      <span className="font-display font-black uppercase text-neutral-700 mr-1.5">
                        Class {selectedClass} — {STATION_FORMATS[selectedClass].name}:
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
      <section id="stories" className="pt-20 sm:pt-28 pb-0 bg-[#7ec8e3] relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10">
          {/* Centered Header (Exact Reference Typography & Accent Bar) */}
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10 fade-up">
            <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight">
              Life on the Grid
            </h2>
            {/* Small Horizontal Accent Bar Directly Under Header Text (Exact Reference Style) */}
            <div className="w-14 sm:w-16 h-1 sm:h-1.5 bg-white mx-auto mt-4 sm:mt-5 shadow-sm" />
          </div>

          {/* Open Paper-Cut Hub Selector & Unboxed Telemetry Header Bar */}
          <div className="space-y-5 pb-8 fade-up fade-delay-1">
            {/* Slanted Hand-Cut Paper Pennant Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
              {GRID_STATIONS.map((station, idx) => {
                const isActive = idx === activeStationIdx;
                return (
                  <button
                    key={station.id}
                    type="button"
                    onClick={() => setActiveStationIdx(idx)}
                    className={`px-5 py-2 font-display font-black text-xs sm:text-sm uppercase tracking-wider transition-all cursor-pointer ${
                      isActive
                        ? "bg-[#06283d] text-[#7ee3ce] scale-105 shadow-lg"
                        : "bg-white/90 text-neutral-700 hover:bg-white hover:scale-[1.03] shadow-sm"
                    }`}
                    style={{
                      clipPath: "polygon(0 0, 93% 0, 100% 50%, 93% 100%, 0 100%, 5% 50%)",
                    }}
                  >
                    {station.city === "Thiruvananthapuram"
                      ? "Trivandrum"
                      : station.city === "Kochi (Kakkanad)"
                      ? "Infopark"
                      : station.city}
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
        <div className="w-full relative fade-up fade-delay-2">
          {/* Upper Sky-Blue Torn Paper Overhang Casting Shadow onto Google Map */}
          <div className="w-full leading-none -mb-6 sm:-mb-9 pointer-events-none relative z-20">
            <TornPaperEdge fillColor="#7ec8e3" flipY={true} heightClass="h-10 sm:h-14" />
          </div>

          {/* Interactive Live Google Map */}
          <div className="w-full bg-neutral-100 relative z-10">
            <iframe
              key={activeStation.id}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(activeStation.mapQuery)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
              title={`Google Map - ${activeStation.name}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-[420px] sm:h-[480px] lg:h-[520px] border-0 block"
            />
          </div>
        </div>
      </section>

      {/* Authentic Torn Paper Cutting Edge Directly Transitioning Google Map into The State's Network */}
      <div className="w-full leading-none -mt-7 sm:-mt-10 -mb-[1px] pointer-events-none relative z-30">
        <TornPaperEdge fillColor="#00b7dc" flipX={true} heightClass="h-10 sm:h-14" />
      </div>

      {/* ========================================================================= */}
      {/* 6. SECTION: BECOME A FRANCHISEE (The State's Network Banner in Brand Colors)*/}
      {/* ========================================================================= */}
      <section id="states-network" className="relative w-full overflow-hidden bg-[#00b4d8]">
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
          <div className="absolute inset-0 bg-gradient-to-r from-[#00b4d8] via-[#00b4d8]/85 to-transparent md:hidden pointer-events-none" />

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
                    className="inline-flex items-center gap-3 px-8 sm:px-10 py-3.5 sm:py-4 bg-white hover:bg-neutral-100 text-neutral-700 font-display font-black text-sm sm:text-base uppercase tracking-wider transition-all shadow-xl hover:shadow-2xl cursor-pointer"
                  >
                    <span>MEET OUR FOUNDER</span>
                    <ArrowRight className="w-5 h-5 text-neutral-700" />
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

        {/* Authentic Torn Paper Cutting Edge Transition into Turquoise Ways to Charge Section */}
        <div className="w-full bg-white leading-none -mb-[1px] pointer-events-none">
          <TornPaperEdge fillColor="#00b4d8" heightClass="h-10 sm:h-16" />
        </div>

        {/* Lower Section: Asymmetric Open Editorial Ways to Charge + Preserved RFID Card */}
        <div className="bg-[#00b4d8] py-16 sm:py-24 px-4 sm:px-8 relative overflow-hidden text-white">
          {/* Localized Paper Crease Fold Line cutting across field */}
          <div
            className="absolute top-0 left-[22%] w-80 h-full pointer-events-none opacity-20"
            style={{
              background: "linear-gradient(115deg, transparent 48%, rgba(0,0,0,0.3) 49.5%, rgba(255,255,255,0.55) 50.5%, transparent 52%)",
            }}
          />

          <div className="max-w-[1360px] mx-auto relative z-10 fade-up">
            {/* Open Section Eyebrow & Headline Directly on Turquoise Paper */}
            <div className="mb-10 sm:mb-14 max-w-2xl">
              <span className="text-xs font-mono font-black uppercase tracking-[0.22em] text-[#06283d] block mb-2">
                EFFORTLESS ACCESS • THREE WAYS TO START
              </span>
              <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[0.94] text-white">
                Plug In. Tap. Or Go.
              </h2>
              <div className="w-16 h-1.5 bg-[#7ee3ce] mt-3 shadow-xs" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left 7 Columns: Unboxed Open Paper-Cut Editorial Rows (Mobile App + Auto Charge) */}
              <div className="lg:col-span-7 divide-y divide-white/30 border-y border-white/30">
                {/* Row 1: MOBILE APP (Open Horizontal Layout — Zero Box Card) */}
                <div className="py-8 sm:py-10 flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8 group">
                  {/* Cropped Smartphone Silhouette Peeking Upward */}
                  <div className="shrink-0 w-28 sm:w-32 h-32 sm:h-36 flex items-end justify-center overflow-hidden border-b-2 border-white/40">
                    <div className="w-26 sm:w-28 h-28 sm:h-32 rounded-t-[22px] bg-[#0a141f] border-t-[3px] border-x-[3px] border-white/80 p-1.5 pb-0 shadow-xl group-hover:-translate-y-1 transition-transform duration-300">
                      <div className="w-full h-full rounded-t-[16px] bg-gradient-to-b from-[#0077b6] via-[#0096c7] to-[#061523] flex flex-col items-center pt-2 px-2.5">
                        <div className="w-9 h-2 bg-black rounded-full mb-5" />
                        <Image
                          src="/images/evion-logo-white.png"
                          alt="EVION Mobile App"
                          width={84}
                          height={22}
                          className="w-16 h-auto object-contain"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Open Typography + Store Badges */}
                  <div className="flex-1 text-center sm:text-left space-y-2.5">
                    <div className="flex items-center justify-center sm:justify-start gap-2.5">
                      <span className="font-mono text-xs font-black text-[#06283d] bg-[#7ee3ce] px-2 py-0.5">
                        01
                      </span>
                      <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-wide text-white">
                        MOBILE APP
                      </h3>
                    </div>
                    <p className="text-sm sm:text-base text-white/95 font-medium leading-relaxed">
                      Select The Charger Connect Your Vehicle. Click Start Charging.
                    </p>

                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 pt-2">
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

                {/* Row 2: JUST - PLUG & CHARGE (Open Horizontal Layout — Zero Box Card) */}
                <div className="py-8 sm:py-10 flex flex-col sm:flex-row items-center gap-6 sm:gap-8 group">
                  {/* Skewed Neon AUTO CHARGE Emblem */}
                  <div className="shrink-0 w-36 sm:w-44 flex items-center justify-center">
                    <div className="relative group-hover:scale-105 transition-transform duration-300">
                      <span className="block text-right text-[9px] font-display font-black italic tracking-widest text-[#06283d] mb-0.5 pr-1">
                        EVION
                      </span>
                      <div className="-skew-x-12 px-4 py-2 bg-[#06121d] border-2 border-white shadow-[0_12px_28px_rgba(6,40,61,0.35)]">
                        <span className="font-display font-black italic text-xl sm:text-2xl tracking-wide text-[#7ee3ce] uppercase block whitespace-nowrap">
                          AUTO CHARGE
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Open Typography */}
                  <div className="flex-1 text-center sm:text-left space-y-2">
                    <div className="flex items-center justify-center sm:justify-start gap-2.5">
                      <span className="font-mono text-xs font-black text-[#06283d] bg-[#7ee3ce] px-2 py-0.5">
                        02
                      </span>
                      <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-wide text-white">
                        JUST - PLUG &amp; CHARGE
                      </h3>
                    </div>
                    <p className="text-sm sm:text-base text-white/95 font-medium leading-relaxed">
                      Avoid The Hassle Just Start Charging!
                    </p>
                  </div>
                </div>
              </div>

              {/* Right 5 Columns: Preserved RFID CARD Design (White Card Background) */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl bg-white border border-white/80 px-6 sm:px-8 pt-9 pb-8 flex flex-col items-center text-center shadow-[0_20px_50px_rgba(6,40,61,0.22)] group hover:border-[#7ee3ce] transition-all duration-300 relative overflow-hidden">
                  {/* Official EVION Dual RFID Smart Cards */}
                  <div className="h-32 sm:h-36 w-full flex items-center justify-center mb-6 relative">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,180,216,0.16),transparent_70%)] blur-lg pointer-events-none" />
                    <Image
                      src="/images/evion-rfid-card-transparent.png"
                      alt="Official EVION Dual RFID Smart Cards"
                      width={1024}
                      height={652}
                      className="w-44 sm:w-48 h-auto object-contain -rotate-6 group-hover:rotate-0 group-hover:scale-105 drop-shadow-[0_14px_24px_rgba(0,0,0,0.24)] transition-all duration-500 relative z-10"
                    />
                  </div>

                  <h3 className="font-display font-black text-xl sm:text-2xl uppercase tracking-wide text-neutral-800">
                    RFID CARD
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mt-2.5">
                    Connect Your Vehicle
                    <br />
                    Tap Your RFID Card To Start
                  </p>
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
                <li><Link href="/franchise" className="hover:text-[#00b4d8] transition-colors">70 / 30 Revenue-Share Model</Link></li>
                <li><Link href="/franchise" className="hover:text-[#00b4d8] transition-colors">FOCO (Franchise Owned, Company Operated)</Link></li>
                <li><Link href="/franchise" className="hover:text-[#00b4d8] transition-colors">COCO (Company Owned, Company Operated)</Link></li>
                <li><Link href="/franchise" className="hover:text-[#00b4d8] transition-colors">SBI EV Mitra Loan Support</Link></li>
                <li><Link href="/franchise" className="hover:text-[#00b4d8] transition-colors">Turnkey Site Feasibility Survey</Link></li>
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
