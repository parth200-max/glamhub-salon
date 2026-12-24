"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "@phosphor-icons/react";
import styles from "./Hero.module.css";

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  onBookClick: () => void;
}

export function Hero({ onBookClick }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineWrapRef = useRef<HTMLDivElement>(null);
  const archFrameRef = useRef<HTMLDivElement>(null);
  const archPictureRef = useRef<HTMLElement>(null);
  const archImgRef = useRef<HTMLImageElement>(null);
  const swatchRailRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);
  const magneticBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      return;
    }

    const ctx = gsap.context(() => {
      // 1. Entrance choreography
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.fromTo(
        "[data-hero-line]",
        { yPercent: 105 },
        { yPercent: 0, duration: 0.9, stagger: 0.1 }
      )
        .fromTo(
          "[data-hero-stagger]",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.65, stagger: 0.08 },
          "-=0.55"
        )
        .fromTo(
          archFrameRef.current,
          { clipPath: "inset(8% 0% 0% 0% round 999px 999px 20px 20px)", opacity: 0 },
          {
            clipPath: "inset(0% 0% 0% 0% round 999px 999px 20px 20px)",
            opacity: 1,
            duration: 1.0,
          },
          0.1
        )
        .fromTo(
          archPictureRef.current,
          { scale: 1.08 },
          { scale: 1, duration: 1.15 },
          0.1
        )
        .fromTo(
          swatchRailRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.7 },
          0.35
        );

      // 2. Scroll-linked parallax, subtle scale (1 -> 1.08), and headline fade
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        gsap.to(headlineWrapRef.current, {
          yPercent: -12,
          opacity: 0.15,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        });

        gsap.fromTo(
          archImgRef.current,
          { scale: 1, y: 0 },
          {
            scale: 1.08,
            y: -45,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "bottom top",
              scrub: 0.8,
            },
          }
        );

        if (scrollCueRef.current) {
          gsap.to(scrollCueRef.current, {
            opacity: 0,
            y: 12,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "22% top",
              scrub: 0.5,
            },
          });
        }

        if (archFrameRef.current && window.matchMedia("(pointer: fine)").matches) {
          const rotateXTo = gsap.quickTo(archFrameRef.current, "rotationX", {
            duration: 0.6,
            ease: "power3.out",
          });
          const rotateYTo = gsap.quickTo(archFrameRef.current, "rotationY", {
            duration: 0.6,
            ease: "power3.out",
          });

          const onPointerMove = (e: MouseEvent) => {
            const rect = root.getBoundingClientRect();
            const nx = (e.clientX - rect.left) / rect.width - 0.5;
            const ny = (e.clientY - rect.top) / rect.height - 0.5;
            rotateYTo(nx * 5);
            rotateXTo(-ny * 4);
          };

          const onPointerLeave = () => {
            rotateXTo(0);
            rotateYTo(0);
          };

          root.addEventListener("mousemove", onPointerMove);
          root.addEventListener("mouseleave", onPointerLeave);

          return () => {
            root.removeEventListener("mousemove", onPointerMove);
            root.removeEventListener("mouseleave", onPointerLeave);
          };
        }
      });

      mm.add("(max-width: 1023px)", () => {
        gsap.fromTo(
          archImgRef.current,
          { scale: 1, y: 0 },
          {
            scale: 1.04,
            y: -24,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "bottom top",
              scrub: 0.7,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Subtle magnetic pull on fine pointers only
  useEffect(() => {
    const btn = magneticBtnRef.current;
    if (!btn) return;
    const isFine = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!isFine || prefersReduced) return;

    const handleMove = (e: MouseEvent) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
      btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    };

    const handleLeave = () => {
      btn.style.transform = "translate3d(0, 0, 0)";
    };

    btn.addEventListener("mousemove", handleMove);
    btn.addEventListener("mouseleave", handleLeave);

    return () => {
      btn.removeEventListener("mousemove", handleMove);
      btn.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className={styles.hero}
      aria-labelledby="hero-heading"
    >
      <div className={`wrap ${styles.stage}`}>
        {/* Foreground Typography Plane */}
        <div ref={headlineWrapRef} className={styles.copyPlane}>
          <div className={styles.eyebrowBlock} data-hero-stagger>
            <p className={styles.eyebrowTop}>
              <span className={styles.eyebrowDash} aria-hidden="true" />
              <span className={styles.eyebrowPrimary}>
                UNISEX SALON &middot; GTB NAGAR / SION
              </span>
            </p>
            <p className={styles.eyebrowSecondary}>
              OPEN DAILY &middot; 10:00 AM – 9:00 PM
            </p>
          </div>

          <h1 id="hero-heading" className={`display-xl ${styles.headline}`}>
            <span className={styles.lineMask}>
              <span className={styles.lineInner} data-hero-line>
                Your Style.
              </span>
            </span>
            <span className={styles.lineMask}>
              <span className={styles.lineInner} data-hero-line>
                Your <em className={styles.glamItalic}>Glam.</em>
              </span>
            </span>
          </h1>

          <p className={`lead-copy ${styles.supporting}`} data-hero-stagger>
            Personalised hair colour, restorative treatments, skin care and
            grooming in GTB Nagar / Sion, Mumbai.
          </p>

          <div className={styles.ctaGroup} data-hero-stagger>
            <button
              ref={magneticBtnRef}
              type="button"
              onClick={onBookClick}
              className={`btn btn-primary ${styles.magneticBtn}`}
            >
              Book Appointment
              <ArrowRight size={17} weight="regular" aria-hidden="true" />
            </button>
            <a href="#services" className="btn btn-secondary">
              Explore Services
            </a>
          </div>
        </div>

        {/* Multi-Plane Architectural Lookbook & Caption Rail */}
        <div className={styles.visualStage}>
          <div className={styles.archCausticRing} aria-hidden="true" />

          <div ref={archFrameRef} className={styles.archFrame}>
            <picture ref={archPictureRef} className={styles.archPicture}>
              <source
                media="(max-width: 767px)"
                srcSet="/images/editorial/gh-hero-arch-macro-600.webp 600w, /images/editorial/gh-hero-arch-macro-864.webp 864w"
                sizes="calc(100vw - 40px)"
              />
              <img
                ref={archImgRef}
                src="/images/editorial/gh-hero-arch-macro-864.webp"
                srcSet="/images/editorial/gh-hero-arch-macro-600.webp 600w, /images/editorial/gh-hero-arch-macro-864.webp 864w"
                sizes="(min-width: 1280px) 480px, (min-width: 1024px) 40vw, 100vw"
                width={864}
                height={1152}
                alt="Macro salon still life of glossy espresso and caramel hair ribbons, amber botanical oil droplets, and brushed brass shears on travertine stone."
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className={styles.archImage}
              />
            </picture>
          </div>

          {/* Clean Bottom-Left Architectural Caption Rail (no overlap on arch curve) */}
          <div ref={swatchRailRef} className={styles.captionRail}>
            <picture className={styles.swatchPicture}>
              <source
                media="(max-width: 767px)"
                srcSet="/images/editorial/gh-04-treatment-illustrative-mobile-390.webp 390w, /images/editorial/gh-04-treatment-illustrative-mobile-585.webp 585w"
                sizes="72px"
              />
              <img
                src="/images/editorial/gh-04-treatment-illustrative-desktop-480.webp"
                sizes="84px"
                width={480}
                height={320}
                alt="Macro texture of conditioning cream on damp hair over woven linen."
                loading="eager"
                decoding="async"
                className={styles.swatchImage}
              />
            </picture>
            <div className={styles.swatchMeta}>
              <span className="mono-meta">TEXTURE STUDY &bull; 01</span>
              <span className={styles.swatchCaption}>
                Botanical repair &amp; dimensional gloss
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Vertical Scroll Cue */}
      <div
        ref={scrollCueRef}
        className={`wrap ${styles.scrollCueWrap}`}
        aria-hidden="true"
      >
        <a href="#services" className={styles.scrollCue} tabIndex={-1}>
          <span className={styles.scrollLine} />
          <span className="mono-meta">SCROLL TO EXPLORE</span>
        </a>
      </div>
    </section>
  );
}
