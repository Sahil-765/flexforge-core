import { createServerFn } from "@tanstack/react-start";
import type { GalleryImage } from "./gallery-schema";

export const getPublishedGalleryImages = createServerFn({ method: "GET" }).handler(
  async (): Promise<GalleryImage[]> => {
    const { queryPublishedGalleryImages } = await import("./gallery-queries.server");
    return queryPublishedGalleryImages();
  },
);

export const getAllGalleryImages = createServerFn({ method: "GET" }).handler(async () => {
  const { getRequest, setResponseStatus } = await import("@tanstack/react-start/server");
  const { queryAllGalleryImagesAdmin } = await import("./gallery-queries.server");
  const result = await queryAllGalleryImagesAdmin(getRequest());
  if (!result.ok) {
    setResponseStatus(result.status);
  }
  return result;
});

export const updateGalleryImage = createServerFn({ method: "POST" })
  .validator((data: unknown) => data)
  .handler(async ({ data }) => {
    const { getRequest, setResponseStatus } = await import("@tanstack/react-start/server");
    const { updateGalleryImageAdmin } = await import("./gallery-queries.server");
    const result = await updateGalleryImageAdmin(getRequest(), data);
    if (!result.ok) {
      setResponseStatus(result.status);
    }
    return result;
  });

export const toggleGalleryVisibility = createServerFn({ method: "POST" })
  .validator((data: unknown) => data)
  .handler(async ({ data }) => {
    const { getRequest, setResponseStatus } = await import("@tanstack/react-start/server");
    const { toggleGalleryVisibilityAdmin } = await import("./gallery-queries.server");
    const result = await toggleGalleryVisibilityAdmin(getRequest(), data);
    if (!result.ok) {
      setResponseStatus(result.status);
    }
    return result;
  });

export const reorderGalleryImages = createServerFn({ method: "POST" })
  .validator((data: unknown) => data)
  .handler(async ({ data }) => {
    const { getRequest, setResponseStatus } = await import("@tanstack/react-start/server");
    const { reorderGalleryImagesAdmin } = await import("./gallery-queries.server");
    const result = await reorderGalleryImagesAdmin(getRequest(), data);
    if (!result.ok) {
      setResponseStatus(result.status);
    }
    return result;
  });

export const bulkUpdateGalleryVisibility = createServerFn({ method: "POST" })
  .validator((data: unknown) => data)
  .handler(async ({ data }) => {
    const { getRequest, setResponseStatus } = await import("@tanstack/react-start/server");
    const { bulkUpdateGalleryVisibilityAdmin } = await import("./gallery-queries.server");
    const result = await bulkUpdateGalleryVisibilityAdmin(getRequest(), data);
    if (!result.ok) {
      setResponseStatus(result.status);
    }
    return result;
  });

export const deleteGalleryImage = createServerFn({ method: "POST" })
  .validator((data: unknown) => data)
  .handler(async ({ data }) => {
    const { getRequest, setResponseStatus } = await import("@tanstack/react-start/server");
    const { deleteGalleryImageAdmin } = await import("./gallery-queries.server");
    const result = await deleteGalleryImageAdmin(getRequest(), data);
    if (!result.ok) {
      setResponseStatus(result.status);
    }
    return result;
  });

export const bulkDeleteGalleryImages = createServerFn({ method: "POST" })
  .validator((data: unknown) => data)
  .handler(async ({ data }) => {
    const { getRequest, setResponseStatus } = await import("@tanstack/react-start/server");
    const { bulkDeleteGalleryImagesAdmin } = await import("./gallery-queries.server");
    const result = await bulkDeleteGalleryImagesAdmin(getRequest(), data);
    if (!result.ok) {
      setResponseStatus(result.status);
    }
    return result;
  });

export const seedDefaultGalleryImages = createServerFn({ method: "POST" }).handler(async () => {
  const { getRequest, setResponseStatus } = await import("@tanstack/react-start/server");
  const { seedDefaultGalleryImagesAdmin } = await import("./gallery-queries.server");
  const result = await seedDefaultGalleryImagesAdmin(getRequest());
  if (!result.ok) {
    setResponseStatus(result.status);
  }
  return result;
});
