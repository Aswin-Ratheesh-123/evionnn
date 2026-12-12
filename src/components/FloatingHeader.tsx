"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, X } from "lucide-react";
import TornPaperEdge from "@/components/TornPaperEdge";

export interface FloatingNavItem {
  label: string;
  href: string;
  active?: boolean;
}

interface FloatingHeaderProps {
  items: FloatingNavItem[];
  ctaLabel?: string;
  ctaHref?: string;
  onCtaClick?: () => void;
}

export default function FloatingHeader({
  items,
  ctaLabel,
  ctaHref,
  onCtaClick,
}: FloatingHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeAnchor, setActiveAnchor] = useState<string | null>(null);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;
    setScrolled(window.scrollY > 36);

    const onScroll = () => {
      const currentY = Math.max(window.scrollY, 0);
      setScrolled(currentY > 36);

      if (currentY <= 40) {
        setHidden(false);
        lastScrollYRef.current = currentY;
        return;
      }

      const delta = currentY - lastScrollYRef.current;
      if (Math.abs(delta) < 6) return;

      if (delta > 0 && currentY > 80) {
        setHidden(true);
      } else if (delta < 0) {
        setHidden(false);
      }

      lastScrollYRef.current = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const isItemActive = (item: FloatingNavItem) => {
    if (activeAnchor && item.href.startsWith("#")) {
      return activeAnchor === item.href;
    }
    return Boolean(item.active);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 bg-transparent pointer-events-none transition-transform duration-300 ease-in-out ${
          hidden && !mobileOpen ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 h-20 flex items-center justify-between gap-4 relative">
          {/* Left: EVION Brand Logo */}
          <Link href="/" className="flex items-center group relative z-10 pointer-events-auto">
            <Image
              src={scrolled ? "/images/evion-logo.png" : "/images/evion-logo-white.png"}
              alt="EVION"
              width={150}
              height={26}
              className="h-6 sm:h-7 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02] drop-shadow-[0_2px_8px_rgba(255,255,255,0.4)]"
              style={{ width: "auto" }}
              priority
            />
          </Link>

          {/* Center: Frosted Glass Pill Capsule */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1 rounded-full bg-[#dbe4ee]/85 backdrop-blur-md p-1.5 shadow-[0_8px_24px_rgba(6,40,61,0.14)] border border-white/60 md:absolute md:left-1/2 md:-translate-x-1/2 pointer-events-auto"
          >
            {items.map((item) => {
              const active = isItemActive(item);
              const classes = `rounded-full px-4 lg:px-5 py-1.5 text-xs sm:text-sm whitespace-nowrap transition-all duration-200 ${
                active
                  ? "bg-white text-[#0066cc] font-bold shadow-xs"
                  : "text-[#0c2340] hover:text-[#0066cc] hover:bg-white/50 font-semibold"
              }`;

              if (item.href.startsWith("#")) {
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setActiveAnchor(item.href)}
                    className={classes}
                  >
                    {item.label}
                  </a>
                );
              }

              return (
                <Link key={item.label} href={item.href} className={classes}>
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions + Mobile Toggle */}
          <div className="flex items-center gap-2.5 sm:gap-3 relative z-10 pointer-events-auto">
            {ctaLabel &&
              (onCtaClick ? (
                <button
                  type="button"
                  onClick={onCtaClick}
                  className={`px-4 sm:px-5 py-2 rounded-full font-display font-black text-xs sm:text-sm tracking-wider uppercase transition-all cursor-pointer shadow-md hover:scale-[1.03] active:scale-95 ${
                    scrolled
                      ? "bg-[#00b4d8] hover:bg-[#0096b7] text-white"
                      : "bg-white hover:bg-[#f1f6fa] text-[#0c2340]"
                  }`}
                >
                  {ctaLabel}
                </button>
              ) : ctaHref ? (
                <Link
                  href={ctaHref}
                  className={`px-4 sm:px-5 py-2 rounded-full font-display font-black text-xs sm:text-sm tracking-wider uppercase transition-all shadow-md hover:scale-[1.03] active:scale-95 ${
                    scrolled
                      ? "bg-[#00b4d8] hover:bg-[#0096b7] text-white"
                      : "bg-white hover:bg-[#f1f6fa] text-[#0c2340]"
                  }`}
                >
                  {ctaLabel}
                </Link>
              ) : null)}

            {/* Morphing Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden w-10 h-10 rounded-full bg-[#dbe4ee]/90 backdrop-blur-md border border-white/70 flex items-center justify-center text-[#0c2340] hover:bg-white shadow-sm cursor-pointer transition-all duration-300"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              <span className="relative w-4 h-3.5 flex flex-col justify-between items-center">
                <span
                  className={`block h-[2px] w-4 rounded-full bg-current transition-all duration-300 origin-center ${
                    mobileOpen ? "translate-y-[6px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-[2px] w-3 rounded-full bg-current transition-all duration-200 ${
                    mobileOpen ? "opacity-0 scale-x-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`block h-[2px] w-4 rounded-full bg-current transition-all duration-300 origin-center ${
                    mobileOpen ? "-translate-y-[6px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-View Mobile Navigation Overlay (Minimal White & Soft Paper-Cut Design) */}
      <div
        aria-hidden={!mobileOpen}
        className={`md:hidden fixed inset-0 z-[60] bg-[#f1f6fa] text-[#0c2340] flex flex-col justify-between overflow-y-auto transition-[clip-path,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{
          clipPath: mobileOpen
            ? "circle(150% at calc(100% - 36px) 40px)"
            : "circle(0% at calc(100% - 36px) 40px)",
        }}
      >
        {/* Top White Paper Header + Single Torn Paper Edge */}
        <div className="relative z-10 shrink-0 bg-white">
          <div className="px-4 sm:px-8 h-20 flex items-center justify-between">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center"
            >
              <Image
                src="/images/evion-logo.png"
                alt="EVION"
                width={150}
                height={26}
                className="h-6 w-auto object-contain"
                style={{ width: "auto" }}
              />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="w-10 h-10 rounded-full bg-[#f1f6fa] border border-neutral-200 text-[#0c2340] hover:bg-neutral-200/70 flex items-center justify-center transition-all duration-300 cursor-pointer active:scale-95"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="w-full leading-none -mb-[1px] pointer-events-none">
            <TornPaperEdge fillColor="#f1f6fa" heightClass="h-7" />
          </div>
        </div>

        {/* Center: Clean Editorial Navigation List */}
        <nav
          aria-label="Mobile Fullscreen Navigation"
          className="relative z-10 flex-1 flex flex-col justify-center px-6 py-6 divide-y divide-neutral-300/70"
        >
          {items.map((item, idx) => {
            const active = isItemActive(item);
            const num = String(idx + 1).padStart(2, "0");
            const classes = `group py-4 flex items-center justify-between transition-all duration-500 ${
              mobileOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`;

            const style = {
              transitionDelay: mobileOpen ? `${110 + idx * 55}ms` : "0ms",
            };

            const inner = (
              <>
                <div className="flex items-baseline gap-4">
                  <span
                    className={`font-mono text-xs font-bold tracking-widest transition-colors ${
                      active ? "text-[#00b4d8]" : "text-neutral-400"
                    }`}
                  >
                    {num}
                  </span>
                  <span
                    className={`font-display font-black text-3xl sm:text-4xl uppercase tracking-tight transition-colors ${
                      active
                        ? "text-[#00b4d8]"
                        : "text-[#0c2340] group-hover:text-[#00b4d8]"
                    }`}
                  >
                    {item.label}
                  </span>
                </div>
                <ArrowRight
                  className={`w-5 h-5 transition-transform duration-300 ${
                    active
                      ? "text-[#00b4d8] translate-x-0.5"
                      : "text-neutral-400 group-hover:text-[#00b4d8] group-hover:translate-x-1.5"
                  }`}
                />
              </>
            );

            if (item.href.startsWith("#")) {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  style={style}
                  onClick={() => {
                    setActiveAnchor(item.href);
                    setMobileOpen(false);
                  }}
                  className={classes}
                >
                  {inner}
                </a>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                style={style}
                onClick={() => setMobileOpen(false)}
                className={classes}
              >
                {inner}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Clean White Torn Paper Edge */}
        <div className="relative z-10 shrink-0 pointer-events-none">
          <div className="w-full bg-[#f1f6fa] leading-none -mb-[1px]">
            <TornPaperEdge fillColor="#ffffff" flipX heightClass="h-8" />
          </div>
          <div className="bg-white h-6" />
        </div>
      </div>
    </>
  );
}
