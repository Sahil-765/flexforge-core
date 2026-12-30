import { useCallback, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useReveal } from "@/hooks/use-reveal";
import heroImg from "@/assets/hero.jpg";

import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Coaches } from "@/components/sections/Coaches";
import { Membership } from "@/components/sections/Membership";
import { OffersSection } from "@/components/offers/OffersSection";
import { OfferPopup } from "@/components/offers/OfferPopup";
import { FloatingOfferCounter } from "@/components/offers/FloatingOfferCounter";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { FloatingWhatsApp } from "@/components/sections/FloatingWhatsApp";
import { PHONE } from "@/lib/constants";
import { getActiveOffers } from "@/lib/offers/offer-server";
import type { Offer } from "@/lib/offers/offer-schema";
import { getPublishedGalleryImages } from "@/lib/gallery/gallery-server";

export const Route = createFileRoute("/")({
  loader: async ({ context }) => {
    const [activeOffers, galleryImages] = await Promise.all([
      getActiveOffers(),
      getPublishedGalleryImages(),
    ]);
    context.queryClient.setQueryData(["active-offers"], activeOffers);
    context.queryClient.setQueryData(["gallery-images"], galleryImages);
    return { activeOffers, galleryImages };
  },
  head: () => ({
    meta: [
      { title: "Muscle Flex Fitness Club | Premium Gym in Mumbai" },
      {
        name: "description",
        content:
          "Join Muscle Flex Fitness Club for professional strength training, fitness coaching, muscle building, and a motivating workout environment in Dadar, Mumbai.",
      },
      { property: "og:title", content: "Muscle Flex Fitness Club | Premium Gym in Mumbai" },
      {
        property: "og:description",
        content:
          "Strength. Discipline. Transformation. Premium gym in Dadar, Mumbai offering strength training, personal coaching and functional fitness.",
      },
      { property: "og:url", content: "/" },
      { property: "og:image", content: heroImg },
      { name: "twitter:image", content: heroImg },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HealthClub",
          name: "Muscle Flex Fitness Club",
          image: heroImg,
          telephone: PHONE,
          address: {
            "@type": "PostalAddress",
            streetAddress: "Shop No 22, Shivshakti Hsg Soc, SK Bole Rd",
            addressLocality: "Mumbai",
            addressRegion: "Maharashtra",
            postalCode: "400028",
            addressCountry: "IN",
          },
        }),
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  useReveal();
  const { activeOffers: loaderOffers, galleryImages: loaderGalleryImages } = Route.useLoaderData();
  const queryClient = useQueryClient();
  const [selectedOfferId, setSelectedOfferId] = useState<string | null>(null);

  const { data: activeOffers = [] } = useQuery({
    queryKey: ["active-offers"],
    queryFn: () => getActiveOffers(),
    initialData: loaderOffers,
    staleTime: 0,
    refetchOnMount: "always",
    refetchInterval: 60_000,
    refetchOnWindowFocus: true,
  });

  const { data: galleryImages = [] } = useQuery({
    queryKey: ["gallery-images"],
    queryFn: () => getPublishedGalleryImages(),
    initialData: loaderGalleryImages,
    staleTime: 0,
    refetchOnMount: "always",
    refetchInterval: 60_000,
    refetchOnWindowFocus: true,
  });

  const featuredOffer = activeOffers[0] ?? null;

  const invalidateOffers = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: ["active-offers"] });
  }, [queryClient]);

  const handleClaimOffer = useCallback((offer: Offer) => {
    setSelectedOfferId(offer.id);
    if (typeof document !== "undefined") {
      const contactEl = document.getElementById("contact");
      contactEl?.scrollIntoView({ behavior: "smooth", block: "start" });
      window.setTimeout(() => {
        const nameInput = document.getElementById("full_name");
        nameInput?.focus({ preventScroll: true });
      }, 450);
    }
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Nav />
      <Hero />
      <Stats />
      <About />
      <Services />
      <Coaches />
      <Membership />
      <OffersSection
        offers={activeOffers}
        onClaimOffer={handleClaimOffer}
        onOfferExpired={invalidateOffers}
      />
      <Gallery images={galleryImages} />
      <Testimonials />
      <FAQ />
      <Contact
        offers={activeOffers}
        selectedOfferId={selectedOfferId}
        onSelectOfferId={setSelectedOfferId}
        onOfferInvalidated={invalidateOffers}
      />
      <Footer />
      <FloatingOfferCounter
        offers={activeOffers}
        onClaimOffer={handleClaimOffer}
        onOfferExpired={invalidateOffers}
      />
      <FloatingWhatsApp />
      <OfferPopup
        offer={featuredOffer}
        onClaimOffer={handleClaimOffer}
        onOfferExpired={invalidateOffers}
      />
    </div>
  );
}
