import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../lib/gsap";

export function SmoothScroll() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }

    if (prefersReducedMotion()) return;

    ScrollTrigger.config({ ignoreMobileResize: true });

    const isMobile = window.innerWidth < 768;

    // Initialize Lenis for desktop wheel smoothness; let mobile use native 120fps touch momentum
    const lenis = new Lenis({
      duration: 1.0,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      syncTouch: !isMobile,
      touchMultiplier: 1.0,
      wheelMultiplier: 1.0,
      autoResize: true,
      infinite: false,
    });

    if (!window.location.hash) {
      lenis.scrollTo(0, { immediate: true });
    }

    const handleBeforeUnload = () => {
      window.scrollTo(0, 0);
    };

    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted && !window.location.hash) {
        window.scrollTo(0, 0);
        lenis.scrollTo(0, { immediate: true });
        ScrollTrigger.refresh();
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    window.addEventListener("pageshow", handlePageShow);

    // Synchronize Lenis scroll with GSAP ScrollTrigger
    lenis.on("scroll", () => {
      ScrollTrigger.update();
    });

    // RAF loop via GSAP ticker for 60-120fps synchronized rendering
    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    // Make lenis globally accessible
    (window as unknown as { lenis?: Lenis }).lenis = lenis;

    // Refresh ScrollTrigger and Lenis only when width changes (avoids mobile URL bar resize jank)
    let lastWidth = window.innerWidth;
    const handleResize = () => {
      if (window.innerWidth !== lastWidth) {
        lastWidth = window.innerWidth;
        lenis.resize();
        ScrollTrigger.refresh();
      }
    };

    window.addEventListener("resize", handleResize, { passive: true });

    const timer = setTimeout(() => {
      lenis.resize();
      ScrollTrigger.refresh();
    }, 300);

    // Sections change height after load (responsive layout, images, fonts). Re-measure every
    // scroll trigger when that happens, otherwise animations further down never start.
    let pageHeight = document.body.offsetHeight;
    let refreshTimer: ReturnType<typeof setTimeout> | undefined;
    const observer = new ResizeObserver(() => {
      if (Math.abs(document.body.offsetHeight - pageHeight) < 2) return;
      clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => {
        lenis.resize();
        ScrollTrigger.refresh();
        pageHeight = document.body.offsetHeight;
      }, 200);
    });
    observer.observe(document.body);

    // Smooth in-page anchor scrolling with dynamic header offset
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const a = target?.closest?.("a[href^='#']");
      const href = a?.getAttribute("href");
      if (!href || href === "#") return;
      const id = href.slice(1);
      if (!id) return;
      const el = document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el, {
        offset: window.innerWidth < 640 ? -60 : -75,
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    };
    document.addEventListener("click", onClick);

    return () => {
      clearTimeout(timer);
      clearTimeout(refreshTimer);
      observer.disconnect();
      document.removeEventListener("click", onClick);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("beforeunload", handleBeforeUnload);
      window.removeEventListener("pageshow", handlePageShow);
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      delete (window as unknown as { lenis?: Lenis }).lenis;
    };
  }, []);

  return null;
}
