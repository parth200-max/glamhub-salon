"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    const ctx = gsap.context(() => {
      lenis.on("scroll", ScrollTrigger.update);

      const onTick = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);

      // Intercept internal anchor links so Lenis scrolls smoothly
      const handleAnchorClick = (event: MouseEvent) => {
        const target = (event.target as HTMLElement | null)?.closest("a");
        if (!target) return;
        const href = target.getAttribute("href");
        if (!href || !href.startsWith("#") || href === "#") return;
        if (href === "#top") {
          event.preventDefault();
          lenis.scrollTo(0);
          return;
        }
        const el = document.querySelector(href);
        if (el) {
          event.preventDefault();
          lenis.scrollTo(el as HTMLElement, { offset: -76 });
        }
      };

      document.addEventListener("click", handleAnchorClick);

      return () => {
        document.removeEventListener("click", handleAnchorClick);
        gsap.ticker.remove(onTick);
      };
    });

    return () => {
      ctx.revert();
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
