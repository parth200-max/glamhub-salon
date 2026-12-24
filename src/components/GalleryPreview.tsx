"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, X } from "@phosphor-icons/react";
import { EDITORIAL_ASSETS, type EditorialAssetId } from "@/data/media";
import styles from "./GalleryPreview.module.css";

gsap.registerPlugin(ScrollTrigger);

interface GalleryPreviewProps {
  onSelectService: (serviceId: string) => void;
}

interface LookbookItem {
  id: string;
  badge: string;
  title: string;
  categoryLabel: string;
  stylingNotes: string;
  serviceId: string;
  assetId: EditorialAssetId;
  variant: "tall" | "wide";
}

const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: "look-01",
    badge: "LOOK 01",
    title: "Nails & hand care",
    categoryLabel: "Manicure & Nail Services",
    stylingNotes:
      "Warm terracotta and ivory tonal linework over clean, softly rounded natural nails. Paired with cuticle grooming and hand hydration.",
    serviceId: "manicure",
    assetId: "GH-05",
    variant: "tall",
  },
  {
    id: "look-02",
    badge: "LOOK 02",
    title: "Occasion makeup",
    categoryLabel: "Makeup & Bridal Enquiries",
    stylingNotes:
      "Softly diffused bronze-espresso eye definition balanced with warm skin finish and understated lip tone for evening lighting.",
    serviceId: "occasion-makeup",
    assetId: "GH-06",
    variant: "tall",
  },
  {
    id: "look-03",
    badge: "LOOK 03",
    title: "Dimensional colour",
    categoryLabel: "Hair Colour & Balayage",
    stylingNotes:
      "Hand-painted caramel ribbons melted through deep espresso waves for seamless grow-out and natural light reflection.",
    serviceId: "balayage",
    assetId: "GH-03",
    variant: "wide",
  },
  {
    id: "look-04",
    badge: "LOOK 04",
    title: "Signature wave & cut styling",
    categoryLabel: "Haircuts & Styling",
    stylingNotes:
      "Consultation-led layering and soft wave finishing tailored to natural movement and effortless daily upkeep.",
    serviceId: "haircut-women",
    assetId: "GH-01",
    variant: "wide",
  },
];

export function GalleryPreview({ onSelectService }: GalleryPreviewProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const leftTallColRef = useRef<HTMLButtonElement>(null);
  const stackColRef = useRef<HTMLDivElement>(null);
  const ribbonRef = useRef<HTMLDivElement>(null);
  const [activeLook, setActiveLook] = useState<LookbookItem | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-lookbook-frame]",
          { clipPath: "inset(100% 0% 0% 0%)", opacity: 0.9 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 1.0,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "clipPath,opacity",
            scrollTrigger: {
              trigger: "[data-lookbook-grid]",
              start: "top 82%",
              once: true,
            },
          }
        );

        gsap.fromTo(
          "[data-lookbook-card]",
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: "[data-lookbook-grid]",
              start: "top 82%",
              once: true,
            },
          }
        );

        if (ribbonRef.current) {
          gsap.fromTo(
            ribbonRef.current,
            { scale: 0.98, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.65,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: ribbonRef.current,
                start: "top 88%",
                once: true,
              },
            }
          );
        }
      });

      // Differential column parallax on desktop
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        if (leftTallColRef.current) {
          gsap.fromTo(
            leftTallColRef.current,
            { yPercent: 4 },
            {
              yPercent: -4,
              ease: "none",
              scrollTrigger: {
                trigger: "[data-lookbook-grid]",
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
              },
            }
          );
        }

        if (stackColRef.current) {
          gsap.fromTo(
            stackColRef.current,
            { yPercent: -4 },
            {
              yPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger: "[data-lookbook-grid]",
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!activeLook) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveLook(null);
        lastTriggerRef.current?.focus();
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeLook]);

  const tallLooks = LOOKBOOK_ITEMS.filter((item) => item.variant === "tall");
  const wideLooks = LOOKBOOK_ITEMS.filter((item) => item.variant === "wide");

  const openLookModal = (
    item: LookbookItem,
    trigger: HTMLButtonElement
  ) => {
    lastTriggerRef.current = trigger;
    setActiveLook(item);
  };

  const handleBookLook = (serviceId: string) => {
    setActiveLook(null);
    onSelectService(serviceId);
  };

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="gallery-heading"
    >
      <div className="wrap">
        <div className={styles.header}>
          <p className={`mono-meta ${styles.eyebrow}`}>04 / EDITORIAL LOOKBOOK</p>
          <h2 id="gallery-heading" className="section-heading">
            Style <em className={styles.italicAccent}>inspiration</em>
          </h2>
          <p className="lead-copy">
            Editorial direction across custom hair colour, nail art, grooming
            and occasion makeup.
          </p>
        </div>

        {/* 4-Card Balanced Asymmetric Editorial Grid */}
        <div className={styles.lookbookGrid} data-lookbook-grid>
          {tallLooks.map((item, idx) => {
            const asset = EDITORIAL_ASSETS[item.assetId];
            return (
              <button
                key={item.id}
                ref={idx === 0 ? leftTallColRef : undefined}
                type="button"
                data-lookbook-card
                onClick={(e) => openLookModal(item, e.currentTarget)}
                className={styles.cardTall}
                aria-label={`View ${item.badge}: ${item.title}`}
              >
                <div className={styles.frameTall} data-lookbook-frame>
                  <picture className={styles.picture}>
                    <source
                      media="(max-width: 767px)"
                      srcSet={asset.mobile.srcSet}
                      sizes="calc(100vw - 40px)"
                    />
                    <img
                      src={asset.desktop.src}
                      srcSet={asset.desktop.srcSet}
                      sizes="(min-width: 1024px) 420px, 100vw"
                      width={asset.desktop.width}
                      height={asset.desktop.height}
                      alt={asset.alt}
                      loading="lazy"
                      decoding="async"
                      className={styles.image}
                    />
                  </picture>
                  <span className={`mono-meta ${styles.lookBadge}`}>
                    {item.badge}
                  </span>
                  <span className={`mono-meta ${styles.hoverTag}`} aria-hidden="true">
                    VIEW LOOK <span className={styles.hoverArrow}>&#8599;</span>
                  </span>
                </div>
                <div className={styles.cardMeta}>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <span className={`mono-meta ${styles.cardCategory}`}>
                    {item.categoryLabel}
                  </span>
                </div>
              </button>
            );
          })}

          <div ref={stackColRef} className={styles.stackCol}>
            {wideLooks.map((item) => {
              const asset = EDITORIAL_ASSETS[item.assetId];
              return (
                <button
                  key={item.id}
                  type="button"
                  data-lookbook-card
                  onClick={(e) => openLookModal(item, e.currentTarget)}
                  className={styles.cardWide}
                  aria-label={`View ${item.badge}: ${item.title}`}
                >
                  <div className={styles.frameWide} data-lookbook-frame>
                    <picture className={styles.picture}>
                      <source
                        media="(max-width: 767px)"
                        srcSet={asset.mobile.srcSet}
                        sizes="calc(100vw - 40px)"
                      />
                      <img
                        src={asset.desktop.src}
                        srcSet={asset.desktop.srcSet}
                        sizes="(min-width: 1024px) 380px, 100vw"
                        width={asset.desktop.width}
                        height={asset.desktop.height}
                        alt={asset.alt}
                        loading="lazy"
                        decoding="async"
                        className={styles.image}
                      />
                    </picture>
                    <span className={`mono-meta ${styles.lookBadge}`}>
                      {item.badge}
                    </span>
                    <span className={`mono-meta ${styles.hoverTag}`} aria-hidden="true">
                      VIEW LOOK <span className={styles.hoverArrow}>&#8599;</span>
                    </span>
                  </div>
                  <div className={styles.cardMeta}>
                    <h3 className={styles.cardTitle}>{item.title}</h3>
                    <span className={`mono-meta ${styles.cardCategory}`}>
                      {item.categoryLabel}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Consultation Callout Strip */}
        <div ref={ribbonRef} className={styles.consultationRibbon}>
          <div className={styles.ribbonCopy}>
            <div className={styles.ribbonEyebrow}>
              <span className={styles.bronzeDot} aria-hidden="true" />
              <span className="mono-meta">BESPOKE CONSULTATION</span>
            </div>
            <p className="body-copy">
              Looking for a specific finish or colour tone? Start with a
              consultation request and share your preferences.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectService("consultation")}
            className="btn btn-secondary"
          >
            Request a Consultation
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Lookbook Lightbox Modal */}
      <AnimatePresence>
        {activeLook && (
          <motion.div
            key="lookbook-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className={styles.modalBackdrop}
            onClick={() => {
              setActiveLook(null);
              lastTriggerRef.current?.focus();
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="lightbox-title"
              className={styles.modalPanel}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Close lookbook preview"
                onClick={() => {
                  setActiveLook(null);
                  lastTriggerRef.current?.focus();
                }}
                className={styles.modalClose}
              >
                <X size={20} aria-hidden="true" />
              </button>

              <div className={styles.modalGrid}>
                <div className={styles.modalMedia}>
                  <img
                    src={EDITORIAL_ASSETS[activeLook.assetId].desktop.src}
                    alt={EDITORIAL_ASSETS[activeLook.assetId].alt}
                    className={styles.modalImage}
                  />
                </div>

                <div className={styles.modalContent}>
                  <span className={`mono-meta ${styles.eyebrow}`}>
                    {activeLook.badge} &bull; {activeLook.categoryLabel}
                  </span>
                  <h3 id="lightbox-title" className="section-heading">
                    {activeLook.title}
                  </h3>
                  <p className="body-copy">{activeLook.stylingNotes}</p>
                  <div className={styles.modalActions}>
                    <button
                      type="button"
                      onClick={() => handleBookLook(activeLook.serviceId)}
                      className="btn btn-primary"
                    >
                      Book This Look
                      <ArrowRight size={16} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
