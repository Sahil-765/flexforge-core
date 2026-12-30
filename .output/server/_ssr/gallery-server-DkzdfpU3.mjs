import { t as getServerFnById } from "../__23tanstack-start-server-fn-resolver-B6o4Qxsi.mjs";
import { i as TSS_SERVER_FUNCTION, l as createServerFn } from "./esm-Dova13aH.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/gallery-server-DkzdfpU3.js
/**
* Centralized seasonal festive date windows evaluated in Asia/Kolkata (IST).
* Update these month/day boundaries to adjust when festive effects activate.
*/
var FESTIVE_SCHEDULE = {
	timezone: "Asia/Kolkata",
	christmas: {
		month: 12,
		startDay: 20,
		endDay: 25
	},
	newYear: {
		decemberMonth: 12,
		decemberStartDay: 26,
		decemberEndDay: 31,
		januaryMonth: 1,
		januaryStartDay: 1,
		januaryEndDay: 2
	}
};
function getIstMonthAndDay(now = /* @__PURE__ */ new Date()) {
	const parts = new Intl.DateTimeFormat("en-US", {
		timeZone: FESTIVE_SCHEDULE.timezone,
		month: "numeric",
		day: "numeric"
	}).formatToParts(now);
	return {
		month: Number(parts.find((part) => part.type === "month")?.value ?? 0),
		day: Number(parts.find((part) => part.type === "day")?.value ?? 0)
	};
}
function getActiveFestiveMode(now = /* @__PURE__ */ new Date()) {
	const { month, day } = getIstMonthAndDay(now);
	const { christmas, newYear } = FESTIVE_SCHEDULE;
	if (month === christmas.month && day >= christmas.startDay && day <= christmas.endDay) return "christmas";
	if (month === newYear.decemberMonth && day >= newYear.decemberStartDay && day <= newYear.decemberEndDay || month === newYear.januaryMonth && day >= newYear.januaryStartDay && day <= newYear.januaryEndDay) return "new-year";
	return "none";
}
function getFestiveOfferTheme(isFestival, mode) {
	if (!isFestival) return {
		cardClass: "bg-card border border-border hover:border-silver/45 shadow-card",
		cardGlowClass: "",
		popupBorderClass: "bg-card border border-silver/30",
		popupGlowClass: "",
		popupLeftOverlayClass: "bg-[linear-gradient(180deg,oklch(0.08_0_0/0.45)_0%,oklch(0.08_0_0/0.82)_65%,oklch(0.06_0_0/0.96)_100%)]",
		rewardTextClass: "text-metal",
		benefitTextClass: "text-silver",
		subtitleClass: "text-muted-foreground",
		iconAccentClass: "text-silver",
		ctaClass: "btn-primary",
		counterCardClass: "bg-card/95 border-silver/30 shadow-2xl",
		counterPillClass: "bg-card/95 border-silver/35 text-foreground",
		counterDotClass: "bg-emerald-400",
		counterCtaClass: "bg-foreground text-background hover:bg-silver"
	};
	if (mode === "christmas") return {
		cardClass: "bg-card border border-red-500/45 hover:border-red-400/75 shadow-[0_25px_70px_-30px_rgba(220,38,38,0.4)]",
		cardGlowClass: "bg-[radial-gradient(ellipse_at_top_right,rgba(220,38,38,0.16),transparent_62%)]",
		popupBorderClass: "bg-card border border-red-500/55 shadow-[0_35px_100px_-20px_rgba(220,38,38,0.45)]",
		popupGlowClass: "bg-[radial-gradient(ellipse_at_top_right,rgba(220,38,38,0.14),transparent_65%)]",
		popupLeftOverlayClass: "bg-[linear-gradient(180deg,rgba(15,15,15,0.48)_0%,rgba(69,10,10,0.78)_62%,rgba(12,12,12,0.96)_100%)]",
		rewardTextClass: "text-red-400",
		benefitTextClass: "text-red-100/90",
		subtitleClass: "text-red-200/85",
		iconAccentClass: "text-red-400",
		ctaClass: "bg-red-600 text-white hover:bg-red-500 shadow-[0_12px_30px_-10px_rgba(220,38,38,0.55)] hover:-translate-y-0.5",
		counterCardClass: "bg-card/95 border-red-500/45 shadow-[0_20px_55px_-15px_rgba(220,38,38,0.42)]",
		counterPillClass: "bg-card/95 border-red-500/50 text-red-100 shadow-[0_12px_35px_-10px_rgba(220,38,38,0.45)]",
		counterDotClass: "bg-red-400",
		counterCtaClass: "bg-red-600 text-white hover:bg-red-500"
	};
	if (mode === "new-year") return {
		cardClass: "bg-card border border-amber-400/50 hover:border-amber-300/80 shadow-[0_25px_70px_-30px_rgba(245,158,11,0.38)]",
		cardGlowClass: "bg-[radial-gradient(ellipse_at_top_right,rgba(245,158,11,0.16),rgba(220,38,38,0.08)_45%,transparent_72%)]",
		popupBorderClass: "bg-card border border-amber-400/55 shadow-[0_35px_100px_-20px_rgba(245,158,11,0.42)]",
		popupGlowClass: "bg-[radial-gradient(ellipse_at_top_right,rgba(245,158,11,0.15),rgba(220,38,38,0.08)_45%,transparent_70%)]",
		popupLeftOverlayClass: "bg-[linear-gradient(180deg,rgba(15,15,15,0.45)_0%,rgba(65,18,12,0.78)_60%,rgba(10,10,10,0.96)_100%)]",
		rewardTextClass: "bg-gradient-to-r from-red-400 via-amber-300 to-yellow-200 bg-clip-text text-transparent",
		benefitTextClass: "text-amber-200/90",
		subtitleClass: "text-amber-200/90",
		iconAccentClass: "text-amber-300",
		ctaClass: "bg-gradient-to-r from-red-600 via-red-500 to-amber-400 text-white hover:from-red-500 hover:to-amber-300 shadow-[0_12px_30px_-10px_rgba(239,68,68,0.45)] hover:-translate-y-0.5",
		counterCardClass: "bg-card/95 border-amber-400/50 shadow-[0_20px_55px_-15px_rgba(245,158,11,0.4)]",
		counterPillClass: "bg-card/95 border-amber-400/50 text-amber-200 shadow-[0_12px_35px_-10px_rgba(245,158,11,0.45)]",
		counterDotClass: "bg-amber-300",
		counterCtaClass: "bg-gradient-to-r from-red-600 to-amber-400 text-white hover:from-red-500 hover:to-amber-300"
	};
	return {
		cardClass: "bg-card border border-amber-400/40 hover:border-amber-300/75 shadow-[0_25px_70px_-30px_oklch(0.75_0.15_75/0.35)]",
		cardGlowClass: "bg-[radial-gradient(ellipse_at_top_right,oklch(0.78_0.14_75/0.14),transparent_62%)]",
		popupBorderClass: "bg-card border border-amber-400/50 shadow-[0_35px_100px_-20px_oklch(0.75_0.15_75/0.45)]",
		popupGlowClass: "bg-[radial-gradient(ellipse_at_top_right,oklch(0.78_0.14_75/0.16),transparent_65%)]",
		popupLeftOverlayClass: "bg-[linear-gradient(180deg,oklch(0.1_0_0/0.45)_0%,oklch(0.12_0.03_75/0.8)_60%,oklch(0.08_0_0/0.96)_100%)]",
		rewardTextClass: "text-amber-300",
		benefitTextClass: "text-amber-200/85",
		subtitleClass: "text-amber-200/90",
		iconAccentClass: "text-amber-300",
		ctaClass: "bg-amber-300 text-background hover:bg-amber-200 shadow-[0_12px_30px_-10px_oklch(0.75_0.15_75/0.5)] hover:-translate-y-0.5",
		counterCardClass: "bg-card/95 border-amber-400/45 shadow-[0_20px_55px_-15px_oklch(0.75_0.15_75/0.4)]",
		counterPillClass: "bg-card/95 border-amber-400/50 text-amber-200 shadow-[0_12px_35px_-10px_oklch(0.75_0.15_75/0.45)]",
		counterDotClass: "bg-amber-300",
		counterCtaClass: "bg-amber-300 text-background hover:bg-amber-200"
	};
}
var hero_default = "/assets/hero-D9yoAEVw.jpg";
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var getActiveOffers = createServerFn({ method: "GET" }).handler(createSsrRpc("5eab29dfa9e4552f5d09ea8cc7d2e74a59b0cab2aa69269c8b25901986112d6f"));
createServerFn({ method: "GET" }).handler(createSsrRpc("f8a881909ec5d5c595b708a06f0fbd7b4f3245098fa0b59163b247c3d05834c0"));
var getAllOffers = createServerFn({ method: "GET" }).handler(createSsrRpc("349958fe68816ae4bd0d661b62d9d81045bddf3c3ec189df154863e66d9466cc"));
var createOffer = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("c6f6e8b21717c6f11b69f101c6212b0e26c03c49ea973732e09410792e1a90bc"));
var updateOffer = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("6268133d258212eb0835af242912c762c7ff606b29c9b02131b38e2a48cc0fb0"));
var deleteOffer = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("8d6fcbc01325b67477e230f8d99aee25ba6652303d13cae8d01f25a4c6ec0f57"));
var toggleOfferStatus = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("5c853c3d4a8a681cbe34cca0b90192986762261a49b84f4151bac5c5e0b9a4bb"));
var submitEnquiry = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("7e7ba9013d92947ecd4b0ff020967730d2a3c715022163771c2c308fb9068ba6"));
var getPublishedGalleryImages = createServerFn({ method: "GET" }).handler(createSsrRpc("f1c494c05b1c386f9e66de0a3ed678558cc6677cbab35192759a9f3687d3b8ed"));
var getAllGalleryImages = createServerFn({ method: "GET" }).handler(createSsrRpc("4724348bf8d15c6bcb025756ac4ce017f811b9749b1304b56ddc5c8da5741e86"));
var updateGalleryImage = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("bf9ab9afb0f4441666b7b27d548f7ac05dfe6a76c82392ec983b8cf6ca94acb8"));
var toggleGalleryVisibility = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("29d72fe6430185d4d7fa5206bca1acb8458fbcb00acb67c35cfe7a3b1ac2be9b"));
var reorderGalleryImages = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("88893a7d2c28e4d49f13914e142efffe27172cdc0f7769690685db6c6c8d68b3"));
var bulkUpdateGalleryVisibility = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("6dc3c2e5255de37296d71fced9a201ef260eacecbcb0978a9ffd4a2a4b4b9c5c"));
var deleteGalleryImage = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("39d299b78f7d6a2b93f0ea9d59553e9555e812c139fedef3de1c2ee481061edd"));
var bulkDeleteGalleryImages = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("ec4204b9817e33a23666f96a610616d5b04f4d72b6da5d221bea27efdd654cff"));
var seedDefaultGalleryImages = createServerFn({ method: "POST" }).handler(createSsrRpc("e519129302cddecb9a672ad004ea1f580832022eb7c2131ae40b6be8c50e38a7"));
//#endregion
export { toggleOfferStatus as _, deleteOffer as a, getAllGalleryImages as c, getPublishedGalleryImages as d, hero_default as f, toggleGalleryVisibility as g, submitEnquiry as h, deleteGalleryImage as i, getAllOffers as l, seedDefaultGalleryImages as m, bulkUpdateGalleryVisibility as n, getActiveFestiveMode as o, reorderGalleryImages as p, createOffer as r, getActiveOffers as s, bulkDeleteGalleryImages as t, getFestiveOfferTheme as u, updateGalleryImage as v, updateOffer as y };
