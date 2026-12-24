"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  MapPin,
  Clock,
  Phone,
  ArrowUpRight,
  InstagramLogo,
  WhatsappLogo,
  Copy,
  Check,
} from "@phosphor-icons/react";
import { SALON_INFO } from "@/data/salon";
import styles from "./ContactSection.module.css";

gsap.registerPlugin(ScrollTrigger);

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [addressCopied, setAddressCopied] = useState(false);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-visit-header]",
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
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

        gsap.fromTo(
          "[data-visit-row]",
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: "[data-visit-ledger]",
              start: "top 82%",
              once: true,
            },
          }
        );

        gsap.fromTo(
          "[data-visit-rule]",
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.75,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: "[data-visit-ledger]",
              start: "top 82%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(SALON_INFO.address.full);
      setAddressCopied(true);
      window.setTimeout(() => setAddressCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      id="visit"
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="visit-heading"
    >
      <div className="wrap">
        <div className={styles.grid}>
          <div className={styles.headerCol}>
            <p className={`mono-meta ${styles.eyebrow}`} data-visit-header>
              07 / VISIT THE SALON
            </p>
            <h2
              id="visit-heading"
              className="section-heading"
              data-visit-header
            >
              Visit us in <em className={styles.italicAccent}>GTB Nagar</em>
            </h2>
            <p className="lead-copy" data-visit-header>
              Find {SALON_INFO.publicBusinessName} in Sardar Nagar 4, Sion,
              Mumbai. Call or message on WhatsApp to confirm availability.
            </p>
            <div className={styles.primaryActions} data-visit-header>
              <a
                href={SALON_INFO.links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Get Directions
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a
                href={SALON_INFO.links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <WhatsappLogo size={18} aria-hidden="true" />
                WhatsApp Salon
              </a>
            </div>
          </div>

          <div className={styles.detailsCol} data-visit-ledger>
            <div className={styles.detailItem} data-visit-row>
              <span className={styles.rowRule} data-visit-rule aria-hidden="true" />
              <div className={styles.detailLabel}>
                <MapPin size={18} aria-hidden="true" />
                <span className="mono-meta">ADDRESS</span>
              </div>
              <div className={styles.addressWrap}>
                <address className={styles.address}>
                  <span>{SALON_INFO.address.line1}</span>
                  <span>{SALON_INFO.address.line2}</span>
                  <span>
                    {SALON_INFO.address.city}, {SALON_INFO.address.state}{" "}
                    {SALON_INFO.address.postalCode}
                  </span>
                </address>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className={styles.copyBtn}
                  aria-label="Copy salon address"
                >
                  {addressCopied ? (
                    <>
                      <Check size={15} weight="bold" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy size={15} aria-hidden="true" />
                      Copy Address
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className={styles.detailItem} data-visit-row>
              <span className={styles.rowRule} data-visit-rule aria-hidden="true" />
              <div className={styles.detailLabel}>
                <Clock size={18} aria-hidden="true" />
                <span className="mono-meta">HOURS</span>
              </div>
              <div className={styles.detailText}>
                <p className={styles.detailPrimary}>
                  {SALON_INFO.hours.days}: {SALON_INFO.hours.time}
                </p>
                <p className={styles.detailSecondary}>
                  {SALON_INFO.hours.holidayNote}
                </p>
              </div>
            </div>

            <div className={styles.detailItem} data-visit-row>
              <span className={styles.rowRule} data-visit-rule aria-hidden="true" />
              <div className={styles.detailLabel}>
                <Phone size={18} aria-hidden="true" />
                <span className="mono-meta">PHONE &amp; SOCIAL</span>
              </div>
              <div className={styles.contactLinks}>
                <a href={SALON_INFO.phone.href} className={styles.contactLink}>
                  {SALON_INFO.phone.display}
                </a>
                <a
                  href={SALON_INFO.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactLink}
                >
                  <InstagramLogo size={18} aria-hidden="true" />
                  <span>{SALON_INFO.links.instagramHandle}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
