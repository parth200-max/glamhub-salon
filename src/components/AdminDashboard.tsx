"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  SignOut,
  Plus,
  Check,
  Eye,
  EyeSlash,
  PencilSimple,
  UploadSimple,
  ArrowLeft,
} from "@phosphor-icons/react";
import {
  SERVICE_CATEGORIES,
  SERVICES,
  type ServiceCategory,
  type ServiceItem,
} from "@/data/services";
import { EDITORIAL_ASSETS, type EditorialAssetId } from "@/data/media";
import type {
  AppointmentRequestStatus,
  DemoAppointmentRequest,
} from "@/data/admin-demo";
import styles from "./AdminDashboard.module.css";

interface AdminDashboardProps {
  initialAuthenticated: boolean;
  mode: "production" | "demo";
  isProductionAuthConfigured: boolean;
}

type AdminTab = "requests" | "catalogue";

interface ManagedService extends ServiceItem {
  published: boolean;
  customImageUrl?: string;
}

interface ManagedCategory extends Omit<ServiceCategory, "id" | "draftStatus"> {
  id: string;
  draftStatus: "draft" | "confirmed";
}

const STATUS_LABELS: Record<AppointmentRequestStatus, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  completed: "Completed",
  cancelled: "Cancelled",
};

export function AdminDashboard({
  initialAuthenticated,
  mode,
  isProductionAuthConfigured,
}: AdminDashboardProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>("requests");
  const [statusFeedback, setStatusFeedback] = useState<string | null>(null);

  // Appointment requests state (loaded only after server-side auth)
  const [requests, setRequests] = useState<DemoAppointmentRequest[]>([]);
  const [requestsLoading, setRequestsLoading] = useState(false);
  const [filterDate, setFilterDate] = useState("");
  const [filterServiceId, setFilterServiceId] = useState("all");

  // Service categories & services state
  const [categories, setCategories] = useState<ManagedCategory[]>(() =>
    SERVICE_CATEGORIES.map((c) => ({ ...c }))
  );
  const [newCategoryName, setNewCategoryName] = useState("");
  const [newCategorySummary, setNewCategorySummary] = useState("");

  const [services, setServices] = useState<ManagedService[]>(() =>
    SERVICES.map((s) => ({
      ...s,
      published: s.bookingEligible,
    }))
  );
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [draftDescription, setDraftDescription] = useState("");

  const loadRequests = useCallback(async () => {
    setRequestsLoading(true);
    try {
      const res = await fetch("/api/admin/requests", { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        setRequests([]);
        return;
      }
      if (res.ok) {
        const data = (await res.json()) as {
          requests?: DemoAppointmentRequest[];
        };
        setRequests(data.requests ?? []);
      }
    } finally {
      setRequestsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (authenticated) {
      loadRequests();
    }
  }, [authenticated, loadRequests]);

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    setAuthError(null);
    setAuthLoading(true);

    try {
      const res = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          isProductionAuthConfigured ? { password } : { demo: true }
        ),
      });

      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setAuthError(data.error ?? "Unable to sign in.");
        return;
      }

      setPassword("");
      setAuthenticated(true);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/session", { method: "DELETE" });
    setAuthenticated(false);
    setRequests([]);
    setStatusFeedback(null);
  };

  const handleUpdateRequestStatus = async (
    id: string,
    nextStatus: AppointmentRequestStatus
  ) => {
    const res = await fetch("/api/admin/requests", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: nextStatus }),
    });

    if (res.status === 401) {
      setAuthenticated(false);
      return;
    }

    if (res.ok) {
      setRequests((prev) =>
        prev.map((req) =>
          req.id === id ? { ...req, status: nextStatus } : req
        )
      );
      setStatusFeedback(
        `Updated request ${id} to ${STATUS_LABELS[nextStatus]}.`
      );
    }
  };

  const filteredRequests = useMemo(() => {
    return requests.filter((req) => {
      if (filterDate && req.preferredDate !== filterDate) return false;
      if (filterServiceId !== "all" && req.serviceId !== filterServiceId) {
        return false;
      }
      return true;
    });
  }, [requests, filterDate, filterServiceId]);

  const handleAddCategory = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = newCategoryName.trim();
    if (!trimmed) return;

    const slug = trimmed
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    if (!slug || categories.some((c) => c.id === slug)) {
      setStatusFeedback("Category already exists or name is invalid.");
      return;
    }

    setCategories((prev) => [
      ...prev,
      {
        id: slug,
        name: trimmed,
        summary:
          newCategorySummary.trim() ||
          "New salon service category awaiting menu details.",
        image: null,
        draftStatus: "draft",
      },
    ]);
    setNewCategoryName("");
    setNewCategorySummary("");
    setStatusFeedback(`Added category "${trimmed}".`);
  };

  const handleToggleCategoryStatus = (id: string) => {
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === id
          ? {
              ...cat,
              draftStatus: cat.draftStatus === "draft" ? "confirmed" : "draft",
            }
          : cat
      )
    );
    setStatusFeedback("Updated category confirmation status.");
  };

  const handleTogglePublish = (serviceId: string) => {
    setServices((prev) =>
      prev.map((srv) => {
        if (srv.id !== serviceId) return srv;
        const nextPublished = !srv.published;
        setStatusFeedback(
          `${srv.name} is now ${nextPublished ? "published" : "hidden"}.`
        );
        return { ...srv, published: nextPublished };
      })
    );
  };

  const startEditDescription = (service: ManagedService) => {
    setEditingServiceId(service.id);
    setDraftDescription(service.description);
  };

  const saveDescription = (serviceId: string) => {
    const trimmed = draftDescription.trim();
    if (!trimmed) return;
    setServices((prev) =>
      prev.map((srv) =>
        srv.id === serviceId ? { ...srv, description: trimmed } : srv
      )
    );
    setEditingServiceId(null);
    setStatusFeedback("Saved service description.");
  };

  const handleImageUpload = (
    serviceId: string,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const previewUrl = URL.createObjectURL(file);
    setServices((prev) =>
      prev.map((srv) =>
        srv.id === serviceId ? { ...srv, customImageUrl: previewUrl } : srv
      )
    );
    setStatusFeedback(
      `Loaded approved image preview "${file.name}" for local demo.`
    );
  };

  const handleAssignEditorialAsset = (
    serviceId: string,
    assetId: EditorialAssetId
  ) => {
    setServices((prev) =>
      prev.map((srv) =>
        srv.id === serviceId
          ? { ...srv, image: assetId, customImageUrl: undefined }
          : srv
      )
    );
    setStatusFeedback(`Assigned editorial image ${assetId}.`);
  };

  if (!authenticated) {
    return (
      <div className={styles.shell}>
        <header className={styles.header}>
          <div className={`wrap ${styles.headerInner}`}>
            <span className={styles.brand}>GlamHub Management</span>
            <Link href="/" className="btn btn-secondary">
              <ArrowLeft size={16} aria-hidden="true" />
              Back to Website
            </Link>
          </div>
        </header>

        <main className={`wrap ${styles.authMain}`}>
          <div className={styles.authPanel}>
            <div className={styles.modePill}>
              {mode === "demo" ? "Demo Data Mode" : "Production Auth Mode"}
            </div>
            <h1 className="section-heading">Salon management sign-in</h1>
            <p className="body-copy">
              {mode === "demo"
                ? "No backend database or production credentials are configured. Sign into the local demo session to inspect synthetic appointment requests and manage draft catalogue entries."
                : "Enter the configured salon administrator password to access appointment requests and catalogue management."}
            </p>

            {authError && (
              <div className={styles.errorBox} role="alert">
                {authError}
              </div>
            )}

            <form onSubmit={handleLogin} className={styles.authForm}>
              {isProductionAuthConfigured && (
                <div className={styles.field}>
                  <label htmlFor="admin-password" className={styles.label}>
                    Administrator password
                  </label>
                  <input
                    id="admin-password"
                    type="password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className={styles.input}
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="btn btn-primary"
              >
                {authLoading
                  ? "Signing in…"
                  : mode === "demo"
                  ? "Enter Demo Dashboard"
                  : "Sign In"}
              </button>
            </form>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <div className={`wrap ${styles.headerInner}`}>
          <div className={styles.brandGroup}>
            <span className={styles.brand}>GlamHub Management</span>
            <span className={styles.modePill}>
              {mode === "demo" ? "Demo Data Mode" : "Authenticated"}
            </span>
          </div>

          <div className={styles.headerActions}>
            <Link href="/" className="btn btn-secondary">
              <ArrowLeft size={16} aria-hidden="true" />
              Website
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="btn btn-secondary"
            >
              <SignOut size={16} aria-hidden="true" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className={`wrap ${styles.main}`}>
        {mode === "demo" && (
          <div className={styles.demoNotice} role="note">
            <strong>Demo Data Mode:</strong> No backend database is connected.
            Appointment requests shown below are synthetic sample records, and
            catalogue/image edits stay in browser memory. Never store real
            customer records without server-side authentication and a database.
          </div>
        )}

        <div className={styles.topBar}>
          <div
            className={styles.tabGroup}
            role="tablist"
            aria-label="Dashboard sections"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "requests"}
              onClick={() => setActiveTab("requests")}
              className={`${styles.tabButton} ${
                activeTab === "requests" ? styles.tabButtonActive : ""
              }`}
            >
              Appointment Requests ({requests.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "catalogue"}
              onClick={() => setActiveTab("catalogue")}
              className={`${styles.tabButton} ${
                activeTab === "catalogue" ? styles.tabButtonActive : ""
              }`}
            >
              Categories &amp; Services ({services.length})
            </button>
          </div>

          {statusFeedback && (
            <p className={styles.feedback} role="status" aria-live="polite">
              {statusFeedback}
            </p>
          )}
        </div>

        {activeTab === "requests" && (
          <section aria-labelledby="requests-heading" className={styles.panel}>
            <div className={styles.panelHeader}>
              <div>
                <h1 id="requests-heading" className="section-heading">
                  Appointment requests
                </h1>
                <p className="body-copy">
                  Filter incoming requests by preferred date or service and
                  update request status. No public pricing is stored.
                </p>
              </div>
            </div>

            <div className={styles.filters}>
              <div className={styles.field}>
                <label htmlFor="filter-date" className={styles.label}>
                  Filter by date
                </label>
                <input
                  id="filter-date"
                  type="date"
                  value={filterDate}
                  onChange={(e) => setFilterDate(e.target.value)}
                  className={styles.input}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="filter-service" className={styles.label}>
                  Filter by service
                </label>
                <select
                  id="filter-service"
                  value={filterServiceId}
                  onChange={(e) => setFilterServiceId(e.target.value)}
                  className={styles.input}
                >
                  <option value="all">All Services</option>
                  {services.map((srv) => (
                    <option key={srv.id} value={srv.id}>
                      {srv.name}
                    </option>
                  ))}
                </select>
              </div>

              {(filterDate || filterServiceId !== "all") && (
                <button
                  type="button"
                  onClick={() => {
                    setFilterDate("");
                    setFilterServiceId("all");
                  }}
                  className="btn btn-secondary"
                >
                  Reset Filters
                </button>
              )}
            </div>

            {requestsLoading ? (
              <p className="body-copy">Loading appointment requests…</p>
            ) : filteredRequests.length === 0 ? (
              <div className={styles.emptyBox}>
                <p className="body-copy">
                  No appointment requests match the selected date and service.
                </p>
              </div>
            ) : (
              <ul className={styles.requestList}>
                {filteredRequests.map((req) => (
                  <li key={req.id} className={styles.requestRow}>
                    <div className={styles.requestMain}>
                      <div className={styles.requestMetaTop}>
                        <span className={styles.requestId}>{req.id}</span>
                        <span className={styles.requestDate}>
                          {req.preferredDate} · {req.preferredTime}
                        </span>
                      </div>
                      <h2 className="sub-heading">{req.customerName}</h2>
                      <p className={styles.requestDetail}>
                        <strong>Service:</strong> {req.serviceName} ·{" "}
                        <strong>Phone:</strong> {req.phone}
                      </p>
                      {req.notes && (
                        <p className={styles.requestNotes}>{req.notes}</p>
                      )}
                    </div>

                    <div className={styles.requestControls}>
                      <label
                        htmlFor={`status-${req.id}`}
                        className={styles.label}
                      >
                        Status
                      </label>
                      <select
                        id={`status-${req.id}`}
                        value={req.status}
                        onChange={(e) =>
                          handleUpdateRequestStatus(
                            req.id,
                            e.target.value as AppointmentRequestStatus
                          )
                        }
                        className={styles.input}
                      >
                        {(
                          Object.keys(STATUS_LABELS) as AppointmentRequestStatus[]
                        ).map((statusKey) => (
                          <option key={statusKey} value={statusKey}>
                            {STATUS_LABELS[statusKey]}
                          </option>
                        ))}
                      </select>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        {activeTab === "catalogue" && (
          <section aria-labelledby="catalogue-heading" className={styles.panel}>
            <div className={styles.panelHeader}>
              <div>
                <h1 id="catalogue-heading" className="section-heading">
                  Categories &amp; services
                </h1>
                <p className="body-copy">
                  Manage draft categories, edit service descriptions, upload
                  approved service images, and hide or publish services.
                </p>
              </div>
            </div>

            {/* Manage Service Categories */}
            <div className={styles.subSection}>
              <h2 className="sub-heading">Service categories</h2>
              <ul className={styles.categoryList}>
                {categories.map((cat) => (
                  <li key={cat.id} className={styles.categoryRow}>
                    <div>
                      <span className={styles.categoryName}>{cat.name}</span>
                      <p className={styles.categorySummary}>{cat.summary}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleToggleCategoryStatus(cat.id)}
                      className="btn btn-secondary"
                      aria-pressed={cat.draftStatus === "confirmed"}
                    >
                      {cat.draftStatus === "confirmed"
                        ? "Confirmed"
                        : "Draft (Mark Confirmed)"}
                    </button>
                  </li>
                ))}
              </ul>

              <form onSubmit={handleAddCategory} className={styles.addCatForm}>
                <div className={styles.field}>
                  <label htmlFor="new-cat-name" className={styles.label}>
                    New category name
                  </label>
                  <input
                    id="new-cat-name"
                    type="text"
                    value={newCategoryName}
                    onChange={(e) => setNewCategoryName(e.target.value)}
                    placeholder="e.g. Beard & Grooming…"
                    className={styles.input}
                  />
                </div>
                <div className={styles.field}>
                  <label htmlFor="new-cat-summary" className={styles.label}>
                    Category summary
                  </label>
                  <input
                    id="new-cat-summary"
                    type="text"
                    value={newCategorySummary}
                    onChange={(e) => setNewCategorySummary(e.target.value)}
                    placeholder="Short description…"
                    className={styles.input}
                  />
                </div>
                <button type="submit" className="btn btn-primary">
                  <Plus size={16} aria-hidden="true" />
                  Add Category
                </button>
              </form>
            </div>

            {/* Manage Services */}
            <div className={styles.subSection}>
              <h2 className="sub-heading">Services</h2>
              <ul className={styles.serviceAdminList}>
                {services.map((service) => {
                  const isEditing = editingServiceId === service.id;
                  const currentPreview =
                    service.customImageUrl ??
                    (service.image
                      ? EDITORIAL_ASSETS[service.image].desktop.src
                      : null);

                  return (
                    <li key={service.id} className={styles.serviceAdminRow}>
                      <div className={styles.serviceAdminMedia}>
                        {currentPreview ? (
                          <img
                            src={currentPreview}
                            alt={service.name}
                            className={styles.serviceThumb}
                          />
                        ) : (
                          <div className={styles.serviceThumbEmpty}>No image</div>
                        )}
                      </div>

                      <div className={styles.serviceAdminBody}>
                        <div className={styles.serviceAdminTop}>
                          <div>
                            <h3 className={styles.serviceAdminName}>
                              {service.name}
                            </h3>
                            <span className={styles.serviceAdminCat}>
                              {service.category} ·{" "}
                              {service.published ? "Published" : "Hidden"}
                            </span>
                          </div>

                          <div className={styles.serviceAdminActions}>
                            <button
                              type="button"
                              onClick={() => handleTogglePublish(service.id)}
                              aria-pressed={service.published}
                              className="btn btn-secondary"
                            >
                              {service.published ? (
                                <>
                                  <EyeSlash size={16} aria-hidden="true" />
                                  Hide Service
                                </>
                              ) : (
                                <>
                                  <Eye size={16} aria-hidden="true" />
                                  Publish Service
                                </>
                              )}
                            </button>

                            {!isEditing && (
                              <button
                                type="button"
                                onClick={() => startEditDescription(service)}
                                className="btn btn-secondary"
                              >
                                <PencilSimple size={16} aria-hidden="true" />
                                Edit Description
                              </button>
                            )}
                          </div>
                        </div>

                        {isEditing ? (
                          <div className={styles.editBox}>
                            <label
                              htmlFor={`desc-${service.id}`}
                              className={styles.label}
                            >
                              Service description
                            </label>
                            <textarea
                              id={`desc-${service.id}`}
                              rows={3}
                              value={draftDescription}
                              onChange={(e) =>
                                setDraftDescription(e.target.value)
                              }
                              className={styles.textarea}
                            />
                            <div className={styles.editActions}>
                              <button
                                type="button"
                                onClick={() => saveDescription(service.id)}
                                className="btn btn-primary"
                              >
                                <Check size={16} aria-hidden="true" />
                                Save Description
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingServiceId(null)}
                                className="btn btn-secondary"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <p className="body-copy">{service.description}</p>
                        )}

                        <div className={styles.imageControls}>
                          <label className={styles.uploadLabel}>
                            <UploadSimple size={16} aria-hidden="true" />
                            <span>Upload approved image</span>
                            <input
                              type="file"
                              accept="image/webp,image/jpeg,image/png"
                              onChange={(e) =>
                                handleImageUpload(service.id, e)
                              }
                              className="sr-only"
                            />
                          </label>

                          <div className={styles.assetSelectWrap}>
                            <label
                              htmlFor={`asset-${service.id}`}
                              className={styles.assetLabel}
                            >
                              Or assign editorial asset:
                            </label>
                            <select
                              id={`asset-${service.id}`}
                              value={service.image ?? ""}
                              onChange={(e) =>
                                handleAssignEditorialAsset(
                                  service.id,
                                  e.target.value as EditorialAssetId
                                )
                              }
                              className={styles.assetSelect}
                            >
                              {(
                                Object.keys(EDITORIAL_ASSETS) as EditorialAssetId[]
                              ).map((assetId) => (
                                <option key={assetId} value={assetId}>
                                  {assetId} — {EDITORIAL_ASSETS[assetId].title}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
