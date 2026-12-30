import { createServerFn } from "@tanstack/react-start";
import type { Offer } from "./offer-schema";

export const getActiveOffers = createServerFn({ method: "GET" }).handler(
  async (): Promise<Offer[]> => {
    const { queryActiveOffers } = await import("./offer-queries.server");
    return queryActiveOffers();
  },
);

export const getFeaturedOffer = createServerFn({ method: "GET" }).handler(
  async (): Promise<Offer | null> => {
    const { queryFeaturedOffer } = await import("./offer-queries.server");
    return queryFeaturedOffer();
  },
);

export const getAllOffers = createServerFn({ method: "GET" }).handler(async () => {
  const { getRequest, setResponseStatus } = await import("@tanstack/react-start/server");
  const { queryAllOffersAdmin } = await import("./offer-queries.server");
  const result = await queryAllOffersAdmin(getRequest());
  if (!result.ok) {
    setResponseStatus(result.status);
  }
  return result;
});

export const createOffer = createServerFn({ method: "POST" })
  .validator((data: unknown) => data)
  .handler(async ({ data }) => {
    const { getRequest, setResponseStatus } = await import("@tanstack/react-start/server");
    const { createOfferAdmin } = await import("./offer-queries.server");
    const result = await createOfferAdmin(getRequest(), data);
    if (!result.ok) {
      setResponseStatus(result.status);
    }
    return result;
  });

export const updateOffer = createServerFn({ method: "POST" })
  .validator((data: unknown) => data)
  .handler(async ({ data }) => {
    const { getRequest, setResponseStatus } = await import("@tanstack/react-start/server");
    const { updateOfferAdmin } = await import("./offer-queries.server");
    const result = await updateOfferAdmin(getRequest(), data);
    if (!result.ok) {
      setResponseStatus(result.status);
    }
    return result;
  });

export const deleteOffer = createServerFn({ method: "POST" })
  .validator((data: unknown) => data)
  .handler(async ({ data }) => {
    const { getRequest, setResponseStatus } = await import("@tanstack/react-start/server");
    const { deleteOfferAdmin } = await import("./offer-queries.server");
    const result = await deleteOfferAdmin(getRequest(), data);
    if (!result.ok) {
      setResponseStatus(result.status);
    }
    return result;
  });

export const toggleOfferStatus = createServerFn({ method: "POST" })
  .validator((data: unknown) => data)
  .handler(async ({ data }) => {
    const { getRequest, setResponseStatus } = await import("@tanstack/react-start/server");
    const { toggleOfferStatusAdmin } = await import("./offer-queries.server");
    const result = await toggleOfferStatusAdmin(getRequest(), data);
    if (!result.ok) {
      setResponseStatus(result.status);
    }
    return result;
  });

export const submitEnquiry = createServerFn({ method: "POST" })
  .validator((data: unknown) => data)
  .handler(async ({ data }) => {
    const { getRequest, setResponseHeader, setResponseStatus } =
      await import("@tanstack/react-start/server");
    const { processLeadSubmission } = await import("../contact-server");
    const result = await processLeadSubmission(data, getRequest());

    setResponseStatus(result.status);
    if (result.retryAfterSeconds != null) {
      setResponseHeader("retry-after", String(result.retryAfterSeconds));
    }

    return result;
  });
