//#region node_modules/.nitro/vite/services/ssr/assets/__23tanstack-start-server-fn-resolver-B6o4Qxsi.js
var manifest = {
	"29d72fe6430185d4d7fa5206bca1acb8458fbcb00acb67c35cfe7a3b1ac2be9b": {
		functionName: "toggleGalleryVisibility_createServerFn_handler",
		importer: () => import("./_ssr/gallery-server-DNpbkRhN.mjs")
	},
	"349958fe68816ae4bd0d661b62d9d81045bddf3c3ec189df154863e66d9466cc": {
		functionName: "getAllOffers_createServerFn_handler",
		importer: () => import("./_ssr/offer-server-e_1h-Hax.mjs")
	},
	"39d299b78f7d6a2b93f0ea9d59553e9555e812c139fedef3de1c2ee481061edd": {
		functionName: "deleteGalleryImage_createServerFn_handler",
		importer: () => import("./_ssr/gallery-server-DNpbkRhN.mjs")
	},
	"4724348bf8d15c6bcb025756ac4ce017f811b9749b1304b56ddc5c8da5741e86": {
		functionName: "getAllGalleryImages_createServerFn_handler",
		importer: () => import("./_ssr/gallery-server-DNpbkRhN.mjs")
	},
	"5c853c3d4a8a681cbe34cca0b90192986762261a49b84f4151bac5c5e0b9a4bb": {
		functionName: "toggleOfferStatus_createServerFn_handler",
		importer: () => import("./_ssr/offer-server-e_1h-Hax.mjs")
	},
	"5eab29dfa9e4552f5d09ea8cc7d2e74a59b0cab2aa69269c8b25901986112d6f": {
		functionName: "getActiveOffers_createServerFn_handler",
		importer: () => import("./_ssr/offer-server-e_1h-Hax.mjs")
	},
	"6268133d258212eb0835af242912c762c7ff606b29c9b02131b38e2a48cc0fb0": {
		functionName: "updateOffer_createServerFn_handler",
		importer: () => import("./_ssr/offer-server-e_1h-Hax.mjs")
	},
	"6dc3c2e5255de37296d71fced9a201ef260eacecbcb0978a9ffd4a2a4b4b9c5c": {
		functionName: "bulkUpdateGalleryVisibility_createServerFn_handler",
		importer: () => import("./_ssr/gallery-server-DNpbkRhN.mjs")
	},
	"7e7ba9013d92947ecd4b0ff020967730d2a3c715022163771c2c308fb9068ba6": {
		functionName: "submitEnquiry_createServerFn_handler",
		importer: () => import("./_ssr/offer-server-e_1h-Hax.mjs")
	},
	"88893a7d2c28e4d49f13914e142efffe27172cdc0f7769690685db6c6c8d68b3": {
		functionName: "reorderGalleryImages_createServerFn_handler",
		importer: () => import("./_ssr/gallery-server-DNpbkRhN.mjs")
	},
	"8d6fcbc01325b67477e230f8d99aee25ba6652303d13cae8d01f25a4c6ec0f57": {
		functionName: "deleteOffer_createServerFn_handler",
		importer: () => import("./_ssr/offer-server-e_1h-Hax.mjs")
	},
	"bf9ab9afb0f4441666b7b27d548f7ac05dfe6a76c82392ec983b8cf6ca94acb8": {
		functionName: "updateGalleryImage_createServerFn_handler",
		importer: () => import("./_ssr/gallery-server-DNpbkRhN.mjs")
	},
	"c6f6e8b21717c6f11b69f101c6212b0e26c03c49ea973732e09410792e1a90bc": {
		functionName: "createOffer_createServerFn_handler",
		importer: () => import("./_ssr/offer-server-e_1h-Hax.mjs")
	},
	"e519129302cddecb9a672ad004ea1f580832022eb7c2131ae40b6be8c50e38a7": {
		functionName: "seedDefaultGalleryImages_createServerFn_handler",
		importer: () => import("./_ssr/gallery-server-DNpbkRhN.mjs")
	},
	"ec4204b9817e33a23666f96a610616d5b04f4d72b6da5d221bea27efdd654cff": {
		functionName: "bulkDeleteGalleryImages_createServerFn_handler",
		importer: () => import("./_ssr/gallery-server-DNpbkRhN.mjs")
	},
	"f1c494c05b1c386f9e66de0a3ed678558cc6677cbab35192759a9f3687d3b8ed": {
		functionName: "getPublishedGalleryImages_createServerFn_handler",
		importer: () => import("./_ssr/gallery-server-DNpbkRhN.mjs")
	},
	"f8a881909ec5d5c595b708a06f0fbd7b4f3245098fa0b59163b247c3d05834c0": {
		functionName: "getFeaturedOffer_createServerFn_handler",
		importer: () => import("./_ssr/offer-server-e_1h-Hax.mjs")
	}
};
async function getServerFnById(id, access) {
	const serverFnInfo = manifest[id];
	if (!serverFnInfo) throw new Error("Server function info not found for " + id);
	const fnModule = serverFnInfo.module ?? await serverFnInfo.importer();
	if (!fnModule) throw new Error("Server function module not resolved for " + id);
	const action = fnModule[serverFnInfo.functionName];
	if (!action) throw new Error("Server function module export not resolved for serverFn ID: " + id);
	return action;
}
//#endregion
export { getServerFnById as t };
