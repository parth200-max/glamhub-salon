"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EDITORIAL_ASSETS } from "@/data/media";
import { revealImageWithClip } from "@/lib/motion";
import styles from "./SalonIntro.module.css";

gsap.registerPlugin(ScrollTrigger);

export function SalonIntro() {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaContainerRef = useRef<HTMLElement>(null);
  const imageFrameRef = useRef<HTMLDivElement>(null);
  const hairlineRef = useRef<HTMLSpanElement>(null);
  const haircutAsset = EDITORIAL_ASSETS["GH-02"];

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (hairlineRef.current) {
          gsap.fromTo(
            hairlineRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: {
                trigger: root,
                start: "top 82%",
                once: true,
              },
            }
          );
        }

        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: root,
            start: "top 78%",
            once: true,
          },
        });

        tl.fromTo(
          "[data-intro-eyebrow]",
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, clearProps: "transform,opacity" }
        )
          .fromTo(
            "[data-intro-line]",
            { yPercent: 105 },
            {
              yPercent: 0,
              duration: 0.85,
              stagger: 0.09,
              clearProps: "transform",
            },
            "-=0.45"
          )
          .fromTo(
            "[data-intro-reveal]",
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              stagger: 0.08,
              clearProps: "transform,opacity",
            },
            "-=0.5"
          )
          .fromTo(
            "[data-intro-metric]",
            { y: 12, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              stagger: 0.07,
              clearProps: "transform,opacity",
            },
            "-=0.45"
          );

        revealImageWithClip(imageFrameRef.current, {
          trigger: root,
          start: "top 78%",
          duration: 1.05,
          scaleFrom: 1.06,
        });
      });

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          if (!mediaContainerRef.current) return;
          gsap.fromTo(
            mediaContainerRef.current,
            { yPercent: 6 },
            {
              yPercent: -6,
              ease: "none",
              scrollTrigger: {
                trigger: root,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            }
          );
        }
      );

      mm.add(
        "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        () => {
          if (!mediaContainerRef.current) return;
          gsap.fromTo(
            mediaContainerRef.current,
            { yPercent: 2 },
            {
              yPercent: -2,
              ease: "none",
              scrollTrigger: {
                trigger: root,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="intro-heading"
    >
      <div className="wrap">
        <span
          ref={hairlineRef}
          className={styles.animatedHairline}
          aria-hidden="true"
        />
      </div>

      <div className={`wrap ${styles.grid}`}>
        {/* Left 7 Columns: Editorial Copy & Hairline Specs */}
        <div className={styles.copyCol}>
          <p className={`mono-meta ${styles.eyebrow}`} data-intro-eyebrow>
            01 / THE STUDIO PHILOSOPHY
          </p>

          <h2 id="intro-heading" className={styles.headline}>
            <span className={styles.lineMask}>
              <span className={styles.lineInner} data-intro-line>
                Hair, beauty and nails
              </span>
            </span>
            <span className={styles.lineMask}>
              <span className={styles.lineInner} data-intro-line>
                <em className={styles.italicAccent}>in GTB Nagar.</em>
              </span>
            </span>
          </h2>

          <p className={styles.bodyCopy} data-intro-reveal>
            GlamHub Unisex Salon welcomes women and men for tailored haircuts,
            custom hair colour, restorative treatments, skin care, manicures,
            pedicures and occasion makeup.
          </p>

          <div className={styles.consultationCallout} data-intro-reveal>
            <p className={styles.consultationText}>
              Every appointment begins with a clear conversation around your
              hair texture, routine and preferences—with transparent pricing
              shared before we begin.
            </p>
          </div>

          <div className={styles.metricStrip}>
            <span className="mono-meta" data-intro-metric>
              UNISEX
            </span>
            <span
              className={styles.metricDot}
              data-intro-metric
              aria-hidden="true"
            />
            <span className="mono-meta" data-intro-metric>
              MON–SUN 10AM–9PM
            </span>
            <span
              className={styles.metricDot}
              data-intro-metric
              aria-hidden="true"
            />
            <span className="mono-meta" data-intro-metric>
              CONSULTATION-FIRST
            </span>
          </div>
        </div>

        {/* Right 5 Columns: Clean Rounded-XL Editorial Frame + Below Caption */}
        <div className={styles.mediaCol}>
          <figure ref={mediaContainerRef} className={styles.figure}>
            <div ref={imageFrameRef} className={styles.imageFrame}>
              <picture className={styles.picture}>
                <source
                  media="(max-width: 767px)"
                  srcSet={haircutAsset.mobile.srcSet}
                  sizes="calc(100vw - 40px)"
                  width={haircutAsset.mobile.width}
                  height={haircutAsset.mobile.height}
                />
                <img
                  src={haircutAsset.desktop.src}
                  srcSet={haircutAsset.desktop.srcSet}
                  sizes="(min-width: 1024px) 440px, 100vw"
                  width={haircutAsset.desktop.width}
                  height={haircutAsset.desktop.height}
                  alt={haircutAsset.alt}
                  loading="lazy"
                  decoding="async"
                  className={styles.image}
                />
              </picture>
            </div>
            <figcaption className={`mono-meta ${styles.caption}`}>
              UNISEX STUDIO &bull; SION / GTB NAGAR
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
