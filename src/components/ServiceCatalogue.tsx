"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Check,
  ArrowRight,
  MagnifyingGlass,
  X,
  CaretDown,
} from "@phosphor-icons/react";
import { EDITORIAL_ASSETS } from "@/data/media";
import {
  SERVICE_CATEGORIES,
  SERVICES,
  type ServiceCategoryId,
} from "@/data/services";
import { revealImageWithClip } from "@/lib/motion";
import { EditorialPicture } from "./EditorialPicture";
import styles from "./ServiceCatalogue.module.css";

gsap.registerPlugin(ScrollTrigger);

interface ServiceCatalogueProps {
  selectedServiceId: string;
  onSelectService: (serviceId: string) => void;
  activeCategory: ServiceCategoryId | "all";
  onChangeCategory: (category: ServiceCategoryId | "all") => void;
}

const DEFAULT_SUITABILITY: Record<ServiceCategoryId, string> = {
  "haircuts-styling": "All hair textures, lengths, and daily styling routines.",
  "hair-colour": "Virgin or previously coloured hair following strand assessment.",
  "hair-treatments": "Frizzy, dry, or humidity-reactive hair seeking manageability.",
  "nail-services": "Natural nails looking for shaping, clean finish, or polish.",
  "skin-facial": "Normal, combination, or sun-exposed skin types.",
  "makeup-bridal": "Daytime events, evening occasions, and custom finishes.",
  grooming: "Men and women seeking clean maintenance and shape.",
  "manicure-pedicure": "Hands and feet needing cuticle care, exfoliation, and polish.",
};

const DEFAULT_PREP_TIP: Record<ServiceCategoryId, string> = {
  "haircuts-styling": "Bring reference silhouettes; hair is assessed dry and damp.",
  "hair-colour": "Arrive with unwashed hair from the previous day if possible.",
  "hair-treatments": "Consultation confirms formula choice before application.",
  "nail-services": "Let us know if you need existing polish or gel removed first.",
  "skin-facial": "Avoid harsh exfoliants 24 hours prior to your visit.",
  "makeup-bridal": "Share outfit palette and lighting details during consultation.",
  grooming: "Share your preferred maintenance interval with your stylist.",
  "manicure-pedicure": "Open-toe footwear is recommended after pedicure polish.",
};

export function ServiceCatalogue({
  selectedServiceId,
  onSelectService,
  activeCategory,
  onChangeCategory,
}: ServiceCatalogueProps) {
  const [searchInput, setSearchInput] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [viewMode, setViewMode] = useState<"editorial" | "compact">("editorial");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const searchInputId = useId();
  const menuListRef = useRef<HTMLDivElement>(null);
  const hasInitialAnimatedRef = useRef(false);

  // Read initial ?category= from URL cleanly on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category");
    if (
      cat &&
      SERVICE_CATEGORIES.some((c) => c.id === (cat as ServiceCategoryId))
    ) {
      onChangeCategory(cat as ServiceCategoryId);
    }
  }, [onChangeCategory]);

  // Debounce search input (120ms)
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedQuery(searchInput.trim().toLowerCase());
    }, 120);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  const handleCategoryChange = (next: ServiceCategoryId | "all") => {
    onChangeCategory(next);
    const url = new URL(window.location.href);
    if (next === "all") {
      url.searchParams.delete("category");
    } else {
      url.searchParams.set("category", next);
    }
    window.history.replaceState({}, "", url.toString());
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: SERVICES.length };
    for (const cat of SERVICE_CATEGORIES) {
      counts[cat.id] = SERVICES.filter((s) => s.categoryId === cat.id).length;
    }
    return counts;
  }, []);

  const filteredServices = useMemo(() => {
    return SERVICES.filter((service) => {
      const matchesCategory =
        activeCategory === "all" || service.categoryId === activeCategory;
      if (!matchesCategory) return false;
      if (!debouncedQuery) return true;
      return (
        service.name.toLowerCase().includes(debouncedQuery) ||
        service.category.toLowerCase().includes(debouncedQuery) ||
        service.description.toLowerCase().includes(debouncedQuery)
      );
    });
  }, [activeCategory, debouncedQuery]);

  const groupedCategories = useMemo(() => {
    return SERVICE_CATEGORIES.map((category) => ({
      category,
      items: filteredServices.filter((s) => s.categoryId === category.id),
    })).filter((group) => group.items.length > 0);
  }, [filteredServices]);

  // Initial viewport-triggered reveals (headings, category masks, row batch)
  // Avoids replaying the entire catalogue on every filter/search change.
  useEffect(() => {
    const root = menuListRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      hasInitialAnimatedRef.current = true;
      return;
    }

    if (hasInitialAnimatedRef.current) {
      const raf = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
      return () => window.cancelAnimationFrame(raf);
    }

    hasInitialAnimatedRef.current = true;

    const ctx = gsap.context(() => {
      const headings = gsap.utils.toArray<HTMLElement>(
        "[data-catalogue-heading]"
      );
      headings.forEach((heading) => {
        gsap.fromTo(
          heading,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: heading,
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      const thumbs = gsap.utils.toArray<HTMLElement>("[data-catalogue-thumb]");
      thumbs.forEach((thumb) => {
        revealImageWithClip(thumb, {
          trigger: thumb,
          start: "top 86%",
          duration: 0.95,
          scaleFrom: 1.05,
        });
      });

      const rows = gsap.utils.toArray<HTMLElement>("[data-catalogue-row]");
      if (rows.length > 0) {
        gsap.set(rows, { opacity: 0, y: 18 });
        ScrollTrigger.batch(rows, {
          start: "top 90%",
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.5,
              stagger: 0.06,
              ease: "power3.out",
              clearProps: "transform,opacity",
            });
          },
        });
      }

      ScrollTrigger.refresh();
    }, menuListRef);

    return () => ctx.revert();
  }, [activeCategory, debouncedQuery, viewMode]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 280);
    return () => window.clearTimeout(timer);
  }, [expandedIds]);

  const toggleDetails = (serviceId: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [serviceId]: !prev[serviceId],
    }));
  };

  const allExpanded =
    filteredServices.length > 0 &&
    filteredServices.every((s) => Boolean(expandedIds[s.id]));

  const handleToggleAllDetails = () => {
    if (allExpanded) {
      setExpandedIds({});
      return;
    }
    const next: Record<string, boolean> = {};
    filteredServices.forEach((s) => {
      next[s.id] = true;
    });
    setExpandedIds(next);
  };

  const resetFilters = () => {
    handleCategoryChange("all");
    setSearchInput("");
    setDebouncedQuery("");
  };

  const formattedCount = String(filteredServices.length).padStart(2, "0");

  return (
    <section
      id="services"
      className={styles.section}
      aria-labelledby="services-heading"
    >
      <div className="wrap">
        <div className={styles.header}>
          <div className={styles.headerText}>
            <p className={`mono-meta ${styles.eyebrow}`}>02 / CURATED MENU</p>
            <h2 id="services-heading" className="section-heading">
              Digital <em className={styles.italicAccent}>service catalogue</em>
            </h2>
            <p className="lead-copy">
              Explore tailored services across eight categories—personalised to
              your hair texture, skin type, and desired finish.
            </p>
          </div>
          <p className={`mono-meta ${styles.pricingNote}`}>
            Consultation-based pricing &bull; Shared prior to service
          </p>
        </div>

        <div className={styles.controlsBar}>
          <div className={styles.searchWrap}>
            <label htmlFor={searchInputId} className="sr-only">
              Search services by name
            </label>
            <div className={styles.searchField}>
              <MagnifyingGlass
                size={18}
                weight="regular"
                className={styles.searchIcon}
                aria-hidden="true"
              />
              <input
                id={searchInputId}
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape" && searchInput) {
                    setSearchInput("");
                    setDebouncedQuery("");
                  }
                }}
                placeholder="Search by service name…"
                autoComplete="off"
                className={styles.searchInput}
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchInput("");
                    setDebouncedQuery("");
                  }}
                  aria-label="Clear service search"
                  className={styles.clearSearchBtn}
                >
                  <X size={16} weight="bold" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div className={styles.controlsRight}>
            <div
              className={styles.viewToggle}
              role="group"
              aria-label="Catalogue view mode"
            >
              <button
                type="button"
                aria-pressed={viewMode === "editorial"}
                onClick={() => setViewMode("editorial")}
                className={`${styles.viewBtn} ${
                  viewMode === "editorial" ? styles.viewBtnActive : ""
                }`}
              >
                Editorial Feed
              </button>
              <button
                type="button"
                aria-pressed={viewMode === "compact"}
                onClick={() => setViewMode("compact")}
                className={`${styles.viewBtn} ${
                  viewMode === "compact" ? styles.viewBtnActive : ""
                }`}
              >
                Compact Matrix
              </button>
            </div>

            {viewMode === "editorial" && filteredServices.length > 0 && (
              <button
                type="button"
                onClick={handleToggleAllDetails}
                className={styles.expandAllBtn}
              >
                {allExpanded ? "Collapse all" : "Expand all"}
              </button>
            )}

            <p className={`mono-meta ${styles.resultCount}`} role="status" aria-live="polite">
              {formattedCount}{" "}
              {filteredServices.length === 1 ? "SERVICE SHOWN" : "SERVICES SHOWN"}
            </p>
          </div>
        </div>

        {/* Category Filter Strip with Animated Active Pill */}
        <div className={styles.filterStripWrap}>
          <div
            className={styles.filterGroup}
            role="group"
            aria-label="Filter services by category"
          >
            <button
              type="button"
              onClick={() => handleCategoryChange("all")}
              aria-pressed={activeCategory === "all"}
              className={`${styles.filterButton} ${
                activeCategory === "all" ? styles.filterButtonActive : ""
              }`}
            >
              {activeCategory === "all" && (
                <motion.span
                  layoutId="catalogue-active-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className={styles.activePillBg}
                  aria-hidden="true"
                />
              )}
              <span className={styles.filterLabel}>
                All Categories{" "}
                <span className={styles.filterCount}>({categoryCounts.all})</span>
              </span>
            </button>

            {SERVICE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => handleCategoryChange(category.id)}
                  aria-pressed={isActive}
                  className={`${styles.filterButton} ${
                    isActive ? styles.filterButtonActive : ""
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="catalogue-active-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className={styles.activePillBg}
                      aria-hidden="true"
                    />
                  )}
                  <span className={styles.filterLabel}>
                    {category.name}{" "}
                    <span className={styles.filterCount}>
                      ({categoryCounts[category.id]})
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div ref={menuListRef}>
          {groupedCategories.length === 0 ? (
            <div className={styles.emptyState} role="status">
              <h3 className="sub-heading">No matching services found</h3>
              <p className="body-copy">
                No services matched &ldquo;{searchInput.trim()}&rdquo;
                {activeCategory !== "all"
                  ? ` in ${
                      SERVICE_CATEGORIES.find((c) => c.id === activeCategory)?.name
                    }`
                  : ""}
                . Clear your filters or request a salon consultation.
              </p>
              <div className={styles.emptyActions}>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="btn btn-secondary"
                >
                  Clear search and filters
                </button>
                <button
                  type="button"
                  onClick={() => onSelectService("consultation")}
                  className="btn btn-primary"
                >
                  Request Consultation
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : viewMode === "compact" ? (
            <div className={styles.compactMatrix}>
              {filteredServices.map((service, idx) => {
                const isSelected = selectedServiceId === service.id;
                return (
                  <div
                    key={service.id}
                    data-catalogue-row
                    className={`${styles.compactCard} ${
                      isSelected ? styles.serviceRowSelected : ""
                    }`}
                  >
                    <div className={styles.compactTop}>
                      <span className={`mono-meta ${styles.rowIndex}`}>
                        {String(idx + 1).padStart(2, "0")} &bull; {service.category}
                      </span>
                      <h3 className={styles.serviceName}>{service.name}</h3>
                      <p className={styles.serviceDesc}>{service.description}</p>
                    </div>
                    <div className={styles.compactFooter}>
                      <span className="mono-meta">
                        {service.audience ?? "Unisex"} &bull; Consultation
                      </span>
                      {service.bookingEligible ? (
                        <button
                          type="button"
                          onClick={() => onSelectService(service.id)}
                          className={`btn ${
                            isSelected ? "btn-accent" : "btn-primary"
                          }`}
                          aria-pressed={isSelected}
                        >
                          {isSelected ? "Selected" : "Book This Service"}
                          <ArrowRight size={15} aria-hidden="true" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onSelectService("consultation")}
                          className="btn btn-secondary"
                        >
                          Enquire
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className={styles.categoriesStack}>
              {groupedCategories.map(({ category, items }) => {
                const categoryAsset = category.image
                  ? EDITORIAL_ASSETS[category.image]
                  : null;

                return (
                  <div
                    key={category.id}
                    id={`category-${category.id}`}
                    className={styles.categoryBlock}
                  >
                    {/* Left Sticky Category Card */}
                    <div
                      className={styles.categoryHeader}
                      data-catalogue-heading
                    >
                      <span className={`mono-meta ${styles.categoryCountTag}`}>
                        {String(items.length).padStart(2, "0")}{" "}
                        {items.length === 1 ? "OFFERING" : "OFFERINGS"}
                      </span>
                      <h3 className="sub-heading">{category.name}</h3>
                      <p className={styles.categorySummary}>{category.summary}</p>
                      {categoryAsset && (
                        <div
                          className={styles.categoryThumb}
                          data-catalogue-thumb
                        >
                          <EditorialPicture
                            asset={categoryAsset}
                            sizesDesktop="320px"
                            sizesMobile="calc(100vw - 40px)"
                            imgClassName={styles.categoryThumbImg}
                          />
                        </div>
                      )}
                    </div>

                    {/* Right Interactive Service Menu */}
                    <ul className={styles.serviceList}>
                      {items.map((service, idx) => {
                        const isSelected = selectedServiceId === service.id;
                        const isExpanded = Boolean(expandedIds[service.id]);
                        const detailsPanelId = `service-details-${service.id}`;
                        const indexLabel = String(idx + 1).padStart(2, "0");

                        return (
                          <li
                            key={service.id}
                            data-catalogue-row
                            className={`${styles.serviceRow} ${
                              isSelected ? styles.serviceRowSelected : ""
                            }`}
                          >
                            <div className={styles.serviceMain}>
                              <div className={styles.serviceInfo}>
                                <div className={styles.serviceTitleRow}>
                                  <span
                                    className={`mono-meta ${styles.rowIndex}`}
                                    aria-hidden="true"
                                  >
                                    {indexLabel}
                                  </span>
                                  <span className={styles.serviceName}>
                                    {service.name}
                                  </span>
                                  {service.audience &&
                                    service.audience !== "Draft" && (
                                      <span className={styles.audienceTag}>
                                        {service.audience}
                                      </span>
                                    )}
                                  <span className={styles.audienceTag}>
                                    Consultation
                                  </span>
                                </div>
                                <p className={styles.serviceDesc}>
                                  {service.description}
                                </p>
                              </div>

                              <div className={styles.serviceActions}>
                                <button
                                  type="button"
                                  onClick={() => toggleDetails(service.id)}
                                  aria-expanded={isExpanded}
                                  aria-controls={detailsPanelId}
                                  className={styles.detailsToggle}
                                >
                                  <span>Service details</span>
                                  <CaretDown
                                    size={15}
                                    weight="bold"
                                    aria-hidden="true"
                                    className={`${styles.detailsCaret} ${
                                      isExpanded ? styles.detailsCaretOpen : ""
                                    }`}
                                  />
                                </button>

                                {service.bookingEligible ? (
                                  <button
                                    type="button"
                                    onClick={() => onSelectService(service.id)}
                                    className={`btn ${
                                      isSelected ? "btn-accent" : "btn-primary"
                                    } ${styles.bookBtn}`}
                                    aria-pressed={isSelected}
                                    aria-label={`Book This Service: ${service.name}`}
                                  >
                                    {isSelected ? (
                                      <>
                                        <Check
                                          size={16}
                                          weight="bold"
                                          aria-hidden="true"
                                        />
                                        Selected
                                      </>
                                    ) : (
                                      <>
                                        Book This Service
                                        <ArrowRight
                                          size={16}
                                          aria-hidden="true"
                                        />
                                      </>
                                    )}
                                  </button>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => onSelectService("consultation")}
                                    className={`btn btn-secondary ${styles.bookBtn}`}
                                  >
                                    Enquire via Consultation
                                  </button>
                                )}
                              </div>
                            </div>

                            {/* Smooth Accordion Drawer */}
                            <div
                              id={detailsPanelId}
                              className={`${styles.accordionWrap} ${
                                isExpanded ? styles.accordionOpen : ""
                              }`}
                              aria-hidden={!isExpanded}
                            >
                              <div className={styles.accordionInner}>
                                <div className={styles.detailsPanel}>
                                  <dl className={styles.detailsMeta}>
                                    <div className={styles.detailsMetaRow}>
                                      <dt>Suitability</dt>
                                      <dd>
                                        {service.suitability ??
                                          DEFAULT_SUITABILITY[service.categoryId]}
                                      </dd>
                                    </div>
                                    <div className={styles.detailsMetaRow}>
                                      <dt>Consultation &amp; Prep</dt>
                                      <dd>
                                        {service.prepTip ??
                                          DEFAULT_PREP_TIP[service.categoryId]}
                                      </dd>
                                    </div>
                                    <div className={styles.detailsMetaRow}>
                                      <dt>Duration</dt>
                                      <dd>
                                        {service.duration ??
                                          "Confirmed during salon consultation"}
                                      </dd>
                                    </div>
                                    <div className={styles.detailsMetaRow}>
                                      <dt>Pricing</dt>
                                      <dd>
                                        Consultation-based &bull; Shared prior to
                                        service
                                      </dd>
                                    </div>
                                  </dl>
                                </div>
                              </div>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
