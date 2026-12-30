import { Sparkles, ArrowRight } from "lucide-react";
import type { Offer } from "@/lib/offers/offer-schema";
import { OfferCard } from "./OfferCard";

export type OffersSectionProps = {
  offers: Offer[];
  onClaimOffer: (offer: Offer) => void;
  onOfferExpired: () => void;
};

export function OffersSection({ offers, onClaimOffer, onOfferExpired }: OffersSectionProps) {
  const gridColsClass =
    offers.length === 1
      ? "grid-cols-1 max-w-xl mx-auto"
      : offers.length === 2
        ? "grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto"
        : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";

  return (
    <section id="offers" className="relative py-28 bg-gradient-dark border-b border-border">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="section-label mb-6 justify-center">Limited-Time Promotions</div>
          <h2 className="font-display text-5xl sm:text-6xl uppercase leading-[0.95]">
            Exclusive <span className="text-metal">club offers.</span>
          </h2>
          <p className="mt-5 text-muted-foreground">
            Lock in active seasonal and membership promotions before the timer runs out.
          </p>
        </div>

        {offers.length === 0 ? (
          <div className="glass rounded-xl p-10 sm:p-12 max-w-2xl mx-auto text-center border border-border">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-border bg-background/70 text-silver">
              <Sparkles className="h-6 w-6" />
            </div>
            <h3 className="mt-6 font-display text-2xl sm:text-3xl uppercase tracking-wider text-foreground">
              No Active Promotions Right Now
            </h3>
            <p className="mt-3 text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
              Our seasonal offers update regularly. Reach out to our team for current membership
              rates and personalized training options.
            </p>
            <a href="#contact" className="btn-outline mt-8 inline-flex">
              Enquire Now <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        ) : (
          <div className={`grid gap-6 ${gridColsClass}`}>
            {offers.map((offer) => (
              <OfferCard
                key={offer.id}
                offer={offer}
                onClaimOffer={onClaimOffer}
                onExpire={onOfferExpired}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
