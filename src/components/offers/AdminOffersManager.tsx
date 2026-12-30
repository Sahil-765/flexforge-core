import { useEffect, useMemo, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  ArrowDown,
  ArrowUp,
  Calendar,
  Clock,
  Eye,
  Loader2,
  Pencil,
  Plus,
  Power,
  Search,
  Sparkles,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import type { Offer, OfferStatus } from "@/lib/offers/offer-schema";
import {
  formatIstDateTime,
  formatOfferRewardLabel,
  getOfferStatus,
  sortOffersByPriorityAndExpiry,
  utcToIstInputValue,
} from "@/lib/offers/offer-utils";
import {
  deleteOffer,
  getAllOffers,
  toggleOfferStatus,
  updateOffer,
} from "@/lib/offers/offer-server";
import { OfferCard } from "./OfferCard";
import { OfferForm } from "./OfferForm";

const STATUS_BADGE_MAP: Record<OfferStatus, { label: string; className: string }> = {
  active: {
    label: "Active",
    className: "bg-emerald-500/10 text-emerald-400 border-emerald-500/25",
  },
  upcoming: {
    label: "Upcoming",
    className: "bg-sky-500/10 text-sky-400 border-sky-500/25",
  },
  expired: {
    label: "Expired",
    className: "bg-rose-500/10 text-rose-400 border-rose-500/25",
  },
  disabled: {
    label: "Disabled",
    className: "bg-amber-500/10 text-amber-400 border-amber-500/25",
  },
};

export type AdminOffersManagerProps = {
  refreshSignal?: number;
};

export function AdminOffersManager({ refreshSignal = 0 }: AdminOffersManagerProps) {
  const queryClient = useQueryClient();
  const [offers, setOffers] = useState<Offer[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | OfferStatus>("all");

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingOffer, setEditingOffer] = useState<Offer | null>(null);
  const [previewOffer, setPreviewOffer] = useState<Offer | null>(null);
  const [confirmDeleteOffer, setConfirmDeleteOffer] = useState<Offer | null>(null);

  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [updatingPriorityId, setUpdatingPriorityId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const loadOffers = async () => {
    setIsLoading(true);
    try {
      const result = await getAllOffers();
      if (result.ok) {
        setOffers(sortOffersByPriorityAndExpiry(result.offers));
      } else {
        toast.error(result.error || "Failed to load offers.");
      }
    } catch (error) {
      console.error("Failed to fetch admin offers", error);
      toast.error("Failed to fetch offers from server.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadOffers();
  }, [refreshSignal]);

  const stats = useMemo(() => {
    const now = new Date();
    let active = 0;
    let upcoming = 0;
    let expired = 0;
    let disabled = 0;

    for (const offer of offers) {
      const status = getOfferStatus(offer, now);
      if (status === "active") active += 1;
      else if (status === "upcoming") upcoming += 1;
      else if (status === "expired") expired += 1;
      else disabled += 1;
    }

    return { total: offers.length, active, upcoming, expired, disabled };
  }, [offers]);

  const filteredOffers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const now = new Date();

    return offers.filter((offer) => {
      const status = getOfferStatus(offer, now);
      const matchesStatus = statusFilter === "all" || status === statusFilter;
      if (!matchesStatus) return false;

      if (!query) return true;
      return (
        offer.title.toLowerCase().includes(query) ||
        offer.description.toLowerCase().includes(query) ||
        offer.category.toLowerCase().includes(query) ||
        (offer.benefit_description ?? "").toLowerCase().includes(query)
      );
    });
  }, [offers, searchQuery, statusFilter]);

  const handleToggleEnabled = async (offer: Offer) => {
    setTogglingId(offer.id);
    try {
      const result = await toggleOfferStatus({
        data: { id: offer.id, is_enabled: !offer.is_enabled },
      });
      if (result.ok && result.offer) {
        setOffers((prev) =>
          sortOffersByPriorityAndExpiry(
            prev.map((item) => (item.id === offer.id ? result.offer! : item)),
          ),
        );
        queryClient.invalidateQueries({ queryKey: ["active-offers"] });
        toast.success(result.offer.is_enabled ? "Offer activated." : "Offer deactivated.");
      } else {
        toast.error(result.ok ? "Failed to update status." : result.error);
      }
    } catch {
      toast.error("Network error updating offer status.");
    } finally {
      setTogglingId(null);
    }
  };

  const handleChangePriority = async (offer: Offer, delta: number) => {
    const nextPriority = Math.max(-9999, Math.min(9999, offer.priority + delta));
    if (nextPriority === offer.priority) return;

    setUpdatingPriorityId(offer.id);
    try {
      const result = await updateOffer({
        data: {
          id: offer.id,
          title: offer.title,
          description: offer.description,
          category: offer.category,
          discount_type: offer.discount_type,
          discount_value: offer.discount_type === "benefit" ? null : offer.discount_value,
          benefit_description: offer.benefit_description,
          start_at: utcToIstInputValue(offer.start_at),
          expires_at: utcToIstInputValue(offer.expires_at),
          priority: nextPriority,
          is_enabled: offer.is_enabled,
        },
      });

      if (result.ok && result.offer) {
        setOffers((prev) =>
          sortOffersByPriorityAndExpiry(
            prev.map((item) => (item.id === offer.id ? result.offer! : item)),
          ),
        );
        queryClient.invalidateQueries({ queryKey: ["active-offers"] });
        toast.success(`Priority updated to ${nextPriority}.`);
      } else {
        toast.error(result.ok ? "Failed to update priority." : result.error);
      }
    } catch {
      toast.error("Failed to update offer priority.");
    } finally {
      setUpdatingPriorityId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!confirmDeleteOffer) return;
    setIsDeleting(true);
    try {
      const result = await deleteOffer({ data: { id: confirmDeleteOffer.id } });
      if (result.ok) {
        setOffers((prev) => prev.filter((item) => item.id !== confirmDeleteOffer.id));
        queryClient.invalidateQueries({ queryKey: ["active-offers"] });
        toast.success(`Deleted offer "${confirmDeleteOffer.title}".`);
        setConfirmDeleteOffer(null);
      } else {
        toast.error(result.error || "Failed to delete offer.");
      }
    } catch {
      toast.error("Network error deleting offer.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Analytics Summary */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Offers", value: stats.total, icon: Tag, color: "text-blue-400" },
          {
            label: "Currently Active",
            value: stats.active,
            icon: Sparkles,
            color: "text-emerald-400",
          },
          {
            label: "Upcoming Scheduled",
            value: stats.upcoming,
            icon: Clock,
            color: "text-sky-400",
          },
          {
            label: "Expired / Disabled",
            value: stats.expired + stats.disabled,
            icon: Calendar,
            color: "text-amber-400",
          },
        ].map((card) => (
          <div
            key={card.label}
            className="glass rounded-xl p-5 border border-border flex items-center justify-between"
          >
            <div>
              <div className="font-display text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                {card.label}
              </div>
              <div className="font-display text-3xl sm:text-4xl mt-1.5 text-foreground">
                {card.value}
              </div>
            </div>
            <div className="h-10 w-10 rounded-lg bg-background/80 border border-border flex items-center justify-center">
              <card.icon className={`h-5 w-5 ${card.color}`} />
            </div>
          </div>
        ))}
      </section>

      {/* Toolbar */}
      <section className="glass rounded-xl p-4 border border-border flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search offers by title, category, or benefit..."
              className="w-full bg-background/50 border border-border rounded-md pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-silver transition-colors placeholder:text-muted-foreground/40"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5 bg-background/60 p-1 border border-border rounded-lg font-display self-start sm:self-auto">
            {(
              [
                { id: "all", label: "All" },
                { id: "active", label: "Active" },
                { id: "upcoming", label: "Upcoming" },
                { id: "expired", label: "Expired" },
                { id: "disabled", label: "Disabled" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className={`px-3 py-1.5 rounded-md text-[10px] tracking-wider uppercase font-medium transition-all ${
                  statusFilter === tab.id
                    ? "bg-foreground text-background font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingOffer(null);
            setIsFormOpen(true);
          }}
          className="btn-primary py-2.5! px-5! text-xs! font-semibold inline-flex items-center gap-1.5 self-start lg:self-auto font-display tracking-widest"
        >
          <Plus className="h-4 w-4" /> Create Offer
        </button>
      </section>

      {/* Offers Table */}
      <section className="glass rounded-xl border border-border overflow-hidden shadow-lg">
        {isLoading && offers.length === 0 ? (
          <div className="py-24 text-center flex flex-col items-center justify-center gap-3">
            <Loader2 className="h-8 w-8 animate-spin text-silver" />
            <p className="text-sm text-muted-foreground font-display tracking-widest uppercase">
              Loading Offers...
            </p>
          </div>
        ) : filteredOffers.length === 0 ? (
          <div className="py-20 text-center flex flex-col items-center justify-center gap-3 px-4">
            <Tag className="h-10 w-10 text-muted-foreground/60" />
            <h3 className="font-display text-lg tracking-wider uppercase text-silver">
              No Offers Found
            </h3>
            <p className="text-xs text-muted-foreground max-w-sm">
              {searchQuery || statusFilter !== "all"
                ? "Try clearing your search or status filter."
                : "Create your first regular or festival promotion to showcase on the website."}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary/15">
                  <th className="px-6 py-4 font-display text-xs tracking-[0.25em] uppercase text-muted-foreground">
                    Offer
                  </th>
                  <th className="px-6 py-4 font-display text-xs tracking-[0.25em] uppercase text-muted-foreground">
                    Discount / Benefit
                  </th>
                  <th className="px-6 py-4 font-display text-xs tracking-[0.25em] uppercase text-muted-foreground">
                    Schedule (IST)
                  </th>
                  <th className="px-6 py-4 font-display text-xs tracking-[0.25em] uppercase text-muted-foreground">
                    Priority
                  </th>
                  <th className="px-6 py-4 font-display text-xs tracking-[0.25em] uppercase text-muted-foreground">
                    Status
                  </th>
                  <th className="px-6 py-4 font-display text-xs tracking-[0.25em] uppercase text-muted-foreground text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {filteredOffers.map((offer) => {
                  const status = getOfferStatus(offer);
                  const statusMeta = STATUS_BADGE_MAP[status];
                  const isFestival = offer.category === "festival";
                  const rewardLabel = formatOfferRewardLabel(offer);

                  return (
                    <tr key={offer.id} className="hover:bg-secondary/15 transition-colors">
                      <td className="px-6 py-4 max-w-xs">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-semibold text-foreground">{offer.title}</span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-display uppercase tracking-wider border ${
                              isFestival
                                ? "bg-amber-500/15 text-amber-300 border-amber-400/35"
                                : "bg-secondary text-silver border-border"
                            }`}
                          >
                            {isFestival ? "Festival" : "Regular"}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                          {offer.description}
                        </p>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-display text-lg text-foreground">{rewardLabel}</div>
                        {offer.discount_type !== "benefit" && offer.benefit_description ? (
                          <div className="text-[11px] text-muted-foreground max-w-[200px] truncate">
                            + {offer.benefit_description}
                          </div>
                        ) : null}
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap text-xs text-muted-foreground space-y-1">
                        <div>
                          <span className="text-foreground/80 font-medium">Start:</span>{" "}
                          {formatIstDateTime(offer.start_at)}
                        </div>
                        <div>
                          <span className="text-foreground/80 font-medium">Expiry:</span>{" "}
                          {formatIstDateTime(offer.expires_at)}
                        </div>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background/50 px-2 py-1">
                          <button
                            type="button"
                            disabled={updatingPriorityId === offer.id}
                            onClick={() => handleChangePriority(offer, -1)}
                            className="p-1 text-muted-foreground hover:text-foreground disabled:opacity-40"
                            title="Decrease priority"
                          >
                            <ArrowDown className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[2ch] text-center font-display text-sm text-foreground tabular-nums">
                            {offer.priority}
                          </span>
                          <button
                            type="button"
                            disabled={updatingPriorityId === offer.id}
                            onClick={() => handleChangePriority(offer, 1)}
                            className="p-1 text-muted-foreground hover:text-foreground disabled:opacity-40"
                            title="Increase priority"
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-display font-semibold uppercase tracking-wider border ${statusMeta.className}`}
                        >
                          {statusMeta.label}
                        </span>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleToggleEnabled(offer)}
                            disabled={togglingId === offer.id}
                            className={`p-2 rounded-md border transition-all ${
                              offer.is_enabled
                                ? "border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10"
                                : "border-border text-muted-foreground hover:text-foreground hover:bg-secondary/40"
                            }`}
                            title={offer.is_enabled ? "Deactivate offer" : "Activate offer"}
                          >
                            {togglingId === offer.id ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <Power className="h-4 w-4" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => setPreviewOffer(offer)}
                            className="p-2 text-muted-foreground hover:text-foreground hover:bg-secondary/40 rounded-md border border-border transition-all"
                            title="Preview public card"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingOffer(offer);
                              setIsFormOpen(true);
                            }}
                            className="p-2 text-muted-foreground hover:text-foreground hover:bg-secondary/40 rounded-md border border-border transition-all"
                            title="Edit offer"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteOffer(offer)}
                            className="p-2 text-muted-foreground hover:text-red-400 hover:bg-red-500/10 rounded-md border border-border hover:border-red-500/20 transition-all"
                            title="Delete offer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Create / Edit Modal */}
      {isFormOpen && (
        <OfferForm
          offer={editingOffer}
          onClose={() => {
            setIsFormOpen(false);
            setEditingOffer(null);
          }}
          onSaved={(savedOffer, isEdit) => {
            setOffers((prev) =>
              sortOffersByPriorityAndExpiry(
                isEdit
                  ? prev.map((item) => (item.id === savedOffer.id ? savedOffer : item))
                  : [savedOffer, ...prev],
              ),
            );
            queryClient.invalidateQueries({ queryKey: ["active-offers"] });
            setIsFormOpen(false);
            setEditingOffer(null);
          }}
        />
      )}

      {/* Preview Modal */}
      {previewOffer && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6 bg-background/85 backdrop-blur-sm"
          onClick={() => setPreviewOffer(null)}
        >
          <div
            className="glass w-full max-w-lg rounded-xl border border-border shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="border-b border-border/80 px-6 py-4 flex items-center justify-between bg-secondary/15">
              <div>
                <h3 className="font-display text-base tracking-wider uppercase text-foreground">
                  Website Offer Preview
                </h3>
                <p className="text-[11px] text-muted-foreground">
                  Status: {STATUS_BADGE_MAP[getOfferStatus(previewOffer)].label} · Priority{" "}
                  {previewOffer.priority}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewOffer(null)}
                className="p-1.5 text-muted-foreground hover:text-foreground border border-border/60 hover:bg-secondary/40 rounded-md transition-colors"
                aria-label="Close preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-6">
              <OfferCard offer={previewOffer} isPreview />
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      {confirmDeleteOffer && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-background/85 backdrop-blur-sm"
          onClick={() => !isDeleting && setConfirmDeleteOffer(null)}
        >
          <div
            className="glass w-full max-w-md rounded-xl border border-border shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="border-b border-border/80 px-6 py-4 bg-secondary/15">
              <h3 className="font-display text-lg tracking-wider uppercase text-foreground">
                Delete Offer
              </h3>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Are you sure you want to permanently delete{" "}
                <span className="text-foreground font-semibold">"{confirmDeleteOffer.title}"</span>?
                Existing customer enquiries will be preserved with their offer reference cleared.
              </p>
              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  disabled={isDeleting}
                  onClick={() => setConfirmDeleteOffer(null)}
                  className="btn-outline py-2! px-4! text-xs! font-display tracking-widest"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={isDeleting}
                  onClick={handleConfirmDelete}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-md bg-red-500 text-white hover:bg-red-600 text-xs font-display tracking-widest uppercase transition-colors disabled:opacity-60"
                >
                  {isDeleting ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" /> Deleting...
                    </>
                  ) : (
                    <>
                      <Trash2 className="h-3.5 w-3.5" /> Delete Offer
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
