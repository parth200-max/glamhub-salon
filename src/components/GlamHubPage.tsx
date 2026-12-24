"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";
import type { ServiceCategoryId } from "@/data/services";
import { SmoothScrollProvider } from "./SmoothScrollProvider";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { SalonIntro } from "./SalonIntro";
import { ServiceCatalogue } from "./ServiceCatalogue";
import { FeaturedEditorial } from "./FeaturedEditorial";
import { GalleryPreview } from "./GalleryPreview";
import { AboutSection } from "./AboutSection";
import { BookingSection } from "./BookingSection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import styles from "./GlamHubPage.module.css";

export function GlamHubPage() {
  const [selectedServiceId, setSelectedServiceId] = useState("");
  const [activeCategory, setActiveCategory] = useState<ServiceCategoryId | "all">(
    "all"
  );
  const [focusTrigger, setFocusTrigger] = useState(0);
  const [showMobileBar, setShowMobileBar] = useState(false);

  const scrollToBooking = useCallback(() => {
    const bookEl = document.getElementById("book");
    if (bookEl) {
      bookEl.scrollIntoView({ behavior: "smooth" });
    }
    setFocusTrigger((prev) => prev + 1);
  }, []);

  const handleSelectService = useCallback(
    (serviceId: string) => {
      setSelectedServiceId(serviceId);
      scrollToBooking();
    },
    [scrollToBooking]
  );

  const handleSelectCategoryFromPillar = useCallback(
    (categoryId: ServiceCategoryId) => {
      setActiveCategory(categoryId);
      const url = new URL(window.location.href);
      url.searchParams.set("category", categoryId);
      window.history.replaceState({}, "", url.toString());

      const servicesEl = document.getElementById("services");
      if (servicesEl) {
        servicesEl.scrollIntoView({ behavior: "smooth" });
      }
    },
    []
  );

  useEffect(() => {
    const updateBarVisibility = () => {
      const heroEl = document.getElementById("top");
      const bookEl = document.getElementById("book");
      if (!heroEl || !bookEl) return;

      const heroRect = heroEl.getBoundingClientRect();
      const bookRect = bookEl.getBoundingClientRect();
      const pastHero = heroRect.bottom < 80;
      const inBooking = bookRect.top < window.innerHeight * 0.85 && bookRect.bottom > 0;

      setShowMobileBar(pastHero && !inBooking);
    };

    updateBarVisibility();
    window.addEventListener("scroll", updateBarVisibility, { passive: true });
    window.addEventListener("resize", updateBarVisibility, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateBarVisibility);
      window.removeEventListener("resize", updateBarVisibility);
    };
  }, []);

  return (
    <SmoothScrollProvider>
      <MotionConfig reducedMotion="user">
        <div className={styles.pageShell}>
        <Navbar onBookClick={scrollToBooking} />

        <main id="main-content" className={styles.main}>
          <Hero onBookClick={scrollToBooking} />
          <SalonIntro />
          <ServiceCatalogue
            selectedServiceId={selectedServiceId}
            onSelectService={handleSelectService}
            activeCategory={activeCategory}
            onChangeCategory={setActiveCategory}
          />
          <FeaturedEditorial
            onSelectService={handleSelectService}
            onSelectCategory={handleSelectCategoryFromPillar}
          />
          <GalleryPreview onSelectService={handleSelectService} />
          <AboutSection onBookClick={scrollToBooking} />
          <BookingSection
            selectedServiceId={selectedServiceId}
            onChangeService={setSelectedServiceId}
            focusTrigger={focusTrigger}
          />
          <ContactSection />
        </main>

        <Footer />

        <AnimatePresence>
          {showMobileBar && (
            <motion.div
              key="mobile-sticky-bar"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className={styles.mobileStickyBar}
              role="region"
              aria-label="Quick booking"
            >
              <div className={`wrap ${styles.mobileStickyInner}`}>
                <span className={styles.mobileStickyLabel}>GlamHub · GTB Nagar</span>
                <button
                  type="button"
                  onClick={scrollToBooking}
                  className="btn btn-primary"
                >
                  Book Appointment
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
    </SmoothScrollProvider>
  );
}
