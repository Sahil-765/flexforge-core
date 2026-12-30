import { useRef, useState, type FormEvent, type HTMLAttributes } from "react";
import {
  Phone,
  MapPin,
  Clock,
  ArrowRight,
  MessageCircle,
  Mail,
  Instagram,
  Sparkles,
  Tag,
  X,
  AlertTriangle,
} from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { leadFormSchema } from "@/lib/lead-schema";
import { submitEnquiry } from "@/lib/offers/offer-server";
import type { Offer } from "@/lib/offers/offer-schema";
import { formatOfferRewardLabel } from "@/lib/offers/offer-utils";
import {
  PHONE,
  PHONE_DISPLAY,
  WHATSAPP,
  WHATSAPP_DISPLAY,
  EMAIL,
  INSTAGRAM,
  INSTAGRAM_HANDLE,
  ADDRESS,
} from "@/lib/constants";

const contactPlanOptions = [
  { label: "1 Month (₹3,999)", value: "1-month" },
  { label: "3 Months (₹8,999)", value: "3-months" },
  { label: "6 Months (₹13,999)", value: "6-months" },
  { label: "12 Months (₹21,999)", value: "12-months" },
  { label: "Not sure yet", value: "unsure" },
];

type ContactFormState = {
  full_name: string;
  email: string;
  phone: string;
  message: string;
  preferred_plan: string;
};

type ContactErrors = Partial<Record<keyof ContactFormState | "form", string>>;

function getInitialContactState(): ContactFormState {
  return {
    full_name: "",
    email: "",
    phone: "",
    message: "",
    preferred_plan: "",
  };
}

function getAnalyticsContext() {
  if (typeof window === "undefined") {
    return {
      page_url: "",
      referrer: "",
      utm_source: "",
      utm_medium: "",
      utm_campaign: "",
    };
  }

  const params = new URLSearchParams(window.location.search);
  return {
    page_url: window.location.href,
    referrer: document.referrer,
    utm_source: params.get("utm_source") ?? "",
    utm_medium: params.get("utm_medium") ?? "",
    utm_campaign: params.get("utm_campaign") ?? "",
  };
}

function mapFieldErrors(errors: z.ZodIssue[]) {
  const mapped: ContactErrors = {};

  for (const issue of errors) {
    const field = issue.path[0];
    if (typeof field === "string" && field in getInitialContactState()) {
      mapped[field as keyof ContactFormState] = issue.message;
    }
  }

  return mapped;
}

export type ContactProps = {
  offers?: Offer[];
  selectedOfferId?: string | null;
  onSelectOfferId?: (offerId: string | null) => void;
  onOfferInvalidated?: () => void;
};

export function Contact({
  offers = [],
  selectedOfferId = null,
  onSelectOfferId,
  onOfferInvalidated,
}: ContactProps) {
  const [formState, setFormState] = useState<ContactFormState>(getInitialContactState());
  const [errors, setErrors] = useState<ContactErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [offerAlert, setOfferAlert] = useState<string | null>(null);
  const submissionLockRef = useRef(false);

  const selectedOffer = selectedOfferId
    ? (offers.find((offer) => offer.id === selectedOfferId) ?? null)
    : null;

  const updateField = (field: keyof ContactFormState, value: string) => {
    const nextValue = field === "phone" ? value.replace(/\D/g, "").slice(0, 10) : value;
    setFormState((current) => ({ ...current, [field]: nextValue }));
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  };

  const validateField = (field: "full_name" | "email" | "phone") => {
    const value = formState[field];
    if (!value.trim()) return;
    const result = leadFormSchema.shape[field].safeParse(value);
    setErrors((current) => ({
      ...current,
      [field]: result.success ? undefined : result.error.issues[0]?.message,
    }));
  };

  const submitForm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submissionLockRef.current || isSubmitting) return;

    setErrors({});
    setOfferAlert(null);

    const analytics = getAnalyticsContext();
    const activeOfferId = selectedOfferId ?? undefined;
    const parsed = leadFormSchema.safeParse({
      ...formState,
      offer_id: activeOfferId,
      source: activeOfferId ? "website-offer-claim" : "website-contact-form",
      ...analytics,
      honeypot,
    });

    if (!parsed.success) {
      setErrors(mapFieldErrors(parsed.error.issues));
      toast.error("Please fix the highlighted fields.");
      return;
    }

    submissionLockRef.current = true;
    setIsSubmitting(true);
    try {
      const result = await submitEnquiry({
        data: {
          ...parsed.data,
          offer_id: activeOfferId,
          source: activeOfferId ? "website-offer-claim" : "website-contact-form",
          ...analytics,
          honeypot,
        },
      });

      if (!result.ok) {
        if (result.offerInvalid) {
          const message =
            result.error ??
            "This offer is no longer active or has expired. Please clear it or choose another.";
          setOfferAlert(message);
          onSelectOfferId?.(null);
          onOfferInvalidated?.();
          toast.error(message);
          return;
        }

        if (result.fieldErrors) {
          const mappedErrors: ContactErrors = {};
          for (const [field, messages] of Object.entries(result.fieldErrors)) {
            if (field in getInitialContactState() && messages?.[0]) {
              mappedErrors[field as keyof ContactFormState] = messages[0];
            }
          }
          setErrors(mappedErrors);
        }
        throw new Error(result.error ?? "Unable to submit your enquiry right now.");
      }

      toast.success(
        selectedOffer
          ? `Thanks! Your enquiry for "${selectedOffer.title}" has been sent.`
          : "Thanks. Your enquiry has been sent.",
      );
      setFormState(getInitialContactState());
      setHoneypot("");
      setOfferAlert(null);
      onSelectOfferId?.(null);
    } catch (error) {
      console.error(error);
      toast.error(
        error instanceof Error ? error.message : "Something went wrong. Please try again.",
      );
    } finally {
      submissionLockRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-28 bg-secondary/20 border-t border-border">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-2 gap-12">
        <div>
          <div className="reveal section-label mb-6">Get in Touch</div>
          <h2 className="reveal font-display text-5xl sm:text-6xl uppercase leading-[0.95]">
            Visit us. <br />
            <span className="text-metal">Train with us.</span>
          </h2>
          <p className="reveal mt-6 text-muted-foreground max-w-md">
            Drop by the club or send a message — we'll get back the same day with membership details
            and a tour.
          </p>

          <div className="reveal mt-10 space-y-5">
            <a href={`tel:${PHONE}`} className="flex items-start gap-4 group">
              <span className="grid h-11 w-11 place-items-center rounded-md border border-border bg-card group-hover:border-silver transition-colors">
                <Phone className="h-4 w-4" />
              </span>
              <div>
                <div className="font-display text-xs tracking-[0.3em] uppercase text-muted-foreground">
                  Phone
                </div>
                <div className="mt-1 text-foreground">{PHONE_DISPLAY}</div>
              </div>
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-4 group"
            >
              <span className="grid h-11 w-11 place-items-center rounded-md border border-border bg-card group-hover:border-silver transition-colors">
                <MessageCircle className="h-4 w-4" />
              </span>
              <div>
                <div className="font-display text-xs tracking-[0.3em] uppercase text-muted-foreground">
                  WhatsApp
                </div>
                <div className="mt-1 text-foreground">{WHATSAPP_DISPLAY}</div>
              </div>
            </a>
            <a href={`mailto:${EMAIL}`} className="flex items-start gap-4 group">
              <span className="grid h-11 w-11 place-items-center rounded-md border border-border bg-card group-hover:border-silver transition-colors">
                <Mail className="h-4 w-4" />
              </span>
              <div>
                <div className="font-display text-xs tracking-[0.3em] uppercase text-muted-foreground">
                  Email
                </div>
                <div className="mt-1 text-foreground">{EMAIL}</div>
              </div>
            </a>
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-4 group"
            >
              <span className="grid h-11 w-11 place-items-center rounded-md border border-border bg-card group-hover:border-silver transition-colors">
                <Instagram className="h-4 w-4" />
              </span>
              <div>
                <div className="font-display text-xs tracking-[0.3em] uppercase text-muted-foreground">
                  Instagram
                </div>
                <div className="mt-1 text-foreground">{INSTAGRAM_HANDLE}</div>
              </div>
            </a>
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 place-items-center rounded-md border border-border bg-card">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <div className="font-display text-xs tracking-[0.3em] uppercase text-muted-foreground">
                  Address
                </div>
                <div className="mt-1 text-foreground max-w-sm">{ADDRESS}</div>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 place-items-center rounded-md border border-border bg-card">
                <Clock className="h-4 w-4" />
              </span>
              <div>
                <div className="font-display text-xs tracking-[0.3em] uppercase text-muted-foreground">
                  Hours
                </div>
                <div className="mt-1 text-foreground">Mon–Sat 5:30 AM – 12:00 AM</div>
                <div className="mt-1 text-foreground">Sun 10:00 AM – 4:00 PM</div>
              </div>
            </div>
          </div>

          <div className="reveal mt-10 rounded-lg overflow-hidden border border-border">
            <iframe
              title="Muscle Flex Fitness Club location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3772.0130706512186!2d72.8329219!3d19.0191457!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7cf6bb23878c3%3A0x8834319da17b5038!2sMUSCLE%20FLEX%20FITNESS%20CLUB!5e0!3m2!1sen!2sin!4v1798361419491!5m2!1sen!2sin"
              width="100%"
              height="260"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block w-full"
            />
          </div>
        </div>

        <form
          onSubmit={submitForm}
          noValidate
          className="reveal glass rounded-lg p-8 sm:p-10 self-start"
        >
          <div className="font-display text-2xl uppercase tracking-wider">Send a Message</div>
          <p className="mt-2 text-sm text-muted-foreground">
            We’ll respond with membership details and next steps.
          </p>

          <div className="mt-8 space-y-5">
            {offerAlert && (
              <div className="rounded-lg border border-amber-400/40 bg-amber-500/10 p-3.5 text-xs text-amber-200 flex items-start gap-2.5">
                <AlertTriangle className="h-4 w-4 text-amber-300 shrink-0 mt-0.5" />
                <span>{offerAlert}</span>
              </div>
            )}

            {selectedOffer && (
              <div
                className={`rounded-lg border p-4 flex items-start justify-between gap-3 ${
                  selectedOffer.category === "festival"
                    ? "border-amber-400/45 bg-amber-500/10"
                    : "border-silver/35 bg-secondary/40"
                }`}
              >
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 font-display text-[10px] tracking-[0.25em] uppercase text-silver">
                    {selectedOffer.category === "festival" ? (
                      <>
                        <Sparkles className="h-3 w-3 text-amber-300" />
                        <span className="text-amber-300">Claiming Festival Offer</span>
                      </>
                    ) : (
                      <>
                        <Tag className="h-3 w-3" />
                        <span>Claiming Club Offer</span>
                      </>
                    )}
                  </div>
                  <div className="font-display text-lg uppercase tracking-wide text-foreground">
                    {selectedOffer.title}
                  </div>
                  <div
                    className={`text-xs font-medium ${
                      selectedOffer.category === "festival" ? "text-amber-200" : "text-silver"
                    }`}
                  >
                    {formatOfferRewardLabel(selectedOffer)}
                    {selectedOffer.discount_type !== "benefit" && selectedOffer.benefit_description
                      ? ` · ${selectedOffer.benefit_description}`
                      : ""}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setOfferAlert(null);
                    onSelectOfferId?.(null);
                  }}
                  aria-label="Remove selected offer"
                  className="p-1.5 rounded-md border border-border text-muted-foreground hover:text-foreground hover:border-silver transition-colors shrink-0"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            {offers.length > 0 && (
              <div>
                <label
                  htmlFor="offer_id"
                  className="font-display text-xs tracking-[0.3em] uppercase text-muted-foreground"
                >
                  Apply Promotional Offer (Optional)
                </label>
                <select
                  id="offer_id"
                  name="offer_id"
                  value={selectedOfferId ?? ""}
                  onChange={(event) => {
                    setOfferAlert(null);
                    onSelectOfferId?.(event.target.value || null);
                  }}
                  className="mt-2 w-full bg-background/60 border border-border rounded-md px-4 py-3 text-foreground focus:outline-none focus:border-silver transition-colors"
                >
                  <option value="" className="bg-card text-foreground">
                    No promotional offer selected
                  </option>
                  {offers.map((offer) => (
                    <option key={offer.id} value={offer.id} className="bg-card text-foreground">
                      {offer.title} ({formatOfferRewardLabel(offer)})
                    </option>
                  ))}
                </select>
              </div>
            )}

            <Field
              name="full_name"
              label="Full Name"
              value={formState.full_name}
              onChange={(value) => updateField("full_name", value)}
              onBlur={() => validateField("full_name")}
              required
              error={errors.full_name}
              autoComplete="name"
            />
            <Field
              name="email"
              label="Email"
              type="email"
              value={formState.email}
              onChange={(value) => updateField("email", value)}
              onBlur={() => validateField("email")}
              required
              error={errors.email}
              autoComplete="email"
              maxLength={254}
              placeholder="you@example.com"
            />
            <Field
              name="phone"
              label="Mobile Number"
              type="tel"
              inputMode="numeric"
              value={formState.phone}
              onChange={(value) => updateField("phone", value)}
              onBlur={() => validateField("phone")}
              required
              error={errors.phone}
              autoComplete="tel-national"
              maxLength={10}
              placeholder="10-digit mobile number"
            />
            <div>
              <label
                htmlFor="preferred_plan"
                className="font-display text-xs tracking-[0.3em] uppercase text-muted-foreground"
              >
                Preferred Plan
              </label>
              <select
                id="preferred_plan"
                name="preferred_plan"
                value={formState.preferred_plan}
                onChange={(event) =>
                  setFormState((current) => ({ ...current, preferred_plan: event.target.value }))
                }
                className="mt-2 w-full bg-background/60 border border-border rounded-md px-4 py-3 text-foreground focus:outline-none focus:border-silver transition-colors"
              >
                <option value="">Select a plan</option>
                {contactPlanOptions.map((plan) => (
                  <option key={plan.value} value={plan.value}>
                    {plan.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="message"
                className="font-display text-xs tracking-[0.3em] uppercase text-muted-foreground"
              >
                Your Message
              </label>
              <Textarea
                id="message"
                name="message"
                rows={4}
                value={formState.message}
                onChange={(event) =>
                  setFormState((current) => ({ ...current, message: event.target.value }))
                }
                className="mt-2 resize-none bg-background/60"
                placeholder="I’d like to know about membership plans..."
              />
              {errors.message ? (
                <p className="mt-2 text-sm text-red-400">{errors.message}</p>
              ) : null}
            </div>
            <input
              type="text"
              name="website"
              value={honeypot}
              onChange={(event) => setHoneypot(event.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute left-[-9999px] h-px w-px opacity-0"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary mt-8 w-full disabled:opacity-60"
          >
            {isSubmitting ? "Sending..." : "Send Enquiry"} <ArrowRight className="h-4 w-4" />
          </button>
          {errors.form ? (
            <p className="mt-4 text-sm text-red-400 text-center">{errors.form}</p>
          ) : null}
        </form>
      </div>
    </section>
  );
}

function Field({
  name,
  label,
  type = "text",
  inputMode,
  required,
  value,
  onChange,
  onBlur,
  error,
  autoComplete,
  maxLength,
  placeholder,
}: {
  name: keyof ContactFormState;
  label: string;
  type?: string;
  inputMode?: HTMLAttributes<HTMLInputElement>["inputMode"];
  required?: boolean;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  error?: string;
  autoComplete?: string;
  maxLength?: number;
  placeholder?: string;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="font-display text-xs tracking-[0.3em] uppercase text-muted-foreground"
      >
        {label}
      </label>
      <Input
        id={name}
        name={name}
        type={type}
        inputMode={inputMode}
        required={required}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
        autoComplete={autoComplete}
        maxLength={maxLength}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        className="mt-2 bg-background/60"
      />
      {error ? <p className="mt-2 text-sm text-red-400">{error}</p> : null}
    </div>
  );
}
