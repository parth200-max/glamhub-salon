"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EDITORIAL_ASSETS } from "@/data/media";
import styles from "./SalonIntro.module.css";

gsap.registerPlugin(ScrollTrigger);

export function SalonIntro() {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaContainerRef = useRef<HTMLElement>(null);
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

        gsap.fromTo(
          "[data-intro-reveal]",
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: root,
              start: "top 80%",
              once: true,
            },
          }
        );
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
          <p className={`mono-meta ${styles.eyebrow}`} data-intro-reveal>
            01 / THE STUDIO PHILOSOPHY
          </p>

          <h2 id="intro-heading" className={styles.headline} data-intro-reveal>
            Hair, beauty and nails{" "}
            <em className={styles.italicAccent}>in GTB Nagar.</em>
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

          <div className={styles.metricStrip} data-intro-reveal>
            <span className="mono-meta">UNISEX</span>
            <span className={styles.metricDot} aria-hidden="true" />
            <span className="mono-meta">MON–SUN 10AM–9PM</span>
            <span className={styles.metricDot} aria-hidden="true" />
            <span className="mono-meta">CONSULTATION-FIRST</span>
          </div>
        </div>

        {/* Right 5 Columns: Clean Rounded-XL Editorial Frame + Below Caption */}
        <div className={styles.mediaCol}>
          <figure ref={mediaContainerRef} className={styles.figure}>
            <div className={styles.imageFrame}>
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
