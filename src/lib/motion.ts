import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const MOTION_TOKENS = {
  easeEntrance: "power3.out",
  easeHero: "power4.out",
  durationText: 0.8,
  durationImage: 1.05,
  staggerDefault: 0.08,
  staggerTight: 0.06,
  scrubSmooth: 0.8,
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Reusable vertical clip-path mask reveal for editorial imagery.
 * Animates GPU-composited clip-path + optional inner image scale settle.
 */
export function revealImageWithClip(
  frame: Element | null,
  options?: {
    trigger?: Element | string;
    start?: string;
    duration?: number;
    delay?: number;
    scaleFrom?: number;
  }
) {
  if (!frame) return null;

  const {
    trigger = frame,
    start = "top 84%",
    duration = MOTION_TOKENS.durationImage,
    delay = 0,
    scaleFrom = 1.06,
  } = options ?? {};

  const img = frame.querySelector("img");
  const tl = gsap.timeline({
    defaults: { ease: MOTION_TOKENS.easeEntrance },
    scrollTrigger: {
      trigger,
      start,
      once: true,
    },
  });

  tl.fromTo(
    frame,
    { clipPath: "inset(100% 0% 0% 0%)", opacity: 0.9 },
    {
      clipPath: "inset(0% 0% 0% 0%)",
      opacity: 1,
      duration,
      delay,
      clearProps: "clipPath,opacity",
    }
  );

  if (img) {
    tl.fromTo(
      img,
      { scale: scaleFrom },
      { scale: 1, duration: duration + 0.15, clearProps: "transform" },
      delay
    );
  }

  return tl;
}
