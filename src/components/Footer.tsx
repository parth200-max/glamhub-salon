"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp } from "@phosphor-icons/react";
import { NAV_ITEMS, SALON_INFO } from "@/data/salon";
import styles from "./Footer.module.css";

gsap.registerPlugin(ScrollTrigger);

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = footerRef.current;
    if (!root || !wordmarkRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          wordmarkRef.current,
          { yPercent: 20 },
          {
            yPercent: 0,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top bottom",
              end: "bottom bottom",
              scrub: 0.8,
            },
          }
        );
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className={styles.footer}>
      <div className="wrap">
        <div
          ref={wordmarkRef}
          className={styles.wordmarkBanner}
          aria-hidden="true"
        >
          GlamHub
        </div>

        <div className={styles.top}>
          <div className={styles.brandCol}>
            <span className={styles.brandTitle}>GlamHub Salon</span>
            <p className={styles.tagline}>{SALON_INFO.tagline}</p>
            <a href="#top" className={styles.backToTop}>
              <span>Back to Top</span>
              <ArrowUp size={15} aria-hidden="true" />
            </a>
          </div>

          <div className={styles.linkGroup}>
            <h3 className={`mono-meta ${styles.groupTitle}`}>EXPLORE</h3>
            <ul className={styles.linkList}>
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={styles.link}>
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#book" className={styles.link}>
                  Book Appointment
                </a>
              </li>
            </ul>
          </div>

          <div className={styles.linkGroup}>
            <h3 className={`mono-meta ${styles.groupTitle}`}>CONNECT</h3>
            <ul className={styles.linkList}>
              <li>
                <a
                  href={SALON_INFO.links.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={SALON_INFO.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  Instagram ({SALON_INFO.links.instagramHandle})
                </a>
              </li>
              <li>
                <a
                  href={SALON_INFO.links.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  Google Maps Directions
                </a>
              </li>
              <li>
                <a href={SALON_INFO.phone.href} className={styles.link}>
                  {SALON_INFO.phone.display}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.metaLine}>
            {SALON_INFO.publicBusinessName} &bull; {SALON_INFO.area}
          </p>
          <p className={styles.metaLine}>
            Consultation-based pricing &bull; Concept showcase
          </p>
        </div>
      </div>
    </footer>
  );
}
