"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  ArrowCounterClockwise,
  WhatsappLogo,
  Phone,
  Copy,
  Check,
} from "@phosphor-icons/react";
import {
  CONSULTATION_OPTION,
  SERVICE_CATEGORIES,
  SERVICES,
} from "@/data/services";
import { SALON_INFO } from "@/data/salon";
import {
  defaultBookingProvider,
  getTodayKolkataISO,
  resolveServiceName,
  TIME_WINDOWS,
  validateBookingForm,
  type BookingFormValues,
  type BookingSubmissionResult,
  type BookingValidationErrors,
} from "@/lib/booking";
import styles from "./BookingSection.module.css";

gsap.registerPlugin(ScrollTrigger);

interface BookingSectionProps {
  selectedServiceId: string;
  onChangeService: (serviceId: string) => void;
  focusTrigger: number;
}

type BookingStep = "edit" | "review" | "submitted";

export function BookingSection({
  selectedServiceId,
  onChangeService,
  focusTrigger,
}: BookingSectionProps) {
  const [step, setStep] = useState<BookingStep>("edit");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] =
    useState<BookingSubmissionResult | null>(null);
  const [statusBanner, setStatusBanner] = useState<string | null>(null);
  const [highlightSelect, setHighlightSelect] = useState(false);
  const [phoneCopied, setPhoneCopied] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const serviceSelectRef = useRef<HTMLSelectElement>(null);
  const dateInputRef = useRef<HTMLInputElement>(null);
  const timeSelectRef = useRef<HTMLSelectElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const phoneInputRef = useRef<HTMLInputElement>(null);
  const reviewHeadingRef = useRef<HTMLHeadingElement>(null);
  const resultPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-book-reveal]",
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.1,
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

  useEffect(() => {
    if (focusTrigger > 0) {
      setStep("edit");
      setSubmissionResult(null);
      setStatusBanner(null);
      setHighlightSelect(true);
      const timer = window.setTimeout(() => setHighlightSelect(false), 900);
      requestAnimationFrame(() => {
        serviceSelectRef.current?.focus({ preventScroll: true });
      });
      return () => window.clearTimeout(timer);
    }
  }, [focusTrigger]);

  const currentValues: BookingFormValues = {
    serviceId: selectedServiceId,
    preferredDate,
    preferredTime,
    fullName,
    phone,
    notes,
  };

  const selectedServiceLabel = resolveServiceName(selectedServiceId);
  const hasAnyInput = Boolean(
    selectedServiceId ||
      preferredDate ||
      preferredTime ||
      fullName.trim() ||
      phone.trim() ||
      notes.trim()
  );

  const stepProgress =
    step === "edit" ? 0.33 : step === "review" ? 0.67 : 1;

  const focusFirstError = (validationErrors: BookingValidationErrors) => {
    if (validationErrors.serviceId) {
      serviceSelectRef.current?.focus();
    } else if (validationErrors.preferredDate) {
      dateInputRef.current?.focus();
    } else if (validationErrors.preferredTime) {
      timeSelectRef.current?.focus();
    } else if (validationErrors.fullName) {
      nameInputRef.current?.focus();
    } else if (validationErrors.phone) {
      phoneInputRef.current?.focus();
    }
  };

  const handleProceedToReview = (event: React.FormEvent) => {
    event.preventDefault();
    setStatusBanner(null);

    const validationErrors = validateBookingForm(currentValues);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      focusFirstError(validationErrors);
      return;
    }

    setStep("review");
    requestAnimationFrame(() => {
      reviewHeadingRef.current?.focus();
    });
  };

  const handleSubmitRequest = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    try {
      const result = await defaultBookingProvider.submitRequest({
        ...currentValues,
        serviceName: selectedServiceLabel,
        timezone: "Asia/Kolkata",
      });
      setSubmissionResult(result);
      setStep("submitted");
      requestAnimationFrame(() => {
        resultPanelRef.current?.focus();
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEditDetails = () => {
    setStep("edit");
    setStatusBanner(null);
    requestAnimationFrame(() => {
      serviceSelectRef.current?.focus();
    });
  };

  const handleCancelRequest = () => {
    onChangeService("");
    setPreferredDate("");
    setPreferredTime("");
    setFullName("");
    setPhone("");
    setNotes("");
    setErrors({});
    setSubmissionResult(null);
    setStep("edit");
    setStatusBanner("Appointment request cleared. No details were sent.");
    requestAnimationFrame(() => {
      serviceSelectRef.current?.focus();
    });
  };

  const handleBookAnother = () => {
    onChangeService("");
    setPreferredDate("");
    setPreferredTime("");
    setNotes("");
    setErrors({});
    setSubmissionResult(null);
    setStatusBanner(null);
    setStep("edit");
    requestAnimationFrame(() => {
      serviceSelectRef.current?.focus();
    });
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(SALON_INFO.phone.display);
      setPhoneCopied(true);
      window.setTimeout(() => setPhoneCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const errorCount = Object.keys(errors).length;

  return (
    <section
      id="book"
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="book-heading"
    >
      <div className="wrap">
        <div className={styles.grid}>
          {/* Left Column */}
          <div className={styles.infoColumn} data-book-reveal>
            <p className={`mono-meta ${styles.eyebrow}`}>06 / RESERVATIONS</p>
            <h2 id="book-heading" className="section-heading">
              Request an <em className={styles.italicAccent}>appointment</em>
            </h2>
            <p className="lead-copy">
              Select a service, choose your preferred date and time window, and
              review your request before submitting.
            </p>

            <p className={styles.policyLine}>
              Requests are confirmed directly by our GTB Nagar desk via WhatsApp
              or call.
            </p>

            <div className={styles.directHelp}>
              <p className="mono-meta">DIRECT DESK CONTACT</p>
              <div className={styles.directLinks}>
                <a
                  href={SALON_INFO.links.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <WhatsappLogo size={18} aria-hidden="true" />
                  WhatsApp Salon
                </a>
                <a href={SALON_INFO.phone.href} className="btn btn-secondary">
                  <Phone size={17} aria-hidden="true" />
                  Call {SALON_INFO.phone.display}
                </a>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className={styles.copyBtn}
                  aria-label="Copy salon phone number"
                >
                  {phoneCopied ? (
                    <>
                      <Check size={15} weight="bold" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy size={15} aria-hidden="true" />
                      Copy Number
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className={styles.expectBox}>
              <p className="mono-meta">WHAT TO EXPECT</p>
              <ol className={styles.expectList}>
                <li>
                  <span className="mono-meta">01</span>
                  <span>Share your preferred service and time window</span>
                </li>
                <li>
                  <span className="mono-meta">02</span>
                  <span>Our GTB Nagar desk confirms via WhatsApp or call</span>
                </li>
                <li>
                  <span className="mono-meta">03</span>
                  <span>Consultation and pricing agreed before treatment</span>
                </li>
              </ol>
            </div>
          </div>

          {/* Right Column: 3-Step Animated Card */}
          <div className={styles.formColumn} data-book-reveal>
            <div className={styles.stepHeader}>
              <ol className={styles.stepIndicator} aria-label="Booking steps">
                <li
                  className={`${styles.stepItem} ${
                    step === "edit" ? styles.stepItemActive : ""
                  }`}
                  aria-current={step === "edit" ? "step" : undefined}
                >
                  <span className={styles.stepNumber}>01</span>
                  <span>Details</span>
                </li>
                <li
                  className={`${styles.stepItem} ${
                    step === "review" ? styles.stepItemActive : ""
                  }`}
                  aria-current={step === "review" ? "step" : undefined}
                >
                  <span className={styles.stepNumber}>02</span>
                  <span>Review</span>
                </li>
                <li
                  className={`${styles.stepItem} ${
                    step === "submitted" ? styles.stepItemActive : ""
                  }`}
                  aria-current={step === "submitted" ? "step" : undefined}
                >
                  <span className={styles.stepNumber}>03</span>
                  <span>Status</span>
                </li>
              </ol>

              <div className={styles.progressTrack} aria-hidden="true">
                <motion.div
                  className={styles.progressFill}
                  animate={{ scaleX: stepProgress }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
            </div>

            {statusBanner && (
              <div
                className={styles.statusBanner}
                role="status"
                aria-live="polite"
              >
                {statusBanner}
              </div>
            )}

            <AnimatePresence mode="wait" initial={false}>
              {step === "edit" && (
                <motion.form
                  key="booking-step-edit"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  onSubmit={handleProceedToReview}
                  noValidate
                  className={styles.form}
                  aria-label="Appointment request form"
                >
                  {errorCount > 0 && (
                    <div className={styles.errorSummary} role="alert">
                      Please fix the {errorCount}{" "}
                      {errorCount === 1 ? "field" : "fields"} highlighted below
                      before reviewing your request.
                    </div>
                  )}

                  <div className={styles.field}>
                    <label htmlFor="booking-service" className={styles.label}>
                      Selected service
                    </label>
                    <select
                      ref={serviceSelectRef}
                      id="booking-service"
                      name="serviceId"
                      autoComplete="off"
                      value={selectedServiceId}
                      onChange={(e) => {
                        onChangeService(e.target.value);
                        if (errors.serviceId) {
                          setErrors((prev) => ({
                            ...prev,
                            serviceId: undefined,
                          }));
                        }
                      }}
                      aria-invalid={Boolean(errors.serviceId)}
                      aria-describedby={
                        errors.serviceId ? "booking-service-error" : undefined
                      }
                      className={`${styles.input} ${
                        highlightSelect ? styles.inputPulse : ""
                      }`}
                    >
                      <option value="">Choose a service</option>
                      {SERVICE_CATEGORIES.map((category) => {
                        const eligibleServices = SERVICES.filter(
                          (s) =>
                            s.categoryId === category.id && s.bookingEligible
                        );
                        if (eligibleServices.length === 0) return null;
                        return (
                          <optgroup key={category.id} label={category.name}>
                            {eligibleServices.map((service) => (
                              <option key={service.id} value={service.id}>
                                {service.name}
                              </option>
                            ))}
                          </optgroup>
                        );
                      })}
                      <optgroup label="Consultation">
                        <option value={CONSULTATION_OPTION.id}>
                          {CONSULTATION_OPTION.name}
                        </option>
                      </optgroup>
                    </select>
                    {errors.serviceId && (
                      <p id="booking-service-error" className={styles.error}>
                        {errors.serviceId}
                      </p>
                    )}
                  </div>

                  <div className={styles.rowTwo}>
                    <div className={styles.field}>
                      <label htmlFor="booking-date" className={styles.label}>
                        Preferred date
                      </label>
                      <input
                        ref={dateInputRef}
                        id="booking-date"
                        name="preferredDate"
                        type="date"
                        autoComplete="off"
                        min={getTodayKolkataISO()}
                        value={preferredDate}
                        onChange={(e) => {
                          setPreferredDate(e.target.value);
                          if (errors.preferredDate) {
                            setErrors((prev) => ({
                              ...prev,
                              preferredDate: undefined,
                            }));
                          }
                        }}
                        aria-invalid={Boolean(errors.preferredDate)}
                        aria-describedby={
                          errors.preferredDate
                            ? "booking-date-error"
                            : undefined
                        }
                        className={styles.input}
                      />
                      {errors.preferredDate && (
                        <p id="booking-date-error" className={styles.error}>
                          {errors.preferredDate}
                        </p>
                      )}
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="booking-time" className={styles.label}>
                        Preferred time (IST)
                      </label>
                      <select
                        ref={timeSelectRef}
                        id="booking-time"
                        name="preferredTime"
                        autoComplete="off"
                        value={preferredTime}
                        onChange={(e) => {
                          setPreferredTime(e.target.value);
                          if (errors.preferredTime) {
                            setErrors((prev) => ({
                              ...prev,
                              preferredTime: undefined,
                            }));
                          }
                        }}
                        aria-invalid={Boolean(errors.preferredTime)}
                        aria-describedby={
                          errors.preferredTime
                            ? "booking-time-error"
                            : undefined
                        }
                        className={styles.input}
                      >
                        <option value="">Select a time window</option>
                        {TIME_WINDOWS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                      {errors.preferredTime && (
                        <p id="booking-time-error" className={styles.error}>
                          {errors.preferredTime}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className={styles.rowTwo}>
                    <div className={styles.field}>
                      <label htmlFor="booking-name" className={styles.label}>
                        Full name
                      </label>
                      <input
                        ref={nameInputRef}
                        id="booking-name"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        enterKeyHint="next"
                        placeholder="e.g. Asha Rao…"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) {
                            setErrors((prev) => ({
                              ...prev,
                              fullName: undefined,
                            }));
                          }
                        }}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={
                          errors.fullName ? "booking-name-error" : undefined
                        }
                        className={styles.input}
                      />
                      {errors.fullName && (
                        <p id="booking-name-error" className={styles.error}>
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="booking-phone" className={styles.label}>
                        Phone number
                      </label>
                      <input
                        ref={phoneInputRef}
                        id="booking-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        enterKeyHint="next"
                        placeholder="+91 98XXX XXXXX…"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) {
                            setErrors((prev) => ({
                              ...prev,
                              phone: undefined,
                            }));
                          }
                        }}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={
                          errors.phone ? "booking-phone-error" : undefined
                        }
                        className={styles.input}
                      />
                      {errors.phone && (
                        <p id="booking-phone-error" className={styles.error}>
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="booking-notes" className={styles.label}>
                      Optional notes
                    </label>
                    <textarea
                      id="booking-notes"
                      name="notes"
                      rows={3}
                      autoComplete="off"
                      enterKeyHint="done"
                      placeholder="Hair length, colour goals or scheduling preferences…"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className={styles.textarea}
                    />
                  </div>

                  <div className={styles.submitRow}>
                    <div className={styles.primaryGroup}>
                      <button type="submit" className="btn btn-primary">
                        Review Request
                        <ArrowRight size={16} aria-hidden="true" />
                      </button>
                      {hasAnyInput && (
                        <button
                          type="button"
                          onClick={handleCancelRequest}
                          className="btn btn-secondary"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                    <p className={`mono-meta ${styles.submitHint}`}>
                      {SALON_INFO.policies.pricingNote}
                    </p>
                  </div>
                </motion.form>
              )}

              {step === "review" && (
                <motion.div
                  key="booking-step-review"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className={styles.reviewPanel}
                >
                  <h3
                    ref={reviewHeadingRef}
                    tabIndex={-1}
                    className="sub-heading"
                  >
                    Review your appointment request
                  </h3>
                  <p className="body-copy">
                    Confirm your details below. Submitting creates a request
                    preview only—no slot is confirmed without salon
                    confirmation.
                  </p>

                  <dl className={styles.summaryList}>
                    <div className={styles.summaryRow}>
                      <dt>Service</dt>
                      <dd>{selectedServiceLabel}</dd>
                    </div>
                    <div className={styles.summaryRow}>
                      <dt>Preferred Date</dt>
                      <dd>{preferredDate}</dd>
                    </div>
                    <div className={styles.summaryRow}>
                      <dt>Preferred Time (IST)</dt>
                      <dd>{preferredTime}</dd>
                    </div>
                    <div className={styles.summaryRow}>
                      <dt>Full Name</dt>
                      <dd>{fullName.trim()}</dd>
                    </div>
                    <div className={styles.summaryRow}>
                      <dt>Phone Number</dt>
                      <dd>{phone.trim()}</dd>
                    </div>
                    {notes.trim() && (
                      <div className={styles.summaryRow}>
                        <dt>Optional Notes</dt>
                        <dd>{notes.trim()}</dd>
                      </div>
                    )}
                  </dl>

                  <div className={styles.reviewActions}>
                    <button
                      type="button"
                      onClick={handleEditDetails}
                      className="btn btn-secondary"
                    >
                      <ArrowLeft size={16} aria-hidden="true" />
                      Edit Details
                    </button>
                    <button
                      type="button"
                      onClick={handleCancelRequest}
                      className="btn btn-secondary"
                    >
                      Cancel Request
                    </button>
                    <button
                      type="button"
                      onClick={handleSubmitRequest}
                      disabled={isSubmitting}
                      className="btn btn-primary"
                    >
                      {isSubmitting ? "Submitting…" : "Submit Request"}
                      <ArrowRight size={16} aria-hidden="true" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === "submitted" && submissionResult && (
                <motion.div
                  key="booking-step-submitted"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  ref={resultPanelRef}
                  tabIndex={-1}
                  className={styles.resultPanel}
                  role="status"
                  aria-live="polite"
                >
                  <div className={styles.resultHeader}>
                    <CheckCircle
                      size={28}
                      weight="regular"
                      className={styles.resultIcon}
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="sub-heading">
                        {submissionResult.headline}
                      </h3>
                      <p className={`mono-meta ${styles.referenceId}`}>
                        REF: {submissionResult.referenceId}
                      </p>
                    </div>
                  </div>

                  <p className="body-copy">{submissionResult.detail}</p>

                  <dl className={styles.summaryList}>
                    <div className={styles.summaryRow}>
                      <dt>Service</dt>
                      <dd>{selectedServiceLabel}</dd>
                    </div>
                    <div className={styles.summaryRow}>
                      <dt>Preferred Date</dt>
                      <dd>{preferredDate}</dd>
                    </div>
                    <div className={styles.summaryRow}>
                      <dt>Preferred Time (IST)</dt>
                      <dd>{preferredTime}</dd>
                    </div>
                    <div className={styles.summaryRow}>
                      <dt>Full Name</dt>
                      <dd>{fullName.trim()}</dd>
                    </div>
                    <div className={styles.summaryRow}>
                      <dt>Phone Number</dt>
                      <dd>{phone.trim()}</dd>
                    </div>
                    {notes.trim() && (
                      <div className={styles.summaryRow}>
                        <dt>Optional Notes</dt>
                        <dd>{notes.trim()}</dd>
                      </div>
                    )}
                  </dl>

                  {submissionResult.mode === "whatsapp_ready" &&
                    submissionResult.whatsappUrl && (
                      <div className={styles.whatsappPreview}>
                        <p className={styles.whatsappPreviewLabel}>
                          Prefilled WhatsApp message ready:
                        </p>
                        <pre className={styles.whatsappMessage}>
                          {submissionResult.whatsappMessage}
                        </pre>
                      </div>
                    )}

                  <div className={styles.resultActions}>
                    <button
                      type="button"
                      onClick={handleEditDetails}
                      className="btn btn-secondary"
                    >
                      <ArrowCounterClockwise size={16} aria-hidden="true" />
                      Edit Request
                    </button>
                    <button
                      type="button"
                      onClick={handleBookAnother}
                      className="btn btn-secondary"
                    >
                      Book Another Request
                    </button>
                    <a
                      href={
                        submissionResult.whatsappUrl ??
                        SALON_INFO.links.whatsapp
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      <WhatsappLogo size={18} aria-hidden="true" />
                      Send via WhatsApp
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
