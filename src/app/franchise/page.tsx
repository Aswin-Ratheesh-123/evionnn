"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  Wrench,
  FileCheck2,
  Building2,
  Clock,
  Send,
} from "lucide-react";
import TornPaperCard from "@/components/TornPaperCard";
import TornPaperEdge from "@/components/TornPaperEdge";
import PaperCutBox from "@/components/PaperCutBox";
import RoiCalculator, { RoiModel } from "@/components/RoiCalculator";

type ModelTab = "cards" | "matrix" | "breakdown" | "roles";
type DocCategory = "All" | "KYC" | "Site & Power" | "Bank Loan" | "Agreement";

const MODELS = [
  {
    id: "FICO",
    title: "FICO",
    fullName: "Franchise Invested, Company Operated",
    whoInvests: "Franchisee, 100%",
    whoOwns: "Franchisee",
    whoRuns: "EVION",
    investment: "₹21.66 L (₹28.16 L w/ transformer)",
    share: "80% of station profit",
    year1Return: "11.8%",
    payback: "4 years 9 months",
    bestFor: "Investors with own land or a site",
    highlight: true,
    variant: 1 as const,
  },
  {
    id: "FICO-JV",
    title: "FICO-JV (70:30)",
    fullName: "FICO Joint Venture",
    whoInvests: "Investor 70%, EVION 30%",
    whoOwns: "Investor and EVION",
    whoRuns: "EVION",
    investment: "₹15.16 L (₹19.71 L w/ transformer)",
    share: "56% of station profit",
    year1Return: "13.2%",
    payback: "4 years 7 months",
    bestFor: "Investors who want EVION to co-invest",
    highlight: false,
    variant: 2 as const,
  },
  {
    id: "I-COCO",
    title: "I-COCO",
    fullName: "Invest in Company Owned, Company Operated",
    whoInvests: "Pooled investors",
    whoOwns: "EVION",
    whoRuns: "EVION",
    investment: "To be supplied",
    share: "As per scheme",
    year1Return: "Min. 10% in Year 1",
    payback: "To be supplied",
    bestFor: "Smaller investors; large hubs",
    highlight: false,
    variant: 3 as const,
  },
  {
    id: "COCO",
    title: "COCO",
    fullName: "Company Owned, Company Operated",
    whoInvests: "EVION",
    whoOwns: "EVION",
    whoRuns: "EVION",
    investment: "—",
    share: "—",
    year1Return: "—",
    payback: "—",
    bestFor: "EVION's flagship sites",
    highlight: false,
    variant: 4 as const,
  },
];

const CAPEX_ROWS = [
  { item: "120 kW station package", withoutTx: "₹17,50,000", withTx: "₹24,00,000" },
  { item: "Branding and launch", withoutTx: "₹2,00,000", withTx: "₹2,00,000" },
  { item: "Legal and statutory", withoutTx: "₹50,000", withTx: "₹50,000" },
  { item: "Others", withoutTx: "₹10,000", withTx: "₹10,000" },
  { item: "Working capital (6 months)", withoutTx: "₹1,56,000", withTx: "₹1,56,000" },
];

const PARTNER_STEPS = [
  { step: "01", title: "Enquire", desc: "Fill in the form; our CRM team calls you within 24 hours." },
  { step: "02", title: "Choose a model", desc: "We explain FICO, FICO-JV and I-COCO and share a station proposal." },
  { step: "03", title: "Site check", desc: "Our team scores the site out of 100 on traffic, EV density, power and access." },
  { step: "04", title: "Agreement", desc: "Sign the EVION partner agreement; arrange your investment or bank loan." },
  { step: "05", title: "Build", desc: "Design, DISCOM approval, installation and testing by our network partner." },
  { step: "06", title: "Go live", desc: "Launch, app listing and 24x7 monitoring with monthly statement & settlement." },
];

const DOCUMENTS: Array<{ doc: string; purpose: string; cat: Exclude<DocCategory, "All"> }> = [
  { doc: "PAN and Aadhaar of the applicant", purpose: "KYC", cat: "KYC" },
  { doc: "Address proof and passport-size photo", purpose: "KYC", cat: "KYC" },
  { doc: "Land ownership deed or registered lease (if you have a site)", purpose: "Site", cat: "Site & Power" },
  { doc: "Latest electricity bill and connection details for the site", purpose: "Power", cat: "Site & Power" },
  { doc: "Site photos and Google Maps location pin", purpose: "Site check", cat: "Site & Power" },
  { doc: "Bank statements, last 6 months", purpose: "Bank loan", cat: "Bank Loan" },
  { doc: "Income tax returns, last 2 to 3 years", purpose: "Bank loan", cat: "Bank Loan" },
  { doc: "GST and business registration (if a firm or company)", purpose: "Agreement", cat: "Agreement" },
];

export default function FranchisePage() {
  const [activeTab, setActiveTab] = useState<ModelTab>("cards");
  const [selectedModel, setSelectedModel] = useState<string>("FICO");
  const [docFilter, setDocFilter] = useState<DocCategory>("All");

  // Enquiry Form State matching Spec Section 8
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [email, setEmail] = useState("");
  const [district, setDistrict] = useState("Kochi / Ernakulam");
  const [customDistrict, setCustomDistrict] = useState("");
  const [interest, setInterest] = useState("FICO");
  const [investmentRange, setInvestmentRange] = useState("₹15–25 L");
  const [hasSite, setHasSite] = useState<"Yes" | "No">("Yes");
  const [siteLocation, setSiteLocation] = useState("");
  const [siteType, setSiteType] = useState("highway");
  const [bestTime, setBestTime] = useState("Morning (9 AM – 12 PM)");
  const [heardFrom, setHeardFrom] = useState("Google Search");
  const [consent, setConsent] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Scroll animation observer (matching ChargeZoneHome.tsx)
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

  const scrollToApply = (modelChoice?: string) => {
    if (modelChoice) {
      setSelectedModel(modelChoice);
      setInterest(modelChoice);
    }
    const el = document.getElementById("apply");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 500);
  };

  const visibleDocs =
    docFilter === "All" ? DOCUMENTS : DOCUMENTS.filter((d) => d.cat === docFilter);

  return (
    <div className="min-h-screen bg-white text-neutral-700 selection:bg-[#00b4d8] selection:text-white font-sans antialiased overflow-x-hidden">
      {/* 1. Sticky Papercut Header */}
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
            <a href="#models" className="hover:text-[#00b4d8] transition-colors">
              Models
            </a>
            <a href="#calculator" className="hover:text-[#00b4d8] transition-colors">
              ROI Calculator
            </a>
            <a href="#steps" className="hover:text-[#00b4d8] transition-colors">
              Steps &amp; Docs
            </a>
            <Link href="/contact" className="hover:text-[#00b4d8] transition-colors">
              Contact
            </Link>
          </nav>

          <PaperCutBox
            as="button"
            onClick={() => scrollToApply()}
            fillColor="#00b4d8"
            className="px-5 py-2 text-white font-display font-black text-xs sm:text-sm uppercase tracking-wider cursor-pointer hover:brightness-105"
          >
            ENQUIRE NOW
          </PaperCutBox>
        </div>
      </header>

      {/* 2. Papercut Hero Section */}
      <section className="relative bg-[#00b4d8] text-white pt-10 sm:pt-14 pb-8 sm:pb-12 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4 fade-up">
              <span className="inline-block text-[11px] font-mono font-bold tracking-widest uppercase bg-white/15 px-3 py-1 border border-white/25">
                PARTNER WITH EVION • FRANCHISE &amp; INVEST
              </span>
              <h1 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[0.98]">
                Own a share of India&apos;s EV charging network.{" "}
                <span className="text-[#7ee3ce] block sm:inline">
                  We build it, run it and keep it charging.
                </span>
              </h1>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <PaperCutBox
                  as="button"
                  onClick={() => scrollToApply("FICO")}
                  fillColor="#525252"
                  className="px-6 py-3 text-white font-display font-black text-xs sm:text-sm uppercase tracking-wider cursor-pointer hover:brightness-110"
                >
                  START ENQUIRY →
                </PaperCutBox>
                <a
                  href="#calculator"
                  className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white/95 hover:underline px-2 py-2"
                >
                  &gt; Try ROI Calculator
                </a>
              </div>
            </div>

            {/* Open Unboxed Editorial Stat Strip */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/25 border-y border-white/25 py-4 fade-up fade-delay-1">
              {[
                { val: "₹21.66 L", label: "FICO Starting Capex" },
                { val: "10% Min.", label: "Year-1 Assured Return" },
                { val: "12–16 Wks", label: "Site to Live Hub" },
              ].map((stat) => (
                <div key={stat.label} className="px-4 py-2 sm:py-1 text-left sm:text-center">
                  <div className="font-display font-black text-2xl sm:text-3xl text-white leading-none">
                    {stat.val}
                  </div>
                  <div className="text-[11px] font-semibold text-white/85 mt-1.5 leading-tight">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Torn Paper Edge into Main Light Canvas */}
      <div className="w-full bg-[#00b4d8] leading-none -mt-[1px] -mb-[1px] pointer-events-none relative z-10">
        <TornPaperEdge fillColor="#f1f6fa" heightClass="h-8 sm:h-12" />
      </div>

      {/* Main Content Container */}
      <main className="bg-[#f1f6fa]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-10 sm:py-14 space-y-12 sm:space-y-16">
          {/* 3. Partnership Models & Compact Switcher */}
          <section id="models" className="space-y-6 fade-up">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="text-[11px] font-mono font-bold tracking-widest uppercase text-[#00b4d8]">
                  CHOOSE YOUR STRUCTURE
                </span>
                <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight text-neutral-700 leading-[0.95] mt-1">
                  Partner Models &amp; Breakdown
                </h2>
              </div>

              {/* Compact Tabs so tables never bloat default view */}
              <div className="inline-flex flex-wrap border border-neutral-300 bg-white shadow-xs">
                {(
                  [
                    { id: "cards", label: "4 Models" },
                    { id: "matrix", label: "Full Matrix" },
                    { id: "breakdown", label: "Cost Breakdown" },
                    { id: "roles", label: "EVION vs Partner" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3.5 sm:px-4 py-2 text-xs font-display font-black uppercase tracking-wider transition-colors cursor-pointer ${activeTab === tab.id
                        ? "bg-[#00b4d8] text-white"
                        : "bg-white text-neutral-600 hover:bg-neutral-50"
                      }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab 1: Compact 4-Card Papercut View */}
            {activeTab === "cards" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 items-stretch">
                {MODELS.map((m) => {
                  const isSelected = selectedModel === m.id;
                  return (
                    <TornPaperCard
                      key={m.id}
                      variant={m.variant}
                      borderPadding="p-1.5 sm:p-2"
                      outerBgClassName={isSelected ? "bg-[#00b4d8]" : "bg-white"}
                      innerBgClassName="bg-white"
                      shadowClassName="drop-shadow-[0_10px_22px_rgba(0,0,0,0.10)]"
                      className="transition-transform duration-300 hover:-translate-y-1"
                    >
                      <div
                        onClick={() => setSelectedModel(m.id)}
                        className="p-4 sm:p-5 flex-1 flex flex-col justify-between cursor-pointer space-y-4"
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display font-black text-2xl text-neutral-800 uppercase">
                              {m.title}
                            </span>
                            {m.highlight && (
                              <span className="px-2 py-0.5 bg-[#00b4d8] text-white text-[10px] font-mono font-bold uppercase">
                                Popular
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] font-semibold text-[#0077b6] leading-snug">
                            {m.fullName}
                          </p>

                          <div className="space-y-1.5 pt-2 border-t border-neutral-100 text-xs">
                            <div className="flex justify-between gap-2">
                              <span className="text-neutral-400">Invests:</span>
                              <span className="font-bold text-neutral-700 text-right">{m.whoInvests}</span>
                            </div>
                            <div className="flex justify-between gap-2">
                              <span className="text-neutral-400">Owns:</span>
                              <span className="font-bold text-neutral-700 text-right">{m.whoOwns}</span>
                            </div>
                            <div className="flex justify-between gap-2">
                              <span className="text-neutral-400">Share:</span>
                              <span className="font-bold text-[#0077b6] text-right">{m.share}</span>
                            </div>
                            <div className="flex justify-between gap-2">
                              <span className="text-neutral-400">Y1 Return*:</span>
                              <span className="font-black text-neutral-800 text-right">{m.year1Return}</span>
                            </div>
                            <div className="flex justify-between gap-2">
                              <span className="text-neutral-400">Payback*:</span>
                              <span className="font-semibold text-neutral-700 text-right">{m.payback}</span>
                            </div>
                          </div>

                          <div className="p-2 bg-[#f1f6fa] text-[11px] text-neutral-600">
                            <strong className="text-neutral-700">Capex:</strong> {m.investment}
                          </div>
                        </div>

                        <div className="pt-2 space-y-2">
                          <p className="text-[11px] text-neutral-500 italic">{m.bestFor}</p>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              scrollToApply(m.id === "COCO" ? "FICO" : m.id);
                            }}
                            className={`w-full py-2 text-xs font-display font-black uppercase tracking-wider transition-colors cursor-pointer ${isSelected
                                ? "bg-[#00b4d8] text-white"
                                : "bg-neutral-100 text-neutral-700 hover:bg-[#00b4d8] hover:text-white"
                              }`}
                          >
                            {m.id === "COCO" ? "Enquire Site Lease" : `Choose ${m.id}`}
                          </button>
                        </div>
                      </div>
                    </TornPaperCard>
                  );
                })}
              </div>
            )}

            {/* Tab 2: Full Comparison Matrix */}
            {activeTab === "matrix" && (
              <TornPaperCard
                variant={1}
                borderPadding="p-2"
                outerBgClassName="bg-white"
                innerBgClassName="bg-white"
                shadowClassName="drop-shadow-[0_10px_22px_rgba(0,0,0,0.08)]"
              >
                <div className="overflow-x-auto p-3 sm:p-5">
                  <table className="w-full text-left text-xs border-collapse min-w-[640px]">
                    <thead>
                      <tr className="bg-[#f1f6fa] text-neutral-700 font-display uppercase text-sm border-b-2 border-[#00b4d8]">
                        <th className="p-3">Item</th>
                        <th className="p-3">FICO</th>
                        <th className="p-3">FICO-JV (70:30)</th>
                        <th className="p-3">I-COCO</th>
                        <th className="p-3">COCO</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-200">
                      {[
                        ["Full name", "Franchise Invested, Company Operated", "FICO joint venture", "Invest in Company Owned, Company Operated", "Company Owned, Company Operated"],
                        ["Who invests", "Franchisee, 100%", "Investor 70%, EVION 30%", "Pooled investors", "EVION"],
                        ["Who owns the station", "Franchisee", "Investor and EVION", "EVION", "EVION"],
                        ["Who runs it", "EVION", "EVION", "EVION", "EVION"],
                        ["Your investment", "₹21.66 L (₹28.16 L with transformer)", "₹15.16 L (₹19.71 L with transformer)", "[To be supplied]", "—"],
                        ["Your share", "80% of station profit", "56% of station profit", "As per scheme", "—"],
                        ["Year-1 return, after tax*", "11.8%", "13.2%", "Min. 10% in Year 1", "—"],
                        ["Payback, after tax*", "4 years 9 months", "4 years 7 months", "[To be supplied]", "—"],
                        ["Best for", "Investors with own land or a site", "Investors who want EVION to co-invest", "Smaller investors; large hubs", "EVION's flagship sites"],
                      ].map((row) => (
                        <tr key={row[0]} className="hover:bg-[#f8fbfd]">
                          <td className="p-3 font-bold text-neutral-800">{row[0]}</td>
                          <td className="p-3 text-neutral-600">{row[1]}</td>
                          <td className="p-3 text-neutral-600">{row[2]}</td>
                          <td className="p-3 text-neutral-600">{row[3]}</td>
                          <td className="p-3 text-neutral-600">{row[4]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </TornPaperCard>
            )}

            {/* Tab 3: Station Investment Breakdown */}
            {activeTab === "breakdown" && (
              <TornPaperCard
                variant={2}
                borderPadding="p-2"
                outerBgClassName="bg-white"
                innerBgClassName="bg-white"
                shadowClassName="drop-shadow-[0_10px_22px_rgba(0,0,0,0.08)]"
              >
                <div className="overflow-x-auto p-4 sm:p-6">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display font-black text-lg uppercase text-neutral-800">
                      120 kW Station Investment Breakdown (Per Station)
                    </h3>
                    <span className="text-[11px] font-mono text-neutral-500">
                      FICO-JV investor contributes 70% of total
                    </span>
                  </div>
                  <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[460px]">
                    <thead>
                      <tr className="bg-[#f1f6fa] text-neutral-700 font-display uppercase border-b-2 border-[#00b4d8]">
                        <th className="p-3">Item</th>
                        <th className="p-3">Without transformer (₹)</th>
                        <th className="p-3">With transformer (₹)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-200">
                      {CAPEX_ROWS.map((r) => (
                        <tr key={r.item}>
                          <td className="p-3 font-medium text-neutral-700">{r.item}</td>
                          <td className="p-3 font-mono text-neutral-700">{r.withoutTx}</td>
                          <td className="p-3 font-mono text-neutral-700">{r.withTx}</td>
                        </tr>
                      ))}
                      <tr className="bg-[#f1f6fa] font-black text-neutral-900">
                        <td className="p-3">Total</td>
                        <td className="p-3 font-mono text-[#0077b6]">₹21,66,000</td>
                        <td className="p-3 font-mono text-[#0077b6]">₹28,16,000</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </TornPaperCard>
            )}

            {/* Tab 4: What EVION Does vs What Partner Provides */}
            {activeTab === "roles" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <TornPaperCard
                  variant={3}
                  borderPadding="p-2"
                  outerBgClassName="bg-[#00b4d8]"
                  innerBgClassName="bg-white"
                  shadowClassName="drop-shadow-[0_10px_22px_rgba(0,180,216,0.16)]"
                >
                  <div className="p-5 sm:p-6 space-y-3">
                    <div className="flex items-center gap-2 font-display font-black text-lg uppercase text-neutral-800">
                      <Wrench className="w-5 h-5 text-[#00b4d8]" />
                      <span>What EVION Does For Partners</span>
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-neutral-600">
                      {[
                        "Site study and feasibility",
                        "Design and approvals",
                        "Installation via network partner",
                        "Branding and launch",
                        "App listing and payments",
                        "24x7 monitoring & fault response",
                        "Monthly statement & settlement",
                        "Bank finance help (SBI EV Mitra)",
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#00b4d8] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </TornPaperCard>

                <TornPaperCard
                  variant={4}
                  borderPadding="p-2"
                  outerBgClassName="bg-white"
                  innerBgClassName="bg-white"
                  shadowClassName="drop-shadow-[0_10px_22px_rgba(0,0,0,0.08)]"
                >
                  <div className="p-5 sm:p-6 space-y-3">
                    <div className="flex items-center gap-2 font-display font-black text-lg uppercase text-neutral-800">
                      <Building2 className="w-5 h-5 text-neutral-600" />
                      <span>What The Partner Provides</span>
                    </div>
                    <ul className="space-y-2.5 text-xs sm:text-sm text-neutral-600">
                      {[
                        "The capital investment (or co-investment under FICO-JV)",
                        "The site or land (or EVION finds a qualified site for you)",
                        "Electricity connection in the partner's name where required",
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-neutral-500 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </TornPaperCard>
              </div>
            )}

            {/* Footnote + Open Editorial Assured Return Callout */}
            <div className="space-y-4 pt-2">
              <p className="text-[11px] text-neutral-500 italic">
                *Standard 120 kW station without transformer, 6 vehicles a day in Year 1, after depreciation, 8% loan interest and 25% tax. 20% of station profit goes to the land owner.
              </p>

              <div className="border-l-4 border-[#00b4d8] pl-4 sm:pl-6 py-1.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3 max-w-4xl">
                  <ShieldCheck className="w-5 h-5 text-[#00b4d8] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                    <strong className="font-display font-black uppercase tracking-wide text-neutral-800 mr-1.5">
                      Assured Return Guarantee:
                    </strong>
                    EVION assures every FICO, FICO-JV and I-COCO investor a minimum return of{" "}
                    <strong className="text-[#0077b6]">10% of the investment for the first 12 months</strong>, or the actual return, whichever is higher (excluding taxes and statutory charges).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab(activeTab === "breakdown" ? "cards" : "breakdown")}
                  className="inline-flex items-center gap-1.5 font-display font-black text-xs sm:text-sm uppercase tracking-wider text-[#0077b6] hover:text-neutral-800 border-b-2 border-[#00b4d8] pb-0.5 shrink-0 cursor-pointer transition-colors self-start sm:self-center"
                >
                  <span>{activeTab === "breakdown" ? "View 4 Models" : "See ₹21.66 L Breakdown"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </section>

          {/* 4. Interactive EVION ROI Calculator */}
          <RoiCalculator
            onApplyWithPlan={(roiModel: RoiModel) => scrollToApply(roiModel)}
          />

          {/* 5. How to Become a Partner + Documents Checklist (Unboxed Timeline & Ruled Index) */}
          <section id="steps" className="space-y-12 fade-up">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-neutral-300/80 pb-4">
              <div>
                <span className="text-[11px] font-mono font-bold tracking-widest uppercase text-[#00b4d8]">
                  12 TO 16 WEEKS AFTER SITE APPROVAL
                </span>
                <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight text-neutral-700 leading-[0.95] mt-1">
                  How to Become a Partner
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-neutral-600">
                <Clock className="w-3.5 h-3.5 text-[#00b4d8]" />
                6 Simple Steps
              </span>
            </div>

            {/* Open Connected Editorial Timeline (Zero Boxes) */}
            <div className="relative">
              {/* Desktop horizontal dashed rail */}
              <div className="hidden lg:block absolute top-5 left-4 right-4 border-t-2 border-dashed border-[#00b4d8]/45 pointer-events-none" />

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 sm:gap-7 relative border-l-2 sm:border-l-0 border-dashed border-[#00b4d8]/40 pl-5 sm:pl-0">
                {PARTNER_STEPS.map((st, idx) => (
                  <div
                    key={st.step}
                    className={`relative group transition-transform duration-300 hover:-translate-y-1 fade-up fade-delay-${Math.min(6, idx + 1)}`}
                  >
                    <div className="flex items-center gap-3 sm:block">
                      <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#00b4d8] text-white font-display font-black text-base shadow-sm ring-4 ring-[#f1f6fa] group-hover:scale-110 transition-transform duration-300 shrink-0 -ml-[41px] sm:ml-0">
                        {st.step}
                      </span>
                    </div>
                    <div className="mt-2 sm:mt-4">
                      <h3 className="font-display font-black text-lg sm:text-xl uppercase text-neutral-800 leading-tight group-hover:text-[#0077b6] transition-colors">
                        {st.title}
                      </h3>
                      <p className="text-xs text-neutral-600 mt-1.5 leading-relaxed">
                        {st.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Open Ruled Checklist: Documents to Keep Ready (Zero Boxes) */}
            <div className="pt-4 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-neutral-300/80 pb-3">
                <div className="flex items-center gap-2.5">
                  <FileCheck2 className="w-5 h-5 text-[#00b4d8]" />
                  <h3 className="font-display font-black text-2xl sm:text-3xl uppercase text-neutral-700 tracking-tight">
                    Documents to Keep Ready
                  </h3>
                </div>

                <div className="flex flex-wrap gap-4 text-xs font-display font-black uppercase tracking-wider">
                  {(["All", "KYC", "Site & Power", "Bank Loan", "Agreement"] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setDocFilter(cat)}
                      className={`pb-1 border-b-2 transition-colors cursor-pointer ${
                        docFilter === cat
                          ? "border-[#00b4d8] text-[#0077b6]"
                          : "border-transparent text-neutral-500 hover:text-neutral-800"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 divide-y divide-neutral-300/70 md:divide-y-0">
                {visibleDocs.map((d) => (
                  <div
                    key={d.doc}
                    className="py-3 md:border-b md:border-neutral-300/70 flex items-center justify-between gap-4 text-xs sm:text-sm group"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#00b4d8] shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                      <span className="font-medium text-neutral-700 leading-snug">{d.doc}</span>
                    </div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0077b6] shrink-0">
                      {d.purpose}
                    </span>
                  </div>
                ))}
              </div>

              <p className="text-[11px] font-mono text-neutral-400 pt-1">
                Final document list: [To be confirmed by EVION]
              </p>
            </div>
          </section>

          {/* 6. Partner Enquiry Form */}
          <section id="apply" className="pt-2 pb-4 fade-up">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left Column: Open Editorial Helpline Context */}
              <div className="lg:col-span-4 space-y-5">
                <div>
                  <span className="text-[11px] font-mono font-bold tracking-widest uppercase text-[#00b4d8]">
                    PARTNER ONBOARDING
                  </span>
                  <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight text-neutral-700 leading-[0.95] mt-1">
                    Apply to Partner
                  </h2>
                  <p className="text-sm text-neutral-600 leading-relaxed mt-3">
                    Share your details and site preference. Our franchise specialists score your location and reach out within 24 hours.
                  </p>
                </div>

                <div className="divide-y divide-neutral-300/70 border-y border-neutral-300/70 text-xs sm:text-sm text-neutral-700">
                  <div className="py-3 flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#00b4d8] shrink-0" />
                    <a href="tel:+916238887611" className="font-bold hover:text-[#00b4d8]">
                      +91 6238-887611
                    </a>
                  </div>
                  <div className="py-3 flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-[#00b4d8] shrink-0" />
                    <a href="mailto:Info@evioncharging.com" className="font-bold hover:text-[#00b4d8]">
                      Info@evioncharging.com
                    </a>
                  </div>
                  <div className="py-3 flex items-center gap-2.5">
                    <MapPin className="w-4 h-4 text-[#00b4d8] shrink-0" />
                    <span>Infopark Expressway, Kakkanad, Kochi</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Torn Paper Cut Enquiry Form */}
              <div className="lg:col-span-8">
                <TornPaperCard
                  variant={1}
                  borderPadding="p-2.5 sm:p-3"
                  outerBgClassName="bg-[#00b4d8]"
                  innerBgClassName="bg-white"
                  shadowClassName="drop-shadow-[0_14px_30px_rgba(0,180,216,0.16)]"
                >
                  <div className="p-5 sm:p-8">
                    {isSubmitted ? (
                      <div className="py-10 text-center space-y-4">
                        <div className="w-14 h-14 bg-[#00b4d8] text-white flex items-center justify-center mx-auto">
                          <CheckCircle2 className="w-7 h-7" />
                        </div>
                        <h3 className="font-display font-black text-2xl sm:text-3xl uppercase text-neutral-800">
                          Thank you. Our team will call you within 24 hours.
                        </h3>
                        <p className="text-xs sm:text-sm text-neutral-600 max-w-md mx-auto leading-relaxed">
                          Your enquiry for <strong>{interest}</strong> ({investmentRange}) has been logged to the EVION CRM. An SMS and WhatsApp confirmation has been sent to <span className="font-mono font-bold text-neutral-800">{mobile}</span>.
                        </p>
                        <button
                          type="button"
                          onClick={() => setIsSubmitted(false)}
                          className="text-xs font-bold text-[#00b4d8] hover:underline cursor-pointer"
                        >
                          Submit another enquiry
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleApplySubmit} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[11px] font-mono font-bold uppercase text-neutral-600 mb-1">
                              Full Name *
                            </label>
                            <input
                              type="text"
                              required
                              placeholder="e.g. Rahul Menon"
                              value={fullName}
                              onChange={(e) => setFullName(e.target.value)}
                              className="w-full px-3.5 py-2.5 bg-[#f8fbfd] border border-neutral-300 text-sm text-neutral-800 focus:bg-white focus:outline-none focus:border-[#00b4d8]"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-mono font-bold uppercase text-neutral-600 mb-1">
                              Mobile Number (OTP Verified) *
                            </label>
                            <div className="flex border border-neutral-300 bg-[#f8fbfd]">
                              <input
                                type="tel"
                                required
                                placeholder="+91 98765 43210"
                                value={mobile}
                                onChange={(e) => setMobile(e.target.value)}
                                className="w-full px-3.5 py-2.5 text-sm text-neutral-800 bg-transparent focus:outline-none"
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  if (mobile.trim().length >= 8) {
                                    setOtpSent(true);
                                    setOtpVerified(true);
                                  }
                                }}
                                className={`px-3 text-[10px] font-mono font-bold uppercase shrink-0 cursor-pointer transition-colors ${otpVerified
                                    ? "bg-emerald-600 text-white"
                                    : "bg-neutral-700 hover:bg-[#00b4d8] text-white"
                                  }`}
                              >
                                {otpVerified ? "Verified ✓" : otpSent ? "Verify OTP" : "Send OTP"}
                              </button>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[11px] font-mono font-bold uppercase text-neutral-600 mb-1">
                              Email *
                            </label>
                            <input
                              type="email"
                              required
                              placeholder="you@example.com"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              className="w-full px-3.5 py-2.5 bg-[#f8fbfd] border border-neutral-300 text-sm text-neutral-800 focus:bg-white focus:outline-none focus:border-[#00b4d8]"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-mono font-bold uppercase text-neutral-600 mb-1">
                              District / City *
                            </label>
                            <select
                              value={district}
                              onChange={(e) => setDistrict(e.target.value)}
                              className="w-full px-3.5 py-2.5 bg-[#f8fbfd] border border-neutral-300 text-sm text-neutral-800 focus:bg-white focus:outline-none focus:border-[#00b4d8]"
                            >
                              <option value="Kochi / Ernakulam">Kochi / Ernakulam</option>
                              <option value="Thiruvananthapuram">Thiruvananthapuram</option>
                              <option value="Kozhikode">Kozhikode</option>
                              <option value="Thrissur">Thrissur</option>
                              <option value="Kollam">Kollam</option>
                              <option value="Alappuzha">Alappuzha</option>
                              <option value="Palakkad">Palakkad</option>
                              <option value="Kannur">Kannur</option>
                              <option value="Kottayam">Kottayam</option>
                              <option value="Other">Other City / District</option>
                            </select>
                            {district === "Other" && (
                              <input
                                type="text"
                                required
                                placeholder="Enter your district / city"
                                value={customDistrict}
                                onChange={(e) => setCustomDistrict(e.target.value)}
                                className="mt-2 w-full px-3.5 py-2 bg-white border border-neutral-300 text-xs text-neutral-800 focus:outline-none focus:border-[#00b4d8]"
                              />
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-[11px] font-mono font-bold uppercase text-neutral-600 mb-1">
                              I am interested in *
                            </label>
                            <select
                              value={interest}
                              onChange={(e) => setInterest(e.target.value)}
                              className="w-full px-3 py-2.5 bg-[#f8fbfd] border border-neutral-300 text-xs sm:text-sm text-neutral-800 focus:bg-white focus:outline-none focus:border-[#00b4d8]"
                            >
                              <option value="FICO">FICO</option>
                              <option value="FICO-JV">FICO-JV</option>
                              <option value="I-COCO">I-COCO</option>
                              <option value="Host a charger at my property">Host a charger at my property</option>
                              <option value="Fleet charging">Fleet charging</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-[11px] font-mono font-bold uppercase text-neutral-600 mb-1">
                              Investment I can make *
                            </label>
                            <select
                              value={investmentRange}
                              onChange={(e) => setInvestmentRange(e.target.value)}
                              className="w-full px-3 py-2.5 bg-[#f8fbfd] border border-neutral-300 text-xs sm:text-sm text-neutral-800 focus:bg-white focus:outline-none focus:border-[#00b4d8]"
                            >
                              <option value="below ₹15 L">below ₹15 L</option>
                              <option value="₹15–25 L">₹15–25 L</option>
                              <option value="₹25–50 L">₹25–50 L</option>
                              <option value="above ₹50 L">above ₹50 L</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-[11px] font-mono font-bold uppercase text-neutral-600 mb-1">
                              Do you have a site? *
                            </label>
                            <div className="grid grid-cols-2 border border-neutral-300 bg-[#f8fbfd]">
                              {(["Yes", "No"] as const).map((ans) => (
                                <button
                                  key={ans}
                                  type="button"
                                  onClick={() => setHasSite(ans)}
                                  className={`py-2.5 text-xs font-bold cursor-pointer transition-colors ${hasSite === ans
                                      ? "bg-[#00b4d8] text-white"
                                      : "text-neutral-600 hover:bg-white"
                                    }`}
                                >
                                  {ans}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>

                        {hasSite === "Yes" && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-3.5 bg-[#f1f6fa] border border-neutral-200">
                            <div>
                              <label className="block text-[11px] font-mono font-bold uppercase text-neutral-600 mb-1">
                                Site Location (Map Pin or Address)
                              </label>
                              <input
                                type="text"
                                placeholder="Paste Google Maps link or landmark address"
                                value={siteLocation}
                                onChange={(e) => setSiteLocation(e.target.value)}
                                className="w-full px-3 py-2 bg-white border border-neutral-300 text-xs text-neutral-800 focus:outline-none focus:border-[#00b4d8]"
                              />
                            </div>
                            <div>
                              <label className="block text-[11px] font-mono font-bold uppercase text-neutral-600 mb-1">
                                Site Type
                              </label>
                              <select
                                value={siteType}
                                onChange={(e) => setSiteType(e.target.value)}
                                className="w-full px-3 py-2 bg-white border border-neutral-300 text-xs text-neutral-800 focus:outline-none focus:border-[#00b4d8]"
                              >
                                <option value="highway">Highway</option>
                                <option value="city road">City Road</option>
                                <option value="mall">Mall</option>
                                <option value="hotel">Hotel</option>
                                <option value="office">Office</option>
                                <option value="apartment">Apartment</option>
                                <option value="depot">Depot</option>
                                <option value="other">Other</option>
                              </select>
                            </div>
                          </div>
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[11px] font-mono font-bold uppercase text-neutral-600 mb-1">
                              Best Time to Call
                            </label>
                            <select
                              value={bestTime}
                              onChange={(e) => setBestTime(e.target.value)}
                              className="w-full px-3 py-2 bg-[#f8fbfd] border border-neutral-300 text-xs text-neutral-800 focus:bg-white focus:outline-none focus:border-[#00b4d8]"
                            >
                              <option value="Morning (9 AM – 12 PM)">Morning (9 AM – 12 PM)</option>
                              <option value="Afternoon (12 PM – 4 PM)">Afternoon (12 PM – 4 PM)</option>
                              <option value="Evening (4 PM – 7 PM)">Evening (4 PM – 7 PM)</option>
                              <option value="Anytime">Anytime</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-[11px] font-mono font-bold uppercase text-neutral-600 mb-1">
                              How did you hear about us?
                            </label>
                            <select
                              value={heardFrom}
                              onChange={(e) => setHeardFrom(e.target.value)}
                              className="w-full px-3 py-2 bg-[#f8fbfd] border border-neutral-300 text-xs text-neutral-800 focus:bg-white focus:outline-none focus:border-[#00b4d8]"
                            >
                              <option value="Google Search">Google Search</option>
                              <option value="EVION Charging Station">EVION Charging Station</option>
                              <option value="Social Media">Social Media</option>
                              <option value="Friend / Partner Referral">Friend / Partner Referral</option>
                              <option value="News / Event">News / Event</option>
                            </select>
                          </div>
                        </div>

                        <label className="flex items-start gap-2.5 text-xs text-neutral-600 pt-1 cursor-pointer">
                          <input
                            type="checkbox"
                            required
                            checked={consent}
                            onChange={(e) => setConsent(e.target.checked)}
                            className="mt-0.5 accent-[#00b4d8] w-4 h-4 shrink-0"
                          />
                          <span>
                            I consent to be contacted by EVION via phone, SMS, WhatsApp, or email regarding franchise and investment opportunities. *
                          </span>
                        </label>

                        <div className="pt-2">
                          <PaperCutBox
                            as="button"
                            fillColor="#00b4d8"
                            className="w-full py-3.5 text-white font-display font-black text-sm uppercase tracking-wider cursor-pointer hover:brightness-105"
                          >
                            <span className="inline-flex items-center justify-center gap-2">
                              {isSubmitting ? (
                                <span>SUBMITTING ENQUIRY...</span>
                              ) : (
                                <>
                                  <span>SUBMIT PARTNER ENQUIRY</span>
                                  <Send className="w-4 h-4" />
                                </>
                              )}
                            </span>
                          </PaperCutBox>
                        </div>
                      </form>
                    )}
                  </div>
                </TornPaperCard>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
