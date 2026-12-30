import { l as createServerFn } from "./esm-Dova13aH.mjs";
import { t as createServerRpc } from "./createServerRpc-WJgk8O8C.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/offer-server-e_1h-Hax.js
var getActiveOffers_createServerFn_handler = createServerRpc({
	id: "5eab29dfa9e4552f5d09ea8cc7d2e74a59b0cab2aa69269c8b25901986112d6f",
	name: "getActiveOffers",
	filename: "src/lib/offers/offer-server.ts"
}, (opts) => getActiveOffers.__executeServer(opts));
var getActiveOffers = createServerFn({ method: "GET" }).handler(getActiveOffers_createServerFn_handler, async () => {
	const { queryActiveOffers } = await import("./offer-queries.server--Q1CFZds.mjs");
	return queryActiveOffers();
});
var getFeaturedOffer_createServerFn_handler = createServerRpc({
	id: "f8a881909ec5d5c595b708a06f0fbd7b4f3245098fa0b59163b247c3d05834c0",
	name: "getFeaturedOffer",
	filename: "src/lib/offers/offer-server.ts"
}, (opts) => getFeaturedOffer.__executeServer(opts));
var getFeaturedOffer = createServerFn({ method: "GET" }).handler(getFeaturedOffer_createServerFn_handler, async () => {
	const { queryFeaturedOffer } = await import("./offer-queries.server--Q1CFZds.mjs");
	return queryFeaturedOffer();
});
var getAllOffers_createServerFn_handler = createServerRpc({
	id: "349958fe68816ae4bd0d661b62d9d81045bddf3c3ec189df154863e66d9466cc",
	name: "getAllOffers",
	filename: "src/lib/offers/offer-server.ts"
}, (opts) => getAllOffers.__executeServer(opts));
var getAllOffers = createServerFn({ method: "GET" }).handler(getAllOffers_createServerFn_handler, async () => {
	const { getRequest, setResponseStatus } = await import("./server-CQnm7aZ-.mjs");
	const { queryAllOffersAdmin } = await import("./offer-queries.server--Q1CFZds.mjs");
	const result = await queryAllOffersAdmin(getRequest());
	if (!result.ok) setResponseStatus(result.status);
	return result;
});
var createOffer_createServerFn_handler = createServerRpc({
	id: "c6f6e8b21717c6f11b69f101c6212b0e26c03c49ea973732e09410792e1a90bc",
	name: "createOffer",
	filename: "src/lib/offers/offer-server.ts"
}, (opts) => createOffer.__executeServer(opts));
var createOffer = createServerFn({ method: "POST" }).validator((data) => data).handler(createOffer_createServerFn_handler, async ({ data }) => {
	const { getRequest, setResponseStatus } = await import("./server-CQnm7aZ-.mjs");
	const { createOfferAdmin } = await import("./offer-queries.server--Q1CFZds.mjs");
	const result = await createOfferAdmin(getRequest(), data);
	if (!result.ok) setResponseStatus(result.status);
	return result;
});
var updateOffer_createServerFn_handler = createServerRpc({
	id: "6268133d258212eb0835af242912c762c7ff606b29c9b02131b38e2a48cc0fb0",
	name: "updateOffer",
	filename: "src/lib/offers/offer-server.ts"
}, (opts) => updateOffer.__executeServer(opts));
var updateOffer = createServerFn({ method: "POST" }).validator((data) => data).handler(updateOffer_createServerFn_handler, async ({ data }) => {
	const { getRequest, setResponseStatus } = await import("./server-CQnm7aZ-.mjs");
	const { updateOfferAdmin } = await import("./offer-queries.server--Q1CFZds.mjs");
	const result = await updateOfferAdmin(getRequest(), data);
	if (!result.ok) setResponseStatus(result.status);
	return result;
});
var deleteOffer_createServerFn_handler = createServerRpc({
	id: "8d6fcbc01325b67477e230f8d99aee25ba6652303d13cae8d01f25a4c6ec0f57",
	name: "deleteOffer",
	filename: "src/lib/offers/offer-server.ts"
}, (opts) => deleteOffer.__executeServer(opts));
var deleteOffer = createServerFn({ method: "POST" }).validator((data) => data).handler(deleteOffer_createServerFn_handler, async ({ data }) => {
	const { getRequest, setResponseStatus } = await import("./server-CQnm7aZ-.mjs");
	const { deleteOfferAdmin } = await import("./offer-queries.server--Q1CFZds.mjs");
	const result = await deleteOfferAdmin(getRequest(), data);
	if (!result.ok) setResponseStatus(result.status);
	return result;
});
var toggleOfferStatus_createServerFn_handler = createServerRpc({
	id: "5c853c3d4a8a681cbe34cca0b90192986762261a49b84f4151bac5c5e0b9a4bb",
	name: "toggleOfferStatus",
	filename: "src/lib/offers/offer-server.ts"
}, (opts) => toggleOfferStatus.__executeServer(opts));
var toggleOfferStatus = createServerFn({ method: "POST" }).validator((data) => data).handler(toggleOfferStatus_createServerFn_handler, async ({ data }) => {
	const { getRequest, setResponseStatus } = await import("./server-CQnm7aZ-.mjs");
	const { toggleOfferStatusAdmin } = await import("./offer-queries.server--Q1CFZds.mjs");
	const result = await toggleOfferStatusAdmin(getRequest(), data);
	if (!result.ok) setResponseStatus(result.status);
	return result;
});
var submitEnquiry_createServerFn_handler = createServerRpc({
	id: "7e7ba9013d92947ecd4b0ff020967730d2a3c715022163771c2c308fb9068ba6",
	name: "submitEnquiry",
	filename: "src/lib/offers/offer-server.ts"
}, (opts) => submitEnquiry.__executeServer(opts));
var submitEnquiry = createServerFn({ method: "POST" }).validator((data) => data).handler(submitEnquiry_createServerFn_handler, async ({ data }) => {
	const { getRequest, setResponseHeader, setResponseStatus } = await import("./server-CQnm7aZ-.mjs");
	const { processLeadSubmission } = await import("./contact-server-s8GivGBU.mjs");
	const result = await processLeadSubmission(data, getRequest());
	setResponseStatus(result.status);
	if (result.retryAfterSeconds != null) setResponseHeader("retry-after", String(result.retryAfterSeconds));
	return result;
});
//#endregion
export { createOffer_createServerFn_handler, deleteOffer_createServerFn_handler, getActiveOffers_createServerFn_handler, getAllOffers_createServerFn_handler, getFeaturedOffer_createServerFn_handler, submitEnquiry_createServerFn_handler, toggleOfferStatus_createServerFn_handler, updateOffer_createServerFn_handler };
