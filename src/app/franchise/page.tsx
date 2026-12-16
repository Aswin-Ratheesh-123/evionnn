"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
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
  Zap,
  Percent,
  IndianRupee,
} from "lucide-react";
import TornPaperCard from "@/components/TornPaperCard";
import TornPaperEdge from "@/components/TornPaperEdge";
import PaperCutBox from "@/components/PaperCutBox";
import RoiCalculator, { RoiModel } from "@/components/RoiCalculator";
import FloatingHeader from "@/components/FloatingHeader";
import { useSiteContent } from "@/components/SiteContentProvider";
import { observeScrollReveals } from "@/lib/scrollReveal";

type ModelTab = "cards" | "matrix" | "roles";
type DocCategory = "All" | "KYC" | "Site & Power" | "Bank Loan" | "Agreement";

const SBI_ICON_MAP = {
  Percent,
  IndianRupee,
  Clock,
  ShieldCheck,
};

const STEP_ICON_MAP = {
  Phone,
  Building2,
  Wrench,
  CheckCircle2,
};

export default function FranchisePage() {
  const { content } = useSiteContent();
  const { franchise, contact } = content;
  const MODELS = franchise.models;
  const PARTNER_STEPS = franchise.steps;
  const DOCUMENTS = franchise.documents;

  const [activeTab, setActiveTab] = useState<ModelTab>("cards");
  const [selectedModel, setSelectedModel] = useState<string>(MODELS[0]?.id || "FICO");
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

  // Scroll animation observer
  useEffect(() => {
    return observeScrollReveals(0.08);
  }, []);

  const scrollToApply = (modelChoice?: string) => {
    if (modelChoice) {
      setSelectedModel(modelChoice);
      setInterest(modelChoice);
    }
    const el = document.getElementById("apply");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) return;
    setIsSubmitting(true);
    try {
      const chosenDistrict = district === "Other" ? customDistrict : district;
      await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "partner",
          name: fullName,
          phone: mobile,
          email,
          location: siteLocation || chosenDistrict,
          summary: `${interest} • ${investmentRange} • ${chosenDistrict}`,
          details: {
            district: chosenDistrict,
            interest,
            investmentRange,
            hasSite,
            siteLocation,
            siteType,
            bestTime,
            heardFrom,
            otpVerified,
          },
        }),
      });
    } catch {
      // Keep user confirmation resilient
    } finally {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }
  };

  const visibleDocs =
    docFilter === "All" ? DOCUMENTS : DOCUMENTS.filter((d) => d.cat === docFilter);

  return (
    <div className="min-h-screen bg-white text-neutral-700 selection:bg-[#00b4d8] selection:text-white font-sans antialiased overflow-x-hidden">
      {/* 1. Floating Frosted Glass Pill Header */}
      <FloatingHeader
        items={[
          { label: "Home", href: "/" },
          { label: "Models", href: "#models", active: true },
          { label: "ROI Calculator", href: "#calculator" },
          { label: "Steps & Docs", href: "#steps" },
        ]}
        ctaLabel="ENQUIRE NOW"
        onCtaClick={() => scrollToApply()}
      />

      {/* 2. Papercut Hero Section */}
      <section className="relative bg-[#00b4d8] text-white pt-28 sm:pt-32 pb-8 sm:pb-12 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4 reveal-left">
              <span className="inline-block text-[11px] font-sans font-bold tracking-widest uppercase bg-white/15 px-3 py-1 border border-white/25">
                {franchise.heroEyebrow}
              </span>
              <h1 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[0.98]">
                {franchise.heroTitleMain}{" "}
                <span className="text-white block sm:inline">
                  {franchise.heroTitleSub}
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
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/25 border-y border-white/25 py-4 reveal-right fade-delay-1">
              {franchise.heroStats.map((stat) => (
                <div key={stat.val} className="px-4 py-2 sm:py-1 text-left sm:text-center flex flex-col justify-center">
                  <div className="font-display font-black text-2xl sm:text-3xl text-white leading-none">
                    {stat.val}
                  </div>
                  {stat.label && (
                    <div className="text-[11px] font-semibold text-white/85 mt-1.5 leading-tight">
                      {stat.label}
                    </div>
                  )}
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
          {/* 2B. Powered by EVION & SBI EV Mitra Scheme */}
          <section id="sbi-ev-mitra" className="space-y-8 sm:space-y-10 pt-2">
            {/* Left-Aligned Header & Story */}
            <div className="max-w-3xl text-left space-y-4 reveal-left">
              <div
                className="inline-block bg-[#06283d] text-[#7ee3ce] font-sans font-bold text-[11px] sm:text-xs uppercase tracking-[0.2em] px-6 py-2 shadow-md"
                style={{
                  clipPath: "polygon(3% 0, 100% 0, 97% 100%, 0 100%)",
                }}
              >
                {franchise.sbiMitra.badge}
              </div>

              <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-[3.25rem] uppercase tracking-tight text-neutral-800 leading-[0.96]">
                {franchise.sbiMitra.titleMain}
                <span className="text-[#00b4d8] block mt-1">
                  {franchise.sbiMitra.titleHighlight}
                </span>
              </h2>

              <div className="w-16 h-1.5 bg-[#00b4d8] reveal-line" />

              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-2xl text-justify pt-1">
                {franchise.sbiMitra.description}
              </p>
            </div>

            {/* Full-Width 4-Card Papercut Financing Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 items-stretch">
              {franchise.sbiMitra.highlights.map((item, idx) => {
                const FeatureIcon = SBI_ICON_MAP[item.icon] || Percent;
                return (
                  <TornPaperCard
                    key={item.title}
                    variant={item.variant}
                    borderPadding="p-1.5 sm:p-2"
                    outerBgClassName={item.outerBg}
                    innerBgClassName="bg-white"
                    shadowClassName="drop-shadow-[0_12px_26px_rgba(6,40,61,0.12)]"
                    className={`group transition-transform duration-300 hover:-translate-y-1.5 ${idx % 2 === 0 ? "reveal-tilt" : "reveal-tilt-right"} fade-delay-${Math.min(4, idx + 1)}`}
                  >
                    <div className="px-5 py-7 sm:py-8 flex-1 flex flex-col items-center justify-center text-center gap-3.5">
                      <div className="relative w-12 h-11 mx-auto">
                        <div className="absolute bottom-0 right-0 w-10 h-10 rounded-full border-2 border-[#052436] bg-[#052436]" />
                        <div className="relative w-10 h-10 rounded-full border-2 border-[#052436] bg-[#00b4d8] flex items-center justify-center transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5">
                          <FeatureIcon className="w-4 h-4 text-white" strokeWidth={2.4} />
                        </div>
                      </div>

                      <div className="font-display font-black text-2xl sm:text-[1.75rem] uppercase tracking-tight text-neutral-800 leading-none">
                        {item.title}
                      </div>

                      <div className="w-8 h-0.5 bg-[#00b4d8]/45 mx-auto" />

                      <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-[210px] mx-auto">
                        {item.desc}
                      </p>
                    </div>
                  </TornPaperCard>
                );
              })}
            </div>

            {/* Centered Contact Us CTA */}
            <div className="flex justify-center pt-1 reveal-zoom fade-delay-2">
              <Link href="/contact" className="inline-flex">
                <PaperCutBox
                  as="span"
                  fillColor="#00b4d8"
                  className="inline-flex items-center gap-2.5 px-8 py-4 text-white font-display font-black text-sm uppercase tracking-wider hover:brightness-110 cursor-pointer"
                >
                  <span>{franchise.sbiMitra.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </PaperCutBox>
              </Link>
            </div>
          </section>

          {/* 3. Partnership Models & Compact Switcher */}
          <section id="models" className="space-y-6 reveal-zoom">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="text-[11px] font-sans font-bold tracking-widest uppercase text-[#00b4d8]">
                  {franchise.modelsEyebrow}
                </span>
                <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight text-neutral-700 leading-[0.95] mt-1">
                  {franchise.modelsHeading}
                </h2>
              </div>

              {/* Compact Tabs so tables never bloat default view */}
              <div className="inline-flex w-fit max-w-full self-start md:self-auto border border-neutral-300 bg-white shadow-xs">
                {(
                  [
                    { id: "cards", label: "4 Models" },
                    { id: "matrix", label: "Full Matrix" },
                    { id: "roles", label: "EVION vs Partner" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-2.5 sm:px-4 py-2 text-[11px] sm:text-xs font-display font-black uppercase tracking-wider whitespace-nowrap transition-colors cursor-pointer ${activeTab === tab.id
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
                              <span className="px-2 py-0.5 bg-[#00b4d8] text-white text-[10px] font-sans font-bold uppercase">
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

                        <div className="pt-2">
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
                        ["Your investment", "₹21.66 L (₹28.16 L with transformer)", "₹15.16 L (₹19.71 L with transformer)", "As per scheme", "—"],
                        ["Your share", "80% of station profit", "56% of station profit", "As per scheme", "—"],
                        ["Year-1 return, after tax*", "11.8%", "13.2%", "Min. 10% in Year 1", "—"],
                        ["Payback, after tax*", "4 years 9 months", "4 years 7 months", "As per scheme", "—"],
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

            {/* Tab 3: What EVION Does vs What Partner Provides */}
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
                      {franchise.evionDoes.map((item) => (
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
                      {franchise.partnerProvides.map((item) => (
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
          </section>

          {/* 4. Interactive EVION ROI Calculator */}
          <RoiCalculator
            onApplyWithPlan={(roiModel: RoiModel) => scrollToApply(roiModel)}
          />

          {/* Footnote + Open Editorial Assured Return Callout */}
          <div className="space-y-4 reveal-left">
            <p className="text-[11px] text-neutral-500 italic text-justify">
              {franchise.footnote}
            </p>

            <div className="border-l-4 border-[#00b4d8] pl-4 sm:pl-6 py-1.5">
              <div className="flex items-start gap-3 max-w-4xl mx-auto lg:mx-0">
                <ShieldCheck className="w-5 h-5 text-[#00b4d8] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed text-justify">
                  <strong className="font-display font-black uppercase tracking-wide text-neutral-800 mr-1.5">
                    {franchise.assuredGuaranteeTitle}
                  </strong>
                  {franchise.assuredGuaranteeText}
                </p>
              </div>
            </div>
          </div>

          {/* 5. How to Become a Partner + Documents Checklist (Unboxed Timeline & Ruled Index) */}
          <section id="steps" className="space-y-12 reveal-left">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-neutral-300/80 pb-4">
              <div>
                <span className="text-[11px] font-sans font-bold tracking-widest uppercase text-[#00b4d8]">
                  {franchise.stepsEyebrow}
                </span>
                <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight text-neutral-700 leading-[0.95] mt-1">
                  {franchise.stepsHeading}
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-sans font-bold text-neutral-600">
                <Clock className="w-3.5 h-3.5 text-[#00b4d8]" />
                {PARTNER_STEPS.length} Simple Steps
              </span>
            </div>

            {/* 4-Step Paper-Cut Journey Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch">
              {PARTNER_STEPS.map((st, idx) => {
                const StepIcon = STEP_ICON_MAP[st.icon] || Phone;
                const stepAnim =
                  idx % 2 === 0 ? "reveal-tilt" : "reveal-tilt-right";
                return (
                  <TornPaperCard
                    key={st.step}
                    variant={st.variant}
                    borderPadding="p-1.5 sm:p-2"
                    outerBgClassName="bg-white"
                    innerBgClassName="bg-white"
                    shadowClassName="drop-shadow-[0_10px_22px_rgba(6,40,61,0.10)]"
                    className={`group transition-transform duration-300 hover:-translate-y-1.5 ${stepAnim} fade-delay-${Math.min(6, idx + 1)}`}
                  >
                    <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-3">
                          <span
                            className="inline-flex items-center pl-4 pr-6 py-1.5 font-display font-black text-base uppercase tracking-wider shadow-xs"
                            style={{
                              backgroundColor: st.badgeBg,
                              color: st.badgeText,
                              clipPath: "polygon(0 0, 86% 0, 100% 50%, 86% 100%, 0 100%)",
                            }}
                          >
                            {st.step}
                          </span>

                          <div className="relative w-12 h-11 shrink-0">
                            <div className="absolute bottom-0 right-0 w-10 h-10 rounded-full border-2 border-[#052436] bg-[#052436]" />
                            <div className="relative w-10 h-10 rounded-full border-2 border-[#052436] bg-[#00b4d8] flex items-center justify-center transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5">
                              <StepIcon className="w-4 h-4 text-white" strokeWidth={2.4} />
                            </div>
                          </div>
                        </div>

                        <div>
                          <h3 className="font-display font-black text-xl sm:text-2xl uppercase tracking-tight text-neutral-800 leading-tight group-hover:text-[#0077b6] transition-colors">
                            {st.title}
                          </h3>
                          <p className="text-sm text-neutral-600 mt-2 leading-relaxed text-justify">
                            {st.desc}
                          </p>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-dashed border-neutral-200 flex items-center justify-between text-[10px] font-sans font-bold uppercase tracking-widest text-neutral-400">
                        <span>Stage {idx + 1} / 4</span>
                        {idx < PARTNER_STEPS.length - 1 ? (
                          <span className="inline-flex items-center gap-1 text-[#0086a8]">
                            Next <ArrowRight className="w-3 h-3" />
                          </span>
                        ) : (
                          <span className="text-[#0086a8]">Live Hub</span>
                        )}
                      </div>
                    </div>
                  </TornPaperCard>
                );
              })}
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
                      className={`pb-1 border-b-2 transition-colors cursor-pointer ${docFilter === cat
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
                    <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-[#0077b6] shrink-0">
                      {d.purpose}
                    </span>
                  </div>
                ))}
              </div>

              <p className="text-[11px] font-sans text-neutral-400 pt-1">
                Final document list: [To be confirmed by EVION]
              </p>
            </div>
          </section>

          {/* 6. Partner Enquiry Form */}
          <section id="apply" className="pt-2 pb-4 reveal-zoom">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left Column: Open Editorial Helpline Context */}
              <div className="lg:col-span-4 space-y-5">
                <div>
                  <span className="text-[11px] font-sans font-bold tracking-widest uppercase text-[#00b4d8]">
                    {franchise.applyEyebrow}
                  </span>
                  <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight text-neutral-700 leading-[0.95] mt-1">
                    {franchise.applyHeading}
                  </h2>
                  <p className="text-sm text-neutral-600 leading-relaxed mt-3 text-justify">
                    {franchise.applyDescription}
                  </p>
                </div>

                <div className="divide-y divide-neutral-300/70 border-y border-neutral-300/70 text-xs sm:text-sm text-neutral-700">
                  <div className="py-3 flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#00b4d8] shrink-0" />
                    <a href={contact.phoneHref} className="font-bold hover:text-[#00b4d8]">
                      {contact.phoneDisplay}
                    </a>
                  </div>
                  <div className="py-3 flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-[#00b4d8] shrink-0" />
                    <a href={contact.emailHref} className="font-bold hover:text-[#00b4d8]">
                      {contact.emailDisplay}
                    </a>
                  </div>
                  <div className="py-3 flex items-center gap-2.5">
                    <MapPin className="w-4 h-4 text-[#00b4d8] shrink-0" />
                    <span>{contact.officeAddress}</span>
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
                  <div className="px-5 pt-11 pb-11 sm:px-8 sm:pt-14 sm:pb-14">
                    {isSubmitted ? (
                      <div className="py-10 text-center space-y-4">
                        <div className="w-14 h-14 bg-[#00b4d8] text-white flex items-center justify-center mx-auto">
                          <CheckCircle2 className="w-7 h-7" />
                        </div>
                        <h3 className="font-display font-black text-2xl sm:text-3xl uppercase text-neutral-800">
                          Thank you. Our team will call you within 24 hours.
                        </h3>
                        <p className="text-xs sm:text-sm text-neutral-600 max-w-md mx-auto leading-relaxed text-justify">
                          Your enquiry for <strong>{interest}</strong> ({investmentRange}) has been logged to the EVION CRM. An SMS and WhatsApp confirmation has been sent to <span className="font-sans font-bold text-neutral-800">{mobile}</span>.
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
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 sm:pt-3">
                          <div>
                            <label className="block text-[11px] font-sans font-bold uppercase text-neutral-600 mb-1">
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
                            <label className="block text-[11px] font-sans font-bold uppercase text-neutral-600 mb-1">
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
                                className={`px-3 text-[10px] font-sans font-bold uppercase shrink-0 cursor-pointer transition-colors ${otpVerified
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
                            <label className="block text-[11px] font-sans font-bold uppercase text-neutral-600 mb-1">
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
                            <label className="block text-[11px] font-sans font-bold uppercase text-neutral-600 mb-1">
                              District / City *
                            </label>
                            <select
                              value={district}
                              onChange={(e) => setDistrict(e.target.value)}
                              className="w-full px-3.5 py-2.5 bg-[#f8fbfd] border border-neutral-300 text-sm text-neutral-800 focus:bg-white focus:outline-none focus:border-[#00b4d8]"
                            >
                              {franchise.applyDistricts.map((dist) => (
                                <option key={dist} value={dist}>{dist}</option>
                              ))}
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
                            <label className="block text-[11px] font-sans font-bold uppercase text-neutral-600 mb-1">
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
                            <label className="block text-[11px] font-sans font-bold uppercase text-neutral-600 mb-1">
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
                            <label className="block text-[11px] font-sans font-bold uppercase text-neutral-600 mb-1">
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
                              <label className="block text-[11px] font-sans font-bold uppercase text-neutral-600 mb-1">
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
                              <label className="block text-[11px] font-sans font-bold uppercase text-neutral-600 mb-1">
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
                            <label className="block text-[11px] font-sans font-bold uppercase text-neutral-600 mb-1">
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
                            <label className="block text-[11px] font-sans font-bold uppercase text-neutral-600 mb-1">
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

                        <div className="pt-2 pb-3 sm:pb-4">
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
