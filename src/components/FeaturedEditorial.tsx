"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "@phosphor-icons/react";
import { EDITORIAL_ASSETS, type EditorialAssetId } from "@/data/media";
import { revealImageWithClip } from "@/lib/motion";
import type { ServiceCategoryId } from "@/data/services";
import styles from "./FeaturedEditorial.module.css";

gsap.registerPlugin(ScrollTrigger);

interface FeaturedEditorialProps {
  onSelectService: (serviceId: string) => void;
  onSelectCategory: (categoryId: ServiceCategoryId) => void;
}

interface PillarChapter {
  index: string;
  title: string;
  description: string;
  serviceId: string;
  ctaLabel: string;
  categoryId: ServiceCategoryId;
  categoryLinkLabel: string;
  assetId: EditorialAssetId;
}

const CHAPTERS: PillarChapter[] = [
  {
    index: "01",
    title: "Custom colour, balayage and highlights",
    description:
      "Whether you are refreshing global colour or adding soft, hand-painted balayage ribbons, every colour service is mixed to suit your undertone and hair condition.",
    serviceId: "balayage",
    ctaLabel: "Request Balayage",
    categoryId: "hair-colour",
    categoryLinkLabel: "View all colour services",
    assetId: "GH-03",
  },
  {
    index: "02",
    title: "Hair Botox and Nanoplastia care",
    description:
      "Deep conditioning and smoothing salon treatments tailored to tame humidity-driven frizz, restore softness and keep daily styling effortless.",
    serviceId: "hair-botox",
    ctaLabel: "Request Hair Botox",
    categoryId: "hair-treatments",
    categoryLinkLabel: "View all treatments",
    assetId: "GH-04",
  },
  {
    index: "03",
    title: "Calm skin care, facials and grooming",
    description:
      "Cleansing facials, D-tan care and hygienic waxing delivered in a quiet, unhurried setting for both women and men.",
    serviceId: "facials",
    ctaLabel: "Request Facial Care",
    categoryId: "skin-facial",
    categoryLinkLabel: "View skin & beauty",
    assetId: "GH-07",
  },
];

export function FeaturedEditorial({
  onSelectService,
  onSelectCategory,
}: FeaturedEditorialProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRailRef = useRef<HTMLSpanElement>(null);
  const stickyViewportRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const prevIndexRef = useRef(0);
  const stickyLayerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const chapters = gsap.utils.toArray<HTMLElement>("[data-pillar-chapter]");
      chapters.forEach((chapter, idx) => {
        ScrollTrigger.create({
          trigger: chapter,
          start: "top 55%",
          end: "bottom 45%",
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
      });

      if (!prefersReduced) {
        gsap.fromTo(
          "[data-pillars-header]",
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: {
              trigger: root,
              start: "top 80%",
              once: true,
            },
          }
        );

        // Animate service number, accent rule, and heading independently per chapter
        chapters.forEach((chapter) => {
          const indexEl = chapter.querySelector("[data-chapter-index]");
          const ruleEl = chapter.querySelector("[data-chapter-rule]");
          const titleEl = chapter.querySelector("[data-chapter-title]");
          const bodyEl = chapter.querySelector("[data-chapter-copy]");

          const chapterTl = gsap.timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: {
              trigger: chapter,
              start: "top 82%",
              once: true,
            },
          });

          if (indexEl) {
            chapterTl.fromTo(
              indexEl,
              { opacity: 0, y: 14 },
              { opacity: 1, y: 0, duration: 0.5, clearProps: "transform,opacity" }
            );
          }
          if (ruleEl) {
            chapterTl.fromTo(
              ruleEl,
              { scaleX: 0 },
              {
                scaleX: 1,
                transformOrigin: "left center",
                duration: 0.55,
                clearProps: "transform",
              },
              "-=0.35"
            );
          }
          if (titleEl) {
            chapterTl.fromTo(
              titleEl,
              { opacity: 0, y: 20 },
              {
                opacity: 1,
                y: 0,
                duration: 0.7,
                clearProps: "transform,opacity",
              },
              "-=0.4"
            );
          }
          if (bodyEl) {
            chapterTl.fromTo(
              bodyEl,
              { opacity: 0, y: 16 },
              {
                opacity: 1,
                y: 0,
                duration: 0.65,
                clearProps: "transform,opacity",
              },
              "-=0.45"
            );
          }
        });

        const mm = gsap.matchMedia();

        // Desktop: vertical progress track + subtle scroll-linked image scale
        mm.add("(min-width: 1024px)", () => {
          if (progressRailRef.current) {
            gsap.fromTo(
              progressRailRef.current,
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: "[data-chapters-col]",
                  start: "top 60%",
                  end: "bottom 60%",
                  scrub: 0.5,
                },
              }
            );
          }

          if (stickyViewportRef.current) {
            gsap.fromTo(
              stickyViewportRef.current,
              { scale: 1 },
              {
                scale: 1.03,
                ease: "none",
                scrollTrigger: {
                  trigger: "[data-chapters-col]",
                  start: "top 60%",
                  end: "bottom 60%",
                  scrub: 0.8,
                },
              }
            );
          }
        });

        // Mobile: stacked layout with soft clip-path reveal per image
        mm.add("(max-width: 1023px)", () => {
          const mobileFrames = gsap.utils.toArray<HTMLElement>(
            "[data-mobile-pillar-media]"
          );
          mobileFrames.forEach((frame) => {
            revealImageWithClip(frame, {
              trigger: frame,
              start: "top 86%",
              duration: 0.95,
              scaleFrom: 1.05,
            });
          });
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Smooth clip-path wipe + scale(1.08 -> 1) reveal on active sticky visual change
  useEffect(() => {
    const prev = prevIndexRef.current;
    prevIndexRef.current = activeIndex;
    if (prev === activeIndex) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const activeLayer = stickyLayerRefs.current[activeIndex];
    if (!activeLayer || prefersReduced) return;

    const img = activeLayer.querySelector("img");
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.fromTo(
      activeLayer,
      { clipPath: "inset(100% 0% 0% 0%)", zIndex: 3 },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 0.65 }
    );
    if (img) {
      tl.fromTo(img, { scale: 1.06 }, { scale: 1, duration: 0.85 }, 0);
    }

    return () => {
      tl.kill();
    };
  }, [activeIndex]);

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="featured-heading"
    >
      <div className="wrap">
        <div className={styles.sectionIntro} data-pillars-header>
          <p className={`mono-meta ${styles.eyebrow}`}>03 / SIGNATURE PILLARS</p>
          <h2 id="featured-heading" className="section-heading">
            Signature <em className={styles.italicAccent}>salon focus</em>
          </h2>
          <p className="lead-copy">
            Dedicated hair colour, restorative treatments and skin care designed
            around your hair condition and comfort.
          </p>
        </div>

        <div className={styles.editorialGrid}>
          {/* Left Sticky Visual Viewport (Desktop) */}
          <div className={styles.stickyCol}>
            <div ref={stickyViewportRef} className={styles.stickyViewport}>
              <div className={styles.counterBadge} aria-live="polite">
                <span className="mono-meta">
                  {String(activeIndex + 1).padStart(2, "0")} / 03
                </span>
              </div>

              {CHAPTERS.map((chapter, idx) => {
                const asset = EDITORIAL_ASSETS[chapter.assetId];
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={chapter.index}
                    ref={(el) => {
                      stickyLayerRefs.current[idx] = el;
                    }}
                    className={`${styles.visualLayer} ${
                      isActive ? styles.visualLayerActive : ""
                    }`}
                    aria-hidden={!isActive}
                  >
                    <picture className={styles.visualPicture}>
                      <source
                        media="(max-width: 767px)"
                        srcSet={asset.mobile.srcSet}
                        sizes="100vw"
                      />
                      <img
                        src={asset.desktop.src}
                        srcSet={asset.desktop.srcSet}
                        sizes="460px"
                        width={asset.desktop.width}
                        height={asset.desktop.height}
                        alt={asset.alt}
                        loading="lazy"
                        decoding="async"
                        className={styles.visualImage}
                      />
                    </picture>
                  </div>
                );
              })}

              <span className={styles.innerHairline} aria-hidden="true" />
            </div>
          </div>

          {/* Right 3 Scroll-Triggered Editorial Chapters */}
          <div className={styles.chaptersCol} data-chapters-col>
            <div className={styles.verticalProgressTrack} aria-hidden="true">
              <span
                ref={progressRailRef}
                className={styles.verticalProgressFill}
              />
            </div>
            {CHAPTERS.map((chapter, idx) => {
              const asset = EDITORIAL_ASSETS[chapter.assetId];
              const isActive = idx === activeIndex;

              return (
                <article
                  key={chapter.index}
                  data-pillar-chapter
                  className={`${styles.chapter} ${
                    isActive ? styles.chapterActive : styles.chapterInactive
                  }`}
                >
                  {/* Mobile Inline Visual (shown below 1024px) */}
                  <div
                    className={styles.mobileMedia}
                    data-mobile-pillar-media
                  >
                    <picture className={styles.visualPicture}>
                      <source
                        media="(max-width: 767px)"
                        srcSet={asset.mobile.srcSet}
                        sizes="calc(100vw - 40px)"
                      />
                      <img
                        src={asset.desktop.src}
                        srcSet={asset.desktop.srcSet}
                        sizes="100vw"
                        width={asset.desktop.width}
                        height={asset.desktop.height}
                        alt={asset.alt}
                        loading="lazy"
                        decoding="async"
                        className={styles.visualImage}
                      />
                    </picture>
                  </div>

                  <div className={styles.chapterBody}>
                    <div className={styles.chapterMeta}>
                      <span
                        className={`mono-meta ${styles.chapterIndex}`}
                        data-chapter-index
                      >
                        {chapter.index}
                      </span>
                      <span
                        className={styles.accentRule}
                        data-chapter-rule
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className={styles.chapterTitle} data-chapter-title>
                      {chapter.title}
                    </h3>
                    <p className="body-copy" data-chapter-copy>
                      {chapter.description}
                    </p>

                    <div className={styles.chapterActions}>
                      <button
                        type="button"
                        onClick={() => onSelectService(chapter.serviceId)}
                        className={`btn btn-primary ${styles.ctaButton}`}
                      >
                        <span>{chapter.ctaLabel}</span>
                        <ArrowRight
                          size={16}
                          className={styles.ctaArrow}
                          aria-hidden="true"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectCategory(chapter.categoryId)}
                        className={styles.secondaryLink}
                      >
                        {chapter.categoryLinkLabel}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
