import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUp,
  AudioLines,
  Bell,
  ChevronLeft,
  CircleDollarSign,
  Contact,
  CreditCard,
  Database,
  Eye,
  EyeOff,
  Gift,
  History,
  Home,
  Landmark,
  Mail,
  Plus,
  QrCode,
  Send,
  Sparkles,
  Trophy,
  Users,
  WalletCards,
  Activity,
} from "lucide-react";
import React, { useRef, useState, useEffect, type CSSProperties, type ReactNode } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../lib/gsap";
import { SizzleSection } from "../components/SizzleSection";
import { CikkaMall } from "../components/CikkaMall";
import { WaitlistSection } from "../components/WaitlistSection";
import { SimplifyPaySection } from "../components/SimplifyPaySection";
import { RevenueInsightsBentoSection } from "../components/RevenueInsightsBentoSection";
import { GeneralPaymentsSection } from "../components/GeneralPaymentsSection";
import { GetTheAppSection } from "../components/GetTheAppSection";
import { Footer } from "../components/Footer";
import { Cikka3DLogo } from "../components/Cikka3DLogo";
import { PhoneScreen1Canvas } from "../components/PhoneScreen1Canvas";
import { PhoneScreen2Portfolio } from "../components/PhoneScreen2Portfolio";
import { PhoneScreen3Features } from "../components/PhoneScreen3Features";
import {
  buildRouteHeadMeta,
  buildSoftwareApplicationJsonLd,
  SEO_CONFIG,
} from "../lib/seo";

// Responsive window size hook with SSR-safe initial detection
function useWindowSize() {
  const [size, setSize] = useState(() => ({
    width: typeof window !== "undefined" ? window.innerWidth : 1280,
    height: typeof window !== "undefined" ? window.innerHeight : 800,
  }));
  useEffect(() => {
    const update = () => setSize({ width: window.innerWidth, height: window.innerHeight });
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);
  return size;
}

export const Route = createFileRoute("/")({
  head: () => {
    const seo = buildRouteHeadMeta(SEO_CONFIG.routes.home);
    return {
      ...seo,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(buildSoftwareApplicationJsonLd()),
        },
      ],
    };
  },
  component: PayerLanding,
});

function PayerLanding() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (!window.location.hash) {
      const lenis = (
        window as unknown as {
          lenis?: { scrollTo: (pos: number, opts?: { immediate?: boolean }) => void };
        }
      ).lenis;
      window.scrollTo(0, 0);
      lenis?.scrollTo(0, { immediate: true });
      ScrollTrigger.refresh();
    }
  }, []);

  return (
    <main className="payer-page bg-[#000000] text-white">
      <Header />
      {/* Unified Pinned Scroll Experience with ONE continuous transitioning Phone */}
      <UnifiedPhoneShowcase />
      <CardsScene />
      <LightContinuation />
    </main>
  );
}

function useHeaderTheme() {
  const [isLight, setIsLight] = React.useState(false);

  React.useEffect(() => {
    const lightSection = document.getElementById("company");
    if (!lightSection) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsLight(entry?.isIntersecting ?? false);
      },
      {
        rootMargin: "-60px 0px -75% 0px",
        threshold: 0,
      }
    );

    observer.observe(lightSection);

    return () => observer.disconnect();
  }, []);

  return isLight;
}

function Header() {
  const isLight = useHeaderTheme();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-[72px] sm:h-[80px] flex items-center justify-between px-6 sm:px-12 md:px-16 bg-transparent pointer-events-auto">
      {/* 3D Brand Logo */}
      <a
        className="inline-flex items-center group transition-transform duration-200 hover:scale-105 cursor-pointer select-none"
        href="/"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo(0, 0);
          if (window.location.pathname === "/" && !window.location.hash) {
            window.location.reload();
          } else {
            window.location.href = "/";
          }
        }}
        aria-label="Cikka home"
      >
        <Cikka3DLogo
          isLightBg={isLight}
          className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16"
        />
      </a>

      {/* Action Buttons */}
      <div className="flex items-center gap-3 sm:gap-3.5">
        <a
          href="https://seller.cikka.club/"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: isLight ? "#000000" : "#ffffff" }}
          className={`inline-flex items-center justify-center font-medium text-[13px] px-4 sm:px-4.5 py-2 rounded-full border shadow-[0_2px_12px_rgba(0,0,0,0.35)] backdrop-blur-md transition-all duration-500 active:scale-95 cursor-pointer select-none ${isLight
            ? "bg-black/5 hover:bg-black/10 text-black border-black/15 shadow-[0_2px_10px_rgba(0,0,0,0.06)]"
            : "bg-[#15151c]/90 hover:bg-[#22222c] text-white border-white/20"
            }`}
        >
          <span className="font-medium">Sign in</span>
        </a>

        <a
          href="/get-app"
          style={{ color: isLight ? "#ffffff" : "#000000" }}
          className={`inline-flex items-center justify-center font-semibold text-[13px] px-5 sm:px-5.5 py-2 rounded-full border shadow-[0_2px_14px_rgba(0,0,0,0.25)] transition-all duration-500 active:scale-95 cursor-pointer select-none ${isLight
            ? "bg-black hover:bg-neutral-900 text-white border-black/20"
            : "bg-white hover:bg-neutral-100 text-black border-black/10"
            }`}
        >
          <span className="font-semibold">Get app</span>
        </a>
      </div>
    </header>
  );
}

// =========================================================================
// UNIFIED PHONE SHOWCASE — FULLY RESPONSIVE WITH SCROLL PARALLAX
// =========================================================================
function UnifiedPhoneShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { width, height } = useWindowSize();

  // Responsive breakpoints
  const isStacked = width < 1024;
  const isMobile = width < 640;
  const isShortMobile = isMobile && height < 720;
  const isTablet = width >= 640 && width < 1024;
  const isLargeDesktop = width >= 1280;

  // Responsive phone X offset (how far it shifts left/right)
  // On stacked (<1024px), phone stays centered while text sits cleanly below in the lower half
  const phoneShiftX = isStacked ? 0 : isLargeDesktop ? 275 : 210;

  // Hero start Y: phone enters from below, slides up as user scrolls
  const heroStartY = isMobile ? 120 : isTablet ? 190 : 250;

  // On mobile, dock the phone in the upper half just below the header so the text sits close beneath it
  const mobileDockY = Math.round(Math.max(isShortMobile ? 198 : 215, height * 0.275) - height / 2);
  const mobileScale = isShortMobile ? 0.5 : 0.55;

  // Track scroll throughout the sequence
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Fluid momentum scroll progression across desktop, tablet, and mobile
  const smoothProgress = scrollYProgress;

  // --- 1. HERO STAGE ("We've Got You") ---
  const heroOpacity = useTransform(
    smoothProgress,
    isMobile ? [0.0, 0.1, 0.2] : [0.0, 0.04, 0.09],
    [1, 0.1, 0]
  );
  const heroVisibility = useTransform(smoothProgress, (p) =>
    p > (isMobile ? 0.21 : 0.09) ? "hidden" : "visible"
  );
  const heroY = useTransform(smoothProgress, isMobile ? [0.0, 0.2] : [0.0, 0.1], [0, -70]);
  const heroScale = useTransform(smoothProgress, isMobile ? [0.0, 0.2] : [0.0, 0.1], [1, 0.94]);

  // --- 2. QUICK ACTIONS STAGE (Left Column on desktop / Bottom on mobile) ---
  const quickActionsOpacity = useTransform(
    smoothProgress,
    isMobile ? [0.2, 0.32, 0.56, 0.66] : [0.14, 0.24, 0.54, 0.62],
    [0, 1, 1, 0]
  );
  const quickActionsVisibility = useTransform(
    smoothProgress,
    (p) => (p > (isMobile ? 0.18 : 0.12) && p < (isMobile ? 0.68 : 0.64) ? "visible" : "hidden")
  );
  const quickActionsX = useTransform(
    smoothProgress,
    [0.14, 0.24, 0.56, 0.64],
    isStacked ? [0, 0, 0, 0] : [-40, 0, 0, -40]
  );
  const quickActionsY = useTransform(
    smoothProgress,
    [0.14, 0.24, 0.56, 0.64],
    isStacked ? [0, 0, 0, 0] : [35, 0, 0, -35]
  );

  // --- 3. LARGE PAYMENTS STAGE (Right Column on desktop / Bottom on mobile) ---
  const largePaymentsOpacity = useTransform(
    smoothProgress,
    isMobile ? [0.66, 0.78, 0.96, 1.0] : [0.64, 0.74, 0.96, 1.0],
    [0, 1, 1, 1]
  );
  const largePaymentsVisibility = useTransform(
    smoothProgress,
    (p) => (p > (isMobile ? 0.64 : 0.6) ? "visible" : "hidden")
  );
  const largePaymentsX = useTransform(
    smoothProgress,
    [0.64, 0.74],
    isStacked ? [0, 0] : [40, 0]
  );
  const largePaymentsY = useTransform(
    smoothProgress,
    [0.64, 0.74],
    isStacked ? [0, 0] : [35, 0]
  );

  // --- 4. THE SINGLE CONTINUOUS PHONE MOCKUP ---
  // Phone shifts RIGHT for Quick Actions, LEFT for Large Payments
  const phoneX = useTransform(
    smoothProgress,
    [0.0, 0.16, 0.30, 0.56, 0.72, 1.0],
    [0, isStacked ? 0 : 70, phoneShiftX, phoneShiftX, -phoneShiftX, -phoneShiftX]
  );

  // KEY SCROLL PARALLAX: When stacked (<1024px), phone docks in upper half giving clear space for text & cards below
  const phoneY = useTransform(
    smoothProgress,
    isMobile ? [0.0, 0.16, 0.3, 1.0] : [0.0, 0.18, 0.3, 1.0],
    [
      heroStartY,
      isMobile ? mobileDockY * 0.45 : 0,
      isMobile ? mobileDockY : isTablet ? -165 : 0,
      isMobile ? mobileDockY : isTablet ? -165 : 0,
    ]
  );

  // 3D Perspective Tilt (zero tilt on mobile for maximum 120fps GPU performance)
  const phoneRotateX = useTransform(
    smoothProgress,
    [0.0, 0.18, 0.30, 0.56, 0.72, 1.0],
    isStacked ? [0, 0, 0, 0, 0, 0] : [20, 0, 0, 0, 0, 0]
  );
  const phoneRotateY = useTransform(
    smoothProgress,
    [0.0, 0.16, 0.30, 0.56, 0.72, 1.0],
    isStacked ? [0, 0, 0, 0, 0, 0] : [0, -3, -3, 3, 3, 3]
  );
  const phoneScale = useTransform(
    smoothProgress,
    [0.0, 0.18, 0.30, 0.56, 0.72, 1.0],
    [
      isMobile ? mobileScale - 0.03 : isTablet ? 0.62 : 0.86,
      isMobile ? mobileScale - 0.01 : isTablet ? 0.65 : 0.88,
      isMobile ? mobileScale : isTablet ? 0.68 : 0.88,
      isMobile ? mobileScale : isTablet ? 0.68 : 0.88,
      isMobile ? mobileScale : isTablet ? 0.68 : 0.88,
      isMobile ? mobileScale : isTablet ? 0.68 : 0.88,
    ]
  );

  // Screen Content Crossfades inside the SINGLE Phone
  const screen1Opacity = useTransform(
    smoothProgress,
    isMobile ? [0.0, 0.11, 0.21] : [0.0, 0.05, 0.1],
    [1, 0.2, 0]
  );
  const screen1Visibility = useTransform(smoothProgress, (p) =>
    p > (isMobile ? 0.22 : 0.1) ? "hidden" : "visible"
  );
  const screen2Opacity = useTransform(
    smoothProgress,
    isMobile ? [0.2, 0.32, 0.56, 0.66] : [0.14, 0.24, 0.56, 0.64],
    [0, 1, 1, 0]
  );
  const screen2Visibility = useTransform(
    smoothProgress,
    (p) => (p > (isMobile ? 0.18 : 0.12) && p < (isMobile ? 0.68 : 0.66) ? "visible" : "hidden")
  );
  const screen3Opacity = useTransform(
    smoothProgress,
    isMobile ? [0.66, 0.78, 1.0] : [0.62, 0.72, 1.0],
    [0, 1, 1]
  );
  const screen3Visibility = useTransform(smoothProgress, (p) =>
    p > (isMobile ? 0.64 : 0.6) ? "visible" : "hidden"
  );

  // Ambient Dynamic Purple Glow — also follows phone X
  const glowX = useTransform(
    smoothProgress,
    [0.0, 0.18, 0.30, 0.56, 0.72, 1.0],
    [0, phoneShiftX * 0.85, phoneShiftX * 0.85, -phoneShiftX * 0.85, -phoneShiftX * 0.85, -phoneShiftX * 0.85]
  );

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-[#000000] text-white selection:bg-purple-500/30 overflow-visible"
      style={{ height: isMobile ? "165vh" : isTablet ? "280vh" : "420vh" }}
    >
      {/* Sticky Fullscreen Viewport */}
      <div className="sticky top-0 h-[100dvh] sm:h-screen w-full overflow-hidden flex flex-col justify-between pt-14 sm:pt-24 pb-3 sm:pb-8 px-4 sm:px-12 lg:px-20">
        {/* Ambient Radial Background Glows matching Reference */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          {/* Main Following Purple Halo behind Phone */}
          <motion.div
            style={{ x: glowX }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] sm:w-[850px] lg:w-[1000px] h-[320px] sm:h-[600px] bg-[radial-gradient(circle,rgba(168,85,247,0.24)_0%,rgba(217,70,239,0.12)_35%,rgba(129,140,248,0.06)_60%,transparent_75%)] blur-[24px] sm:blur-[60px] will-change-transform"
          />
          {/* Side Soft Lavender & Peach Highlights */}
          <div className="absolute top-1/2 right-[12%] -translate-y-1/2 w-[240px] sm:w-[400px] h-[300px] sm:h-[450px] bg-[radial-gradient(circle,rgba(192,132,252,0.12)_0%,transparent_70%)] blur-[24px] sm:blur-[50px]" />
          <div className="absolute top-1/2 left-[12%] -translate-y-1/2 w-[240px] sm:w-[400px] h-[300px] sm:h-[450px] bg-[radial-gradient(circle,rgba(244,114,182,0.08)_0%,transparent_70%)] blur-[24px] sm:blur-[50px]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#000000_95%)]" />
        </div>

        {/* ========================================================================= */}
        {/* POSITION 1: HERO VIEW ("We've Got You") */}
        {/* ========================================================================= */}
        <motion.div
          style={{
            opacity: heroOpacity,
            visibility: heroVisibility,
            y: heroY,
            scale: heroScale,
          }}
          className="absolute top-[150px] xs:top-[165px] sm:top-48 md:top-56 lg:top-28 xl:top-32 inset-x-0 mx-auto z-10 flex flex-col items-center text-center px-2 max-w-4xl pointer-events-none will-change-transform"
        >
          <h1 className="font-sans font-bold tracking-[-0.045em] leading-[0.88] text-[4.25rem] xs:text-[5rem] sm:text-[6.25rem] md:text-[6.25rem] lg:text-[7.25rem] xl:text-[7.75rem] flex flex-col items-center justify-center select-none">
            {/* Top Line: "We've" */}
            <span className="inline-block bg-gradient-to-r from-[#ffd3b6] via-[#fbcfe8] via-[#f472b6] via-[#c084fc] to-[#a5b4fc] bg-clip-text text-transparent pb-1">
              We've
            </span>
            {/* Bottom Line: "Got You" fully visible with vibrant gradient */}
            <span className="inline-block bg-gradient-to-r from-[#ffd3b6] via-[#fbcfe8] via-[#f472b6] via-[#c084fc] to-[#a5b4fc] bg-clip-text text-transparent pb-1">
              Got You
            </span>
          </h1>
        </motion.div>

        {/* ========================================================================= */}
        {/* POSITION 2: QUICK ACTIONS VIEW (Left Column on desktop / Bottom on mobile) */}
        {/* ========================================================================= */}
        <motion.div
          style={{
            opacity: quickActionsOpacity,
            visibility: quickActionsVisibility,
            x: quickActionsX,
            y: quickActionsY,
          }}
          className="absolute
            left-0 right-0 mx-auto lg:left-14 xl:left-24 2xl:left-36 lg:right-auto
            top-[55%] sm:top-auto sm:bottom-28 md:bottom-32 lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2
            z-30 w-full max-w-[94%] xs:max-w-[390px] sm:max-w-[460px] lg:max-w-md xl:max-w-lg
            flex flex-col justify-center items-center lg:items-start
            text-center lg:text-left px-2 lg:px-0 will-change-transform"
        >
          <h2 className="font-sans font-bold tracking-[-0.035em] leading-[1.15] sm:leading-[1.1] text-lg xs:text-2xl sm:text-3xl lg:text-[2.85rem] xl:text-[3.35rem] pb-0.5 overflow-visible">
            <span className="inline-block sm:block bg-gradient-to-r from-[#ffd3b6] via-[#fbcfe8] to-[#f472b6] bg-clip-text text-transparent mr-1.5 sm:mr-0 pb-0.5">
              Most Rewarding
            </span>
            <span className="inline-block sm:block bg-gradient-to-r from-[#f472b6] via-[#c084fc] to-[#818cf8] bg-clip-text text-transparent pb-0.5 sm:pb-2">
              Credit Card Platform
            </span>
          </h2>
          <p className="mt-1 sm:mt-3 text-[11px] xs:text-xs sm:text-sm lg:text-base text-slate-400 font-normal leading-relaxed max-w-xs xs:max-w-sm sm:max-w-md">
            Turn your Cikka Points into rewards you actually want.
          </p>
          <div className="grid grid-cols-2 gap-2 sm:gap-2.5 mt-2.5 sm:mt-5 w-full max-w-[220px] xs:max-w-[248px] sm:max-w-[270px] lg:max-w-[295px]">
            {/* Box 1: Redeem Points */}
            <div className="rounded-xl sm:rounded-2xl bg-[#0c0c14]/95 border border-white/10 hover:border-white/20 p-2 xs:p-2.5 sm:p-3 flex flex-col items-center text-center shadow-md backdrop-blur-sm sm:backdrop-blur-xl group transition-all cursor-pointer">
              <Gift className="w-3.5 h-3.5 xs:w-4 xs:h-4 sm:w-4.5 sm:h-4.5 text-white group-hover:scale-110 transition-transform stroke-[1.75]" />
              <p className="font-semibold text-white text-[9px] xs:text-[10px] sm:text-[11px] md:text-[11.5px] mt-1 sm:mt-1.5 leading-tight">
                Redeem Points
              </p>
            </div>

            {/* Box 2: Real Products */}
            <div className="rounded-xl sm:rounded-2xl bg-[#0c0c14]/95 border border-white/10 hover:border-white/20 p-2 xs:p-2.5 sm:p-3 flex flex-col items-center text-center shadow-md backdrop-blur-sm sm:backdrop-blur-xl group transition-all cursor-pointer">
              <Sparkles className="w-3.5 h-3.5 xs:w-4 xs:h-4 sm:w-4.5 sm:h-4.5 text-white group-hover:scale-110 transition-transform stroke-[1.75]" />
              <p className="font-semibold text-white text-[9px] xs:text-[10px] sm:text-[11px] md:text-[11.5px] mt-1 sm:mt-1.5 leading-tight">
                Real Products
              </p>
            </div>

            {/* Box 3: Selective Rewards */}
            <div className="rounded-xl sm:rounded-2xl bg-[#0c0c14]/95 border border-white/10 hover:border-white/20 p-2 xs:p-2.5 sm:p-3 flex flex-col items-center text-center shadow-md backdrop-blur-sm sm:backdrop-blur-xl group transition-all cursor-pointer">
              <Trophy className="w-3.5 h-3.5 xs:w-4 xs:h-4 sm:w-4.5 sm:h-4.5 text-white group-hover:scale-110 transition-transform stroke-[1.75]" />
              <p className="font-semibold text-white text-[9px] xs:text-[10px] sm:text-[11px] md:text-[11.5px] mt-1 sm:mt-1.5 leading-tight">
                Selective Rewards
              </p>
            </div>

            {/* Box 4: Never Expired */}
            <div className="rounded-xl sm:rounded-2xl bg-[#0c0c14]/95 border border-white/10 hover:border-white/20 p-2 xs:p-2.5 sm:p-3 flex flex-col items-center text-center shadow-md backdrop-blur-sm sm:backdrop-blur-xl group transition-all cursor-pointer">
              <History className="w-3.5 h-3.5 xs:w-4 xs:h-4 sm:w-4.5 sm:h-4.5 text-white group-hover:scale-110 transition-transform stroke-[1.75]" />
              <p className="font-semibold text-white text-[9px] xs:text-[10px] sm:text-[11px] md:text-[11.5px] mt-1 sm:mt-1.5 leading-tight">
                Never Expired
              </p>
            </div>
          </div>
        </motion.div>

        {/* ========================================================================= */}
        {/* POSITION 3: SMART NAVIGATION VIEW (Right Column on desktop / Bottom on mobile) */}
        {/* ========================================================================= */}
        <motion.div
          style={{
            opacity: largePaymentsOpacity,
            visibility: largePaymentsVisibility,
            x: largePaymentsX,
            y: largePaymentsY,
          }}
          className="absolute
            left-0 right-0 mx-auto lg:left-auto lg:right-14 xl:right-24 2xl:right-36
            top-[55%] sm:top-auto sm:bottom-28 md:bottom-32 lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2
            z-30 w-full max-w-[95%] xs:max-w-[420px] sm:max-w-[520px] lg:max-w-xl xl:max-w-2xl
            flex flex-col justify-center items-center lg:items-end
            text-center lg:text-right px-2 lg:px-0 will-change-transform"
        >
          {/* Ambient background glow behind Smart Navigation matching reference */}
          <div className="absolute -left-20 -top-24 w-80 h-80 bg-fuchsia-600/10 rounded-full blur-3xl pointer-events-none -z-10" />

          <div className="w-full flex flex-col items-center lg:items-end">
            <h2 className="font-sans font-bold tracking-tight leading-[1.08] text-2xl xs:text-3xl sm:text-5xl lg:text-[4.2rem] xl:text-[4.6rem] text-center lg:text-right pb-1 overflow-visible">
              <span className="block bg-gradient-to-r from-[#ffe4e6] via-[#fbcfe8] to-[#f472b6] bg-clip-text text-transparent pb-0.5">
                Smart
              </span>
              <span className="block bg-gradient-to-r from-[#f472b6] via-[#c084fc] to-[#818cf8] bg-clip-text text-transparent pb-1 sm:pb-2">
                Navigation
              </span>
            </h2>

            <p className="mt-2 sm:mt-5 text-[11.5px] xs:text-xs sm:text-base lg:text-[18px] text-slate-300/80 font-normal leading-relaxed text-center lg:text-right max-w-sm sm:max-w-md lg:max-w-xl">
              Everything you need, one tap away. Pay bills, track orders,{" "}
              <span className="inline lg:block">and stay ahead with smart reminders.</span>
            </p>

            <div className="grid grid-cols-3 gap-2 xs:gap-3 sm:gap-4 mt-3.5 sm:mt-8 w-full max-w-[320px] xs:max-w-[360px] sm:max-w-[440px] lg:max-w-[490px]">
              {/* Card 1: One-Click Orders */}
              <div className="rounded-2xl sm:rounded-[22px] bg-[#0c0d16]/95 border border-white/[0.08] hover:border-white/20 p-2.5 xs:p-3 sm:p-5 flex flex-col items-center text-center shadow-[0_8px_30px_rgba(0,0,0,0.5)] backdrop-blur-sm sm:backdrop-blur-xl group transition-all">
                <ShoppingBagNavIcon className="w-6 h-6 xs:w-6.5 xs:h-6.5 sm:w-7 sm:h-7 mb-2 sm:mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-white text-[11px] xs:text-xs sm:text-sm lg:text-[15px] leading-tight">
                  One-Click
                  <br />
                  Orders
                </h3>
                <p className="text-[8.5px] xs:text-[9.5px] sm:text-[11px] lg:text-xs text-slate-400 mt-1 sm:mt-1.5 leading-tight">
                  Reorder in one tap
                </p>
              </div>

              {/* Card 2: One-Click Payments */}
              <div className="rounded-2xl sm:rounded-[22px] bg-[#0c0d16]/95 border border-white/[0.08] hover:border-white/20 p-2.5 xs:p-3 sm:p-5 flex flex-col items-center text-center shadow-[0_8px_30px_rgba(0,0,0,0.5)] backdrop-blur-sm sm:backdrop-blur-xl group transition-all">
                <CardLightningNavIcon className="w-6 h-6 xs:w-6.5 xs:h-6.5 sm:w-7 sm:h-7 mb-2 sm:mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-white text-[11px] xs:text-xs sm:text-sm lg:text-[15px] leading-tight">
                  One-Click
                  <br />
                  Payments
                </h3>
                <p className="text-[8.5px] xs:text-[9.5px] sm:text-[11px] lg:text-xs text-slate-400 mt-1 sm:mt-1.5 leading-tight">
                  Pay bills instantly
                </p>
              </div>

              {/* Card 3: Smart Reminders */}
              <div className="rounded-2xl sm:rounded-[22px] bg-[#0c0d16]/95 border border-white/[0.08] hover:border-white/20 p-2.5 xs:p-3 sm:p-5 flex flex-col items-center text-center shadow-[0_8px_30px_rgba(0,0,0,0.5)] backdrop-blur-sm sm:backdrop-blur-xl group transition-all">
                <BellClockNavIcon className="w-6 h-6 xs:w-6.5 xs:h-6.5 sm:w-7 sm:h-7 mb-2 sm:mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-white text-[11px] xs:text-xs sm:text-sm lg:text-[15px] leading-tight">
                  Smart
                  <br />
                  Reminders
                </h3>
                <p className="text-[8.5px] xs:text-[9.5px] sm:text-[11px] lg:text-xs text-slate-400 mt-1 sm:mt-1.5 leading-tight">
                  Never miss a due date
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ========================================================================= */}
        {/* THE SINGLE CONTINUOUS PHONE MOCKUP */}
        {/* ========================================================================= */}
        <div
          className="relative z-20 w-full h-full flex items-center justify-center pointer-events-none"
          style={{ perspective: "1000px" }}
        >
          <motion.div
            style={{
              x: phoneX,
              y: phoneY,
              rotateX: phoneRotateX,
              rotateY: phoneRotateY,
              scale: phoneScale,
              transformStyle: "preserve-3d",
            }}
            className="relative w-[260px] sm:w-[290px] md:w-[320px] lg:w-[340px] h-[520px] sm:h-[580px] md:h-[630px] lg:h-[660px] pointer-events-auto will-change-transform"
          >
            {/* Sleek Slim Pure Obsidian Black Frame */}
            <div className="relative w-full h-full rounded-[42px] sm:rounded-[48px] p-1 sm:p-1.5 bg-[#000000] border border-white/[0.08] shadow-[0_0_0_1px_rgba(255,255,255,0.06),_0_-20px_80px_rgba(168,85,247,0.3),_0_35px_100px_rgba(0,0,0,0.95)]">
              {/* Inner Phone Screen Container */}
              <div className="relative w-full h-full rounded-[36px] sm:rounded-[42px] border border-white/[0.06] overflow-hidden shadow-inner">
                {/* Dynamic Island & Status Bar - floating seamlessly on top */}
                <div className="absolute top-0 inset-x-0 z-40 w-full flex items-center justify-between text-white text-[10px] sm:text-[11px] font-medium tracking-tight px-4 pt-3 pb-1 pointer-events-none select-none">
                  <span className="font-semibold text-white/95">9:41</span>
                  <div className="w-20 sm:w-22 h-4.5 sm:h-5 bg-black/95 rounded-full flex items-center justify-between px-2 shadow-md border border-white/10">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#151520] border border-white/10" />
                    <div className="w-1.5 h-1.5 rounded-full bg-[#0d0d1a] border border-white/10" />
                  </div>
                  <div className="flex items-center gap-1 text-white/90">
                    <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                      <rect x="2" y="14" width="3" height="8" rx="1" />
                      <rect x="7" y="10" width="3" height="12" rx="1" />
                      <rect x="12" y="6" width="3" height="16" rx="1" />
                      <rect x="17" y="2" width="3" height="20" rx="1" />
                    </svg>
                    <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                      <path d="M12 4C7.31 4 3.07 5.9 0 8.98L12 21 24 8.98C20.93 5.9 16.69 4 12 4z" />
                    </svg>
                    <div className="w-3.5 h-2 border border-white/80 rounded-[2px] p-[1px] flex items-center">
                      <div className="h-full w-full bg-white rounded-[1px]" />
                    </div>
                  </div>
                </div>

                {/* ------------------------------------------------------------- */}
                {/* SCREEN 1: 3D CIKKA LOGO + "India's Most Rewarding Platform"   */}
                {/* ------------------------------------------------------------- */}
                <motion.div
                  style={{
                    opacity: screen1Opacity,
                    visibility: screen1Visibility,
                  }}
                  className="absolute inset-0 bg-[#050508] flex flex-col justify-between z-30 pointer-events-none overflow-hidden"
                >
                  {/* 3D Cikka Logo Canvas */}
                  <PhoneScreen1Canvas />

                  {/* Safe area placeholder */}
                  <div className="w-full h-7 shrink-0 pointer-events-none" />

                  {/* Bottom Tagline Overlay (India's Most Rewarding Platform) */}
                  <div className="relative z-10 px-4 xs:px-5 sm:px-6 pb-6 sm:pb-8 flex flex-col items-start mt-auto pointer-events-none">
                    <h2 className="text-[17px] xs:text-[19px] sm:text-[21px] md:text-[23px] font-extrabold font-['Poppins','Inter',sans-serif] leading-[1.15] tracking-[-0.03em] bg-gradient-to-br from-white via-[#e9d5ff] to-[#c084fc] bg-clip-text text-transparent m-0 select-none">
                      <span className="block whitespace-nowrap">India's Most</span>
                      <span className="block whitespace-nowrap">Rewarding Platform</span>
                    </h2>
                  </div>
                </motion.div>

                {/* ------------------------------------------------------------- */}
                {/* SCREEN 2: FINANCIAL PORTFOLIO SHOWCASE (Kunal Shah Dashboard) */}
                {/* ------------------------------------------------------------- */}
                <motion.div
                  style={{
                    opacity: screen2Opacity,
                    visibility: screen2Visibility,
                  }}
                  className="absolute inset-0 z-30 overflow-hidden"
                >
                  <PhoneScreen2Portfolio />
                </motion.div>

                {/* ------------------------------------------------------------- */}
                {/* SCREEN 3: BUILT FOR SPEED (One-Click Orders, Payments, Reminders) */}
                {/* ------------------------------------------------------------- */}
                <motion.div
                  style={{
                    opacity: screen3Opacity,
                    visibility: screen3Visibility,
                  }}
                  className="absolute inset-0 z-30 overflow-hidden"
                >
                  <PhoneScreen3Features />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}

function CardsScene() {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const centerCardRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !containerRef.current) return;

    const isMobile = window.innerWidth < 640;
    const isNarrow = window.innerWidth < 480;
    const isTablet = window.innerWidth >= 640 && window.innerWidth < 1024;

    const leftX = isNarrow ? -48 : isMobile ? -60 : isTablet ? -85 : -105;
    const rightX = isNarrow ? 48 : isMobile ? 60 : isTablet ? 85 : 105;
    const leftRot = isMobile ? -15 : -22;
    const rightRot = isMobile ? 13 : 18;

    const ctx = gsap.context(() => {
      // GPU accelerated initialization with zero paint thrashing
      gsap.set(titleRef.current, { y: 25, opacity: 0.35, force3D: true });
      gsap.set(leftCardRef.current, { x: 0, y: 70, rotation: 0, scale: 0.92, force3D: true });
      gsap.set(centerCardRef.current, { y: 80, rotation: 0, scale: 0.94, force3D: true });
      gsap.set(rightCardRef.current, { x: 0, y: 70, rotation: 0, scale: 0.92, force3D: true });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          end: "center 45%",
          scrub: 0.6,
          fastScrollEnd: true,
          invalidateOnRefresh: true,
        },
      });

      // Ultra-smooth hardware fan out on natural scroll
      tl.to(titleRef.current, { y: 0, opacity: 1, duration: 1, ease: "power2.out" }, 0)
        .to(leftCardRef.current, { x: leftX, y: 36, rotation: leftRot, scale: 0.98, duration: 1, ease: "power2.out" }, 0)
        .to(centerCardRef.current, { y: 16, rotation: -3, scale: 1.02, duration: 1, ease: "power2.out" }, 0)
        .to(rightCardRef.current, { x: rightX, y: 36, rotation: rightRot, scale: 0.98, duration: 1, ease: "power2.out" }, 0);

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="download"
      ref={containerRef}
      className="relative w-full py-16 sm:py-24 md:py-32 min-h-[70vh] bg-[#000000] text-white selection:bg-purple-500/30 overflow-hidden flex flex-col items-center justify-center px-4 sm:px-6 transform-gpu"
    >
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] xs:w-[420px] sm:w-[650px] h-[280px] sm:h-[400px] bg-[radial-gradient(circle,rgba(168,85,247,0.16)_0%,transparent_70%)] blur-[50px] sm:blur-[80px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center w-full flex flex-col items-center">
        {/* Headline */}
        <h2
          ref={titleRef}
          className="font-sans font-bold tracking-[-0.035em] text-3xl xs:text-4xl sm:text-5xl md:text-6xl text-white text-center mb-10 sm:mb-16 md:mb-20 select-none transform-gpu will-change-transform"
        >
          Manage <span className="bg-gradient-to-r from-[#f472b6] via-[#c084fc] to-[#818cf8] bg-clip-text text-transparent">all</span> cards in one place
        </h2>

        {/* Fanned Cards Showcase (GPU composited) */}
        <div className="relative w-full max-w-2xl h-[260px] xs:h-[280px] sm:h-[320px] md:h-[350px] flex items-center justify-center select-none">
          {/* Left Card - Axis Bank */}
          <div
            ref={leftCardRef}
            className="absolute w-[155px] xs:w-[180px] sm:w-[215px] md:w-[235px] h-[245px] xs:h-[280px] sm:h-[330px] md:h-[365px] rounded-[18px] sm:rounded-[24px] bg-gradient-to-b from-[#1a1a22] via-[#101016] to-[#09090d] border border-white/15 p-3.5 sm:p-5 flex flex-col justify-between shadow-[0_16px_36px_rgba(0,0,0,0.85)] z-10 origin-bottom transform-gpu will-change-transform"
          >
            <div className="flex items-center justify-between">
              <AxisBankLogo />
              <EmvChip />
            </div>
            <div className="my-auto flex items-center justify-between pl-0.5">
              <div className="font-mono text-white/90 text-[10px] xs:text-xs sm:text-[13px] tracking-[0.14em] sm:tracking-[0.16em] font-semibold [writing-mode:vertical-rl] rotate-180">
                3455 4562 7710 3507
              </div>
              <div className="text-right text-[8px] xs:text-[9px] sm:text-[10px] text-slate-400 space-y-0.5">
                <p className="text-[7px] xs:text-[8px] uppercase tracking-wider text-slate-500">Card holder name</p>
                <p className="font-semibold text-white">Kunal Shah</p>
                <p className="text-[7px] xs:text-[8px] uppercase tracking-wider text-slate-500 pt-1 sm:pt-1.5">Expiry date</p>
                <p className="font-semibold text-white">02/30</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 opacity-60">
              <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white/20" />
              <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white/15 -ml-2 sm:-ml-2.5" />
            </div>
          </div>

          {/* Center Card (Front Card with Topo Pattern) - HDFC Bank */}
          <div
            ref={centerCardRef}
            className="absolute w-[155px] xs:w-[180px] sm:w-[215px] md:w-[235px] h-[245px] xs:h-[280px] sm:h-[330px] md:h-[365px] rounded-[18px] sm:rounded-[24px] bg-gradient-to-b from-[#252532] via-[#14141c] to-[#0c0c12] border border-white/25 p-3.5 sm:p-5 flex flex-col justify-between shadow-[0_20px_45px_rgba(0,0,0,0.9)] z-20 overflow-hidden origin-bottom transform-gpu will-change-transform"
          >
            {/* Topographic Lines Overlay */}
            <TopoPattern />

            <div className="relative z-10 flex items-center justify-between">
              <HdfcBankLogo />
              <EmvChip />
            </div>

            <div className="relative z-10 my-auto flex items-center justify-between pl-0.5">
              <div className="font-mono text-white text-[10px] xs:text-xs sm:text-[13px] tracking-[0.14em] sm:tracking-[0.16em] font-semibold [writing-mode:vertical-rl] rotate-180">
                3455 4562 7710 3507
              </div>
              <div className="text-right text-[8px] xs:text-[9px] sm:text-[10px] text-slate-300 space-y-0.5">
                <p className="text-[7px] xs:text-[8px] uppercase tracking-wider text-slate-400">Card holder name</p>
                <p className="font-semibold text-white">Kunal Shah</p>
                <p className="text-[7px] xs:text-[8px] uppercase tracking-wider text-slate-400 pt-1 sm:pt-1.5">Expiry date</p>
                <p className="font-semibold text-white">02/30</p>
              </div>
            </div>

            <div className="relative z-10 flex items-center gap-1.5 opacity-75">
              <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white/30" />
              <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white/20 -ml-2 sm:-ml-2.5" />
            </div>
          </div>

          {/* Right Card - SBI */}
          <div
            ref={rightCardRef}
            className="absolute w-[155px] xs:w-[180px] sm:w-[215px] md:w-[235px] h-[245px] xs:h-[280px] sm:h-[330px] md:h-[365px] rounded-[18px] sm:rounded-[24px] bg-gradient-to-b from-[#1a1a22] via-[#101016] to-[#09090d] border border-white/15 p-3.5 sm:p-5 flex flex-col justify-between shadow-[0_16px_36px_rgba(0,0,0,0.85)] z-10 origin-bottom transform-gpu will-change-transform"
          >
            <div className="flex items-center justify-between">
              <SbiBankLogo />
              <EmvChip />
            </div>
            <div className="my-auto flex items-center justify-between pl-0.5">
              <div className="font-mono text-white/90 text-[10px] xs:text-xs sm:text-[13px] tracking-[0.14em] sm:tracking-[0.16em] font-semibold [writing-mode:vertical-rl] rotate-180">
                3455 4562 7710 3507
              </div>
              <div className="text-right text-[8px] xs:text-[9px] sm:text-[10px] text-slate-400 space-y-0.5">
                <p className="text-[7px] xs:text-[8px] uppercase tracking-wider text-slate-500">Card holder name</p>
                <p className="font-semibold text-white">Kunal Shah</p>
                <p className="text-[7px] xs:text-[8px] uppercase tracking-wider text-slate-500 pt-1 sm:pt-1.5">Expiry date</p>
                <p className="font-semibold text-white">02/30</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 opacity-60">
              <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white/20" />
              <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white/15 -ml-2 sm:-ml-2.5" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AxisBankLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-1.5 sm:gap-2 ${className}`}>
      <img
        src="/logo/axis_logo_clean.png"
        alt="Axis Bank"
        className="h-5 xs:h-6 sm:h-7 w-auto max-w-[85px] xs:max-w-[105px] sm:max-w-[120px] object-contain shrink-0 filter grayscale brightness-[2.6] contrast-[0.9] opacity-95 drop-shadow-sm"
        onError={(e) => {
          (e.target as HTMLImageElement).src = "/logo/axis_bank_clean.png";
        }}
      />
      <span className="text-[7.5px] xs:text-[8.5px] sm:text-[9.5px] font-bold text-white/90 tracking-wider uppercase font-sans whitespace-nowrap">
        Axis Bank
      </span>
    </div>
  );
}

function HdfcBankLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-1.5 sm:gap-2 ${className}`}>
      <img
        src="/logo/hdfc.png"
        alt="HDFC Bank"
        className="h-5 xs:h-6 sm:h-7 w-auto max-w-[85px] xs:max-w-[105px] sm:max-w-[120px] object-contain shrink-0 filter grayscale brightness-[2.6] contrast-[0.9] opacity-95 drop-shadow-sm"
        onError={(e) => {
          (e.target as HTMLImageElement).src = "/logo/hdfc.jpg";
        }}
      />
      <span className="text-[7.5px] xs:text-[8.5px] sm:text-[9.5px] font-bold text-white/90 tracking-wider uppercase font-sans whitespace-nowrap">
        HDFC Bank
      </span>
    </div>
  );
}

function SbiBankLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-1.5 sm:gap-2 ${className}`}>
      <img
        src="/logo/sbi.png"
        alt="State Bank of India"
        className="h-5 xs:h-6 sm:h-7 w-auto max-w-[85px] xs:max-w-[105px] sm:max-w-[120px] object-contain shrink-0 filter grayscale brightness-[2.6] contrast-[0.9] opacity-95 drop-shadow-sm"
        onError={(e) => {
          (e.target as HTMLImageElement).src = "/logo/SBI-logo.jfif";
        }}
      />
      <span className="text-[7.5px] xs:text-[8.5px] sm:text-[9.5px] font-bold text-white/90 tracking-wider uppercase font-sans whitespace-nowrap">
        State Bank of India
      </span>
    </div>
  );
}

function EmvChip() {
  return (
    <div className="w-8 h-6 sm:w-8.5 sm:h-6.5 rounded-[5px] bg-gradient-to-br from-[#d4d4d8] via-[#a1a1aa] to-[#71717a] p-[1px] shadow-sm relative overflow-hidden shrink-0">
      <div className="w-full h-full bg-[#18181f] rounded-[4px] relative p-0.5 flex flex-col justify-between">
        <div className="flex justify-between h-full">
          <div className="w-[45%] h-full border-r border-[#a1a1aa]/30 relative">
            <div className="absolute top-[35%] inset-x-0 h-[1px] bg-[#a1a1aa]/30" />
            <div className="absolute bottom-[35%] inset-x-0 h-[1px] bg-[#a1a1aa]/30" />
          </div>
          <div className="w-[45%] h-full relative">
            <div className="absolute top-[35%] inset-x-0 h-[1px] bg-[#a1a1aa]/30" />
            <div className="absolute bottom-[35%] inset-x-0 h-[1px] bg-[#a1a1aa]/30" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ShoppingBagNavIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path
        d="M9.5 11H22.5L21.3 25C21.2 25.6 20.7 26 20.1 26H11.9C11.3 26 10.8 25.6 10.7 25L9.5 11Z"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.5 11V8C12.5 6.1 14.1 4.5 16 4.5C17.9 4.5 19.5 6.1 19.5 8V11"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CardLightningNavIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect
        x="5"
        y="7.5"
        width="22"
        height="17"
        rx="4"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path d="M5 12.5H27" stroke="white" strokeWidth="1.8" />
      <circle cx="21" cy="19.5" r="4.5" fill="#0c0d16" stroke="white" strokeWidth="1.5" />
      <path
        d="M21.5 17L19.5 19.5H22.5L20.5 22"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BellClockNavIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path
        d="M16 5.5C13.5 5.5 11.5 7.5 11.5 10V15C11.5 16 11 17 10.2 17.6L9.2 18.4C8.6 18.9 9 19.8 9.8 19.8H18.5"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.5 23C14 23.6 14.8 24 16 24C16.8 24 17.5 23.7 18 23.2"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="21.5" cy="18.5" r="4.5" fill="#0c0d16" stroke="white" strokeWidth="1.5" />
      <path
        d="M21.5 16.5V18.5L23 19.5"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TopoPattern() {
  return (
    <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" viewBox="0 0 300 450" fill="none">
      <path d="M-50 90 Q 80 30 180 110 T 350 80" stroke="white" strokeWidth="0.75" />
      <path d="M-50 120 Q 70 60 170 140 T 350 110" stroke="white" strokeWidth="0.75" />
      <path d="M-50 150 Q 90 90 190 170 T 350 140" stroke="white" strokeWidth="0.75" />
      <path d="M-50 180 Q 60 120 160 200 T 350 170" stroke="white" strokeWidth="0.75" />
      <path d="M-50 210 Q 100 150 200 230 T 350 200" stroke="white" strokeWidth="0.75" />
      <path d="M-50 240 Q 80 180 180 260 T 350 230" stroke="white" strokeWidth="0.75" />
      <path d="M-50 270 Q 110 210 210 290 T 350 260" stroke="white" strokeWidth="0.75" />
      <path d="M-50 300 Q 70 240 170 320 T 350 290" stroke="white" strokeWidth="0.75" />
      <path d="M-50 330 Q 90 270 190 350 T 350 320" stroke="white" strokeWidth="0.75" />
    </svg>
  );
}

function InvertedCornerLeft({ className = "w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={`absolute bottom-full left-0 pointer-events-none mb-[-1px] ${className}`}
    >
      <path
        d="M0,48 L48,48 C21.49,48 0,26.51 0,0 L0,48 Z"
        fill="#f4f5f8"
      />
    </svg>
  );
}

function InvertedCornerRight({ className = "w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={`absolute bottom-full right-0 pointer-events-none mb-[-1px] ${className}`}
    >
      <path
        d="M48,48 L0,48 C26.51,48 48,26.51 48,0 L48,48 Z"
        fill="#f4f5f8"
      />
    </svg>
  );
}

// =========================================================================
// LIGHT CONTINUATION & BENTO SECTIONS (WITH ADVANCED SCROLL ANIMATIONS)
// =========================================================================
function LightContinuation() {
  return (
    <>
      <div id="light-continuation-wrap" className="w-full">
        <section id="company" data-theme-light="true" className="relative z-20 mt-10 sm:mt-16 md:mt-24 bg-[#f4f5f8] text-black pt-12 sm:pt-16 pb-28 shadow-[0_-30px_70px_rgba(0,0,0,0.7)] w-full">
          {/* Inverted / Concave Upward Curving Corners */}
          <InvertedCornerLeft />
          <InvertedCornerRight />

          <div className="px-6 sm:px-12 md:px-16">
            <div className="max-w-6xl mx-auto space-y-24 sm:space-y-32">
              {/* LOGO MARQUEE STRIP */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center pb-12 border-b border-slate-200"
              >
                <p className="text-sm font-semibold text-slate-700 tracking-wide mb-8 select-none">
                  Built with Industry lead to serve Best
                </p>
                {/* Infinite Single-Line Marquee with Edge Fade Masks */}
                <div
                  className="overflow-hidden relative w-full flex select-none py-3"
                  style={{
                    maskImage: "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
                    WebkitMaskImage: "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
                  }}
                >
                  <div className="flex whitespace-nowrap will-change-transform animate-marquee">
                    <div className="flex items-center gap-14 sm:gap-20 md:gap-24 shrink-0 pr-14 sm:pr-20 md:pr-24">
                      <span className="font-extrabold text-base sm:text-lg md:text-xl tracking-wider uppercase font-sans bg-gradient-to-r from-slate-500 via-slate-700 to-slate-500 bg-clip-text text-transparent hover:from-slate-700 hover:via-slate-900 hover:to-slate-700 transition-all cursor-pointer">
                        AXIS BANK
                      </span>
                      <span className="font-bold text-base sm:text-lg md:text-xl tracking-tight font-sans bg-gradient-to-r from-slate-500 via-slate-700 to-slate-500 bg-clip-text text-transparent hover:from-slate-700 hover:via-slate-900 hover:to-slate-700 transition-all cursor-pointer">
                        setu.
                      </span>
                      <span className="font-bold text-base sm:text-lg md:text-xl tracking-tight font-sans bg-gradient-to-r from-slate-500 via-slate-700 to-slate-500 bg-clip-text text-transparent hover:from-slate-700 hover:via-slate-900 hover:to-slate-700 transition-all cursor-pointer">
                        shipway
                      </span>
                      <span className="font-bold text-base sm:text-lg md:text-xl tracking-tight font-sans bg-gradient-to-r from-slate-500 via-slate-700 to-slate-500 bg-clip-text text-transparent hover:from-slate-700 hover:via-slate-900 hover:to-slate-700 transition-all cursor-pointer">
                        InstantPay
                      </span>
                      <span className="font-bold text-base sm:text-lg md:text-xl tracking-tight font-sans bg-gradient-to-r from-slate-500 via-slate-700 to-slate-500 bg-clip-text text-transparent hover:from-slate-700 hover:via-slate-900 hover:to-slate-700 transition-all cursor-pointer">
                        Razorpay
                      </span>
                      <span className="font-bold text-base sm:text-lg md:text-xl tracking-tight font-sans bg-gradient-to-r from-slate-500 via-slate-700 to-slate-500 bg-clip-text text-transparent hover:from-slate-700 hover:via-slate-900 hover:to-slate-700 transition-all cursor-pointer">
                        route mobile
                      </span>
                      <span className="font-bold text-base sm:text-lg md:text-xl tracking-tight font-sans bg-gradient-to-r from-slate-500 via-slate-700 to-slate-500 bg-clip-text text-transparent hover:from-slate-700 hover:via-slate-900 hover:to-slate-700 transition-all cursor-pointer lowercase">
                        airtel
                      </span>
                      <span className="font-semibold text-base sm:text-lg md:text-xl tracking-tight font-sans bg-gradient-to-r from-slate-500 via-slate-700 to-slate-500 bg-clip-text text-transparent hover:from-slate-700 hover:via-slate-900 hover:to-slate-700 transition-all cursor-pointer">
                        Google
                      </span>
                      <span className="font-bold text-base sm:text-lg md:text-xl tracking-tight font-sans bg-gradient-to-r from-slate-500 via-slate-700 to-slate-500 bg-clip-text text-transparent hover:from-slate-700 hover:via-slate-900 hover:to-slate-700 transition-all cursor-pointer">
                        Hubble Money
                      </span>
                    </div>

                    {/* Duplicated track for seamless infinite looping */}
                    <div className="flex items-center gap-14 sm:gap-20 md:gap-24 shrink-0 pr-14 sm:pr-20 md:pr-24" aria-hidden="true">
                      <span className="font-extrabold text-base sm:text-lg md:text-xl tracking-wider uppercase font-sans bg-gradient-to-r from-slate-500 via-slate-700 to-slate-500 bg-clip-text text-transparent hover:from-slate-700 hover:via-slate-900 hover:to-slate-700 transition-all cursor-pointer">
                        AXIS BANK
                      </span>
                      <span className="font-bold text-base sm:text-lg md:text-xl tracking-tight font-sans bg-gradient-to-r from-slate-500 via-slate-700 to-slate-500 bg-clip-text text-transparent hover:from-slate-700 hover:via-slate-900 hover:to-slate-700 transition-all cursor-pointer">
                        setu.
                      </span>
                      <span className="font-bold text-base sm:text-lg md:text-xl tracking-tight font-sans bg-gradient-to-r from-slate-500 via-slate-700 to-slate-500 bg-clip-text text-transparent hover:from-slate-700 hover:via-slate-900 hover:to-slate-700 transition-all cursor-pointer">
                        shipway
                      </span>
                      <span className="font-bold text-base sm:text-lg md:text-xl tracking-tight font-sans bg-gradient-to-r from-slate-500 via-slate-700 to-slate-500 bg-clip-text text-transparent hover:from-slate-700 hover:via-slate-900 hover:to-slate-700 transition-all cursor-pointer">
                        InstantPay
                      </span>
                      <span className="font-bold text-base sm:text-lg md:text-xl tracking-tight font-sans bg-gradient-to-r from-slate-500 via-slate-700 to-slate-500 bg-clip-text text-transparent hover:from-slate-700 hover:via-slate-900 hover:to-slate-700 transition-all cursor-pointer">
                        Razorpay
                      </span>
                      <span className="font-bold text-base sm:text-lg md:text-xl tracking-tight font-sans bg-gradient-to-r from-slate-500 via-slate-700 to-slate-500 bg-clip-text text-transparent hover:from-slate-700 hover:via-slate-900 hover:to-slate-700 transition-all cursor-pointer">
                        route mobile
                      </span>
                      <span className="font-bold text-base sm:text-lg md:text-xl tracking-tight font-sans bg-gradient-to-r from-slate-500 via-slate-700 to-slate-500 bg-clip-text text-transparent hover:from-slate-700 hover:via-slate-900 hover:to-slate-700 transition-all cursor-pointer lowercase">
                        airtel
                      </span>
                      <span className="font-semibold text-base sm:text-lg md:text-xl tracking-tight font-sans bg-gradient-to-r from-slate-500 via-slate-700 to-slate-500 bg-clip-text text-transparent hover:from-slate-700 hover:via-slate-900 hover:to-slate-700 transition-all cursor-pointer">
                        Google
                      </span>
                      <span className="font-bold text-base sm:text-lg md:text-xl tracking-tight font-sans bg-gradient-to-r from-slate-500 via-slate-700 to-slate-500 bg-clip-text text-transparent hover:from-slate-700 hover:via-slate-900 hover:to-slate-700 transition-all cursor-pointer">
                        Hubble Money
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* SECTION 1: WE SIMPLIFY THE WAY YOU PAY */}
              <SimplifyPaySection />

              {/* SECTION 2: GAIN WEEKLY REVENUE INSIGHTS BENTO GRID */}
              <RevenueInsightsBentoSection />
            </div>
          </div>

          {/* SECTION 3: GIGANTIC ANIMATED TEXT MARQUEE (Full Viewport Edge-to-Edge) */}
          <div className="my-24 sm:my-32 w-full py-6 sm:py-10 border-y border-slate-200/80 overflow-hidden select-none flex">
            <div className="flex whitespace-nowrap will-change-transform animate-marquee-text">
              <div className="flex items-center gap-6 shrink-0 pr-6">
                <span className="text-5xl sm:text-7xl md:text-8xl lg:text-[7.2rem] font-bold tracking-tighter text-black">Every Purchase</span>
                <span className="text-5xl sm:text-7xl md:text-8xl lg:text-[7.2rem] text-slate-300 font-light">—</span>
                <span className="text-5xl sm:text-7xl md:text-8xl lg:text-[7.2rem] font-bold tracking-tighter text-black">Turns Into Rewards</span>
                <span className="text-5xl sm:text-7xl md:text-8xl lg:text-[7.2rem] text-slate-300 font-light">—</span>
                <span className="text-5xl sm:text-7xl md:text-8xl lg:text-[7.2rem] font-bold tracking-tighter text-black">Every Purchase</span>
                <span className="text-5xl sm:text-7xl md:text-8xl lg:text-[7.2rem] text-slate-300 font-light">—</span>
                <span className="text-5xl sm:text-7xl md:text-8xl lg:text-[7.2rem] font-bold tracking-tighter text-black">Turns Into Rewards</span>
                <span className="text-5xl sm:text-7xl md:text-8xl lg:text-[7.2rem] text-slate-300 font-light">—</span>
              </div>
              <div className="flex items-center gap-6 shrink-0 pr-6" aria-hidden="true">
                <span className="text-5xl sm:text-7xl md:text-8xl lg:text-[7.2rem] font-bold tracking-tighter text-black">Every Purchase</span>
                <span className="text-5xl sm:text-7xl md:text-8xl lg:text-[7.2rem] text-slate-300 font-light">—</span>
                <span className="text-5xl sm:text-7xl md:text-8xl lg:text-[7.2rem] font-bold tracking-tighter text-black">Turns Into Rewards</span>
                <span className="text-5xl sm:text-7xl md:text-8xl lg:text-[7.2rem] text-slate-300 font-light">—</span>
                <span className="text-5xl sm:text-7xl md:text-8xl lg:text-[7.2rem] font-bold tracking-tighter text-black">Every Purchase</span>
                <span className="text-5xl sm:text-7xl md:text-8xl lg:text-[7.2rem] text-slate-300 font-light">—</span>
                <span className="text-5xl sm:text-7xl md:text-8xl lg:text-[7.2rem] font-bold tracking-tighter text-black">Turns Into Rewards</span>
                <span className="text-5xl sm:text-7xl md:text-8xl lg:text-[7.2rem] text-slate-300 font-light">—</span>
              </div>
            </div>
          </div>

          {/* SECTION 4: MANAGE GENERAL PAYMENTS WITH CLEAR VISUAL INSIGHTS */}
          <div className="px-6 sm:px-12 md:px-16">
            <div className="max-w-6xl mx-auto">
              <GeneralPaymentsSection />
            </div>
          </div>
        </section>

        {/* SECTION 5: SIZZLE SECTION */}
        <div className="w-full bg-[#07070a]">
          <SizzleSection />
        </div>

        {/* SECTION 6: CIKKA MALL SECTION */}
        <CikkaMall />

        {/* SECTION 7: WAITLIST SECTION */}
        <WaitlistSection />

        {/* SECTION 8: GET THE APP SHOWCASE */}
        <GetTheAppSection />
      </div>

      {/* FOOTER WITH CURVED CORNERS */}
      <div className="bg-[#f4f5f8] w-full">
        <Footer />
      </div>
    </>
  );
}