import { l as createServerFn } from "./esm-Dova13aH.mjs";
import { t as createServerRpc } from "./createServerRpc-WJgk8O8C.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/gallery-server-DNpbkRhN.js
var getPublishedGalleryImages_createServerFn_handler = createServerRpc({
	id: "f1c494c05b1c386f9e66de0a3ed678558cc6677cbab35192759a9f3687d3b8ed",
	name: "getPublishedGalleryImages",
	filename: "src/lib/gallery/gallery-server.ts"
}, (opts) => getPublishedGalleryImages.__executeServer(opts));
var getPublishedGalleryImages = createServerFn({ method: "GET" }).handler(getPublishedGalleryImages_createServerFn_handler, async () => {
	const { queryPublishedGalleryImages } = await import("./gallery-queries.server-DffYD76V.mjs");
	return queryPublishedGalleryImages();
});
var getAllGalleryImages_createServerFn_handler = createServerRpc({
	id: "4724348bf8d15c6bcb025756ac4ce017f811b9749b1304b56ddc5c8da5741e86",
	name: "getAllGalleryImages",
	filename: "src/lib/gallery/gallery-server.ts"
}, (opts) => getAllGalleryImages.__executeServer(opts));
var getAllGalleryImages = createServerFn({ method: "GET" }).handler(getAllGalleryImages_createServerFn_handler, async () => {
	const { getRequest, setResponseStatus } = await import("./server-CQnm7aZ-.mjs");
	const { queryAllGalleryImagesAdmin } = await import("./gallery-queries.server-DffYD76V.mjs");
	const result = await queryAllGalleryImagesAdmin(getRequest());
	if (!result.ok) setResponseStatus(result.status);
	return result;
});
var updateGalleryImage_createServerFn_handler = createServerRpc({
	id: "bf9ab9afb0f4441666b7b27d548f7ac05dfe6a76c82392ec983b8cf6ca94acb8",
	name: "updateGalleryImage",
	filename: "src/lib/gallery/gallery-server.ts"
}, (opts) => updateGalleryImage.__executeServer(opts));
var updateGalleryImage = createServerFn({ method: "POST" }).validator((data) => data).handler(updateGalleryImage_createServerFn_handler, async ({ data }) => {
	const { getRequest, setResponseStatus } = await import("./server-CQnm7aZ-.mjs");
	const { updateGalleryImageAdmin } = await import("./gallery-queries.server-DffYD76V.mjs");
	const result = await updateGalleryImageAdmin(getRequest(), data);
	if (!result.ok) setResponseStatus(result.status);
	return result;
});
var toggleGalleryVisibility_createServerFn_handler = createServerRpc({
	id: "29d72fe6430185d4d7fa5206bca1acb8458fbcb00acb67c35cfe7a3b1ac2be9b",
	name: "toggleGalleryVisibility",
	filename: "src/lib/gallery/gallery-server.ts"
}, (opts) => toggleGalleryVisibility.__executeServer(opts));
var toggleGalleryVisibility = createServerFn({ method: "POST" }).validator((data) => data).handler(toggleGalleryVisibility_createServerFn_handler, async ({ data }) => {
	const { getRequest, setResponseStatus } = await import("./server-CQnm7aZ-.mjs");
	const { toggleGalleryVisibilityAdmin } = await import("./gallery-queries.server-DffYD76V.mjs");
	const result = await toggleGalleryVisibilityAdmin(getRequest(), data);
	if (!result.ok) setResponseStatus(result.status);
	return result;
});
var reorderGalleryImages_createServerFn_handler = createServerRpc({
	id: "88893a7d2c28e4d49f13914e142efffe27172cdc0f7769690685db6c6c8d68b3",
	name: "reorderGalleryImages",
	filename: "src/lib/gallery/gallery-server.ts"
}, (opts) => reorderGalleryImages.__executeServer(opts));
var reorderGalleryImages = createServerFn({ method: "POST" }).validator((data) => data).handler(reorderGalleryImages_createServerFn_handler, async ({ data }) => {
	const { getRequest, setResponseStatus } = await import("./server-CQnm7aZ-.mjs");
	const { reorderGalleryImagesAdmin } = await import("./gallery-queries.server-DffYD76V.mjs");
	const result = await reorderGalleryImagesAdmin(getRequest(), data);
	if (!result.ok) setResponseStatus(result.status);
	return result;
});
var bulkUpdateGalleryVisibility_createServerFn_handler = createServerRpc({
	id: "6dc3c2e5255de37296d71fced9a201ef260eacecbcb0978a9ffd4a2a4b4b9c5c",
	name: "bulkUpdateGalleryVisibility",
	filename: "src/lib/gallery/gallery-server.ts"
}, (opts) => bulkUpdateGalleryVisibility.__executeServer(opts));
var bulkUpdateGalleryVisibility = createServerFn({ method: "POST" }).validator((data) => data).handler(bulkUpdateGalleryVisibility_createServerFn_handler, async ({ data }) => {
	const { getRequest, setResponseStatus } = await import("./server-CQnm7aZ-.mjs");
	const { bulkUpdateGalleryVisibilityAdmin } = await import("./gallery-queries.server-DffYD76V.mjs");
	const result = await bulkUpdateGalleryVisibilityAdmin(getRequest(), data);
	if (!result.ok) setResponseStatus(result.status);
	return result;
});
var deleteGalleryImage_createServerFn_handler = createServerRpc({
	id: "39d299b78f7d6a2b93f0ea9d59553e9555e812c139fedef3de1c2ee481061edd",
	name: "deleteGalleryImage",
	filename: "src/lib/gallery/gallery-server.ts"
}, (opts) => deleteGalleryImage.__executeServer(opts));
var deleteGalleryImage = createServerFn({ method: "POST" }).validator((data) => data).handler(deleteGalleryImage_createServerFn_handler, async ({ data }) => {
	const { getRequest, setResponseStatus } = await import("./server-CQnm7aZ-.mjs");
	const { deleteGalleryImageAdmin } = await import("./gallery-queries.server-DffYD76V.mjs");
	const result = await deleteGalleryImageAdmin(getRequest(), data);
	if (!result.ok) setResponseStatus(result.status);
	return result;
});
var bulkDeleteGalleryImages_createServerFn_handler = createServerRpc({
	id: "ec4204b9817e33a23666f96a610616d5b04f4d72b6da5d221bea27efdd654cff",
	name: "bulkDeleteGalleryImages",
	filename: "src/lib/gallery/gallery-server.ts"
}, (opts) => bulkDeleteGalleryImages.__executeServer(opts));
var bulkDeleteGalleryImages = createServerFn({ method: "POST" }).validator((data) => data).handler(bulkDeleteGalleryImages_createServerFn_handler, async ({ data }) => {
	const { getRequest, setResponseStatus } = await import("./server-CQnm7aZ-.mjs");
	const { bulkDeleteGalleryImagesAdmin } = await import("./gallery-queries.server-DffYD76V.mjs");
	const result = await bulkDeleteGalleryImagesAdmin(getRequest(), data);
	if (!result.ok) setResponseStatus(result.status);
	return result;
});
var seedDefaultGalleryImages_createServerFn_handler = createServerRpc({
	id: "e519129302cddecb9a672ad004ea1f580832022eb7c2131ae40b6be8c50e38a7",
	name: "seedDefaultGalleryImages",
	filename: "src/lib/gallery/gallery-server.ts"
}, (opts) => seedDefaultGalleryImages.__executeServer(opts));
var seedDefaultGalleryImages = createServerFn({ method: "POST" }).handler(seedDefaultGalleryImages_createServerFn_handler, async () => {
	const { getRequest, setResponseStatus } = await import("./server-CQnm7aZ-.mjs");
	const { seedDefaultGalleryImagesAdmin } = await import("./gallery-queries.server-DffYD76V.mjs");
	const result = await seedDefaultGalleryImagesAdmin(getRequest());
	if (!result.ok) setResponseStatus(result.status);
	return result;
});
//#endregion
export { bulkDeleteGalleryImages_createServerFn_handler, bulkUpdateGalleryVisibility_createServerFn_handler, deleteGalleryImage_createServerFn_handler, getAllGalleryImages_createServerFn_handler, getPublishedGalleryImages_createServerFn_handler, reorderGalleryImages_createServerFn_handler, seedDefaultGalleryImages_createServerFn_handler, toggleGalleryVisibility_createServerFn_handler, updateGalleryImage_createServerFn_handler };
