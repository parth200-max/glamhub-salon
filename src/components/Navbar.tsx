"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { List, X, ArrowUpRight } from "@phosphor-icons/react";
import { NAV_ITEMS, SALON_INFO } from "@/data/salon";
import styles from "./Navbar.module.css";

gsap.registerPlugin(ScrollTrigger);

interface NavbarProps {
  onBookClick: () => void;
}

export function Navbar({ onBookClick }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [compressed, setCompressed] = useState(false);
  const [isOverDarkHero, setIsOverDarkHero] = useState(true);
  const [activeHref, setActiveHref] = useState<string>("");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const progressLineRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setCompressed(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const heroEl = document.getElementById("top");
      if (heroEl) {
        ScrollTrigger.create({
          trigger: heroEl,
          start: "bottom 90px",
          onEnter: () => setIsOverDarkHero(false),
          onLeaveBack: () => {
            setIsOverDarkHero(true);
            setActiveHref("");
          },
        });
      }

      // Active-section indicator for nav items
      NAV_ITEMS.forEach((item) => {
        const targetEl = document.querySelector(item.href);
        if (!targetEl) return;
        ScrollTrigger.create({
          trigger: targetEl,
          start: "top 40%",
          end: "bottom 40%",
          onEnter: () => setActiveHref(item.href),
          onEnterBack: () => setActiveHref(item.href),
        });
      });

      if (!progressLineRef.current) return;
      if (prefersReduced) {
        gsap.set(progressLineRef.current, { scaleX: 0 });
        return;
      }

      gsap.fromTo(
        progressLineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.2,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  const handleMobileBook = () => {
    setMenuOpen(false);
    onBookClick();
  };

  return (
    <header
      className={`${styles.header} ${compressed ? styles.headerCompressed : ""}`}
      data-theme={isOverDarkHero ? "dark" : "light"}
    >
      <span
        ref={progressLineRef}
        className={styles.scrollProgress}
        aria-hidden="true"
      />

      <div className={`wrap ${styles.innerWrap}`}>
        <div
          className={`${styles.bar} ${
            isOverDarkHero ? styles.barDark : styles.barLight
          } ${compressed ? styles.barCompressed : ""}`}
        >
          <a
            href="#top"
            className={styles.brand}
            aria-label={`${SALON_INFO.name} home`}
          >
            <span className={styles.wordmark}>GlamHub</span>
          </a>

          <nav className={styles.desktopNav} aria-label="Primary navigation">
            <ul className={styles.navList}>
              {NAV_ITEMS.map((item) => {
                const isCurrent = activeHref === item.href;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      aria-current={isCurrent ? "location" : undefined}
                      className={`${styles.navLink} ${
                        isCurrent ? styles.navLinkActive : ""
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className={styles.actions}>
            <a
              href="#book"
              onClick={(e) => {
                e.preventDefault();
                onBookClick();
              }}
              className={`btn ${styles.desktopCta} ${
                isOverDarkHero ? styles.ctaOnDark : styles.ctaOnLight
              }`}
            >
              Book Appointment
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              className={`${styles.menuButton} ${
                isOverDarkHero ? styles.menuButtonDark : ""
              }`}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={
                menuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? (
                <X size={20} weight="regular" aria-hidden="true" />
              ) : (
                <List size={20} weight="regular" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-nav-drawer"
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className={styles.mobileDrawer}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            <div className={`wrap ${styles.mobileDrawerInner}`}>
              <nav aria-label="Mobile navigation">
                <ul className={styles.mobileNavList}>
                  {NAV_ITEMS.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        className={styles.mobileNavLink}
                        onClick={handleLinkClick}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className={styles.mobileFooter}>
                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ width: "100%" }}
                  onClick={handleMobileBook}
                >
                  Book Appointment
                </button>

                <div className={styles.mobileMeta}>
                  <p className="mono-meta">{SALON_INFO.area}</p>
                  <p className={styles.mobileMetaLine}>
                    {SALON_INFO.hours.summary}
                  </p>
                  <a
                    href={SALON_INFO.links.googleMaps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.mobileDirections}
                  >
                    Get Directions
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
