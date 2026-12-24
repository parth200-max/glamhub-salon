"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SALON_INFO } from "@/data/salon";
import styles from "./AboutSection.module.css";

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
  onBookClick: () => void;
}

export function AboutSection({ onBookClick }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-about-reveal]",
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: root,
              start: "top 82%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="about-heading"
    >
      <div className="wrap">
        <div className={styles.grid}>
          <div className={styles.leadColumn}>
            <p className={`mono-meta ${styles.eyebrow}`} data-about-reveal>
              05 / ABOUT THE STUDIO
            </p>
            <h2
              id="about-heading"
              className="section-heading"
              data-about-reveal
            >
              About <em className={styles.italicAccent}>GlamHub Salon</em>
            </h2>
            <p className="lead-copy" data-about-reveal>
              A neighbourhood unisex salon in {SALON_INFO.area}, focused on
              thoughtful hair colour, restorative treatments and everyday
              grooming.
            </p>
          </div>

          <div className={styles.detailColumn}>
            <p className="body-copy" data-about-reveal>
              {SALON_INFO.publicBusinessName} serves both women and men across
              haircuts, global colour, balayage, highlights, Hair Botox,
              Nanoplastia, facials, D-tan, waxing, manicures, pedicures and
              makeup.
            </p>
            <p className="body-copy" data-about-reveal>
              Every visit is planned around your preferences rather than a
              rushed menu. Pricing is shared directly by the salon so
              recommendations reflect your hair length, condition and chosen
              service.
            </p>

            <dl className={styles.ledger} data-about-reveal>
              <div className={styles.ledgerRow}>
                <dt className="mono-meta">OPENING HOURS</dt>
                <dd>
                  {SALON_INFO.hours.days}, {SALON_INFO.hours.time}
                </dd>
              </div>
              <div className={styles.ledgerRow}>
                <dt className="mono-meta">NEIGHBOURHOOD</dt>
                <dd>{SALON_INFO.area}</dd>
              </div>
              <div className={styles.ledgerRow}>
                <dt className="mono-meta">APPROACH</dt>
                <dd>
                  Personalised texture &amp; undertone consultation before every
                  service
                </dd>
              </div>
            </dl>

            <div className={styles.actions} data-about-reveal>
              <button
                type="button"
                onClick={onBookClick}
                className="btn btn-primary"
              >
                Book Appointment
              </button>
              <a href="#visit" className="btn btn-secondary">
                Visit &amp; Directions
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
