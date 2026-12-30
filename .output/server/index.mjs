globalThis.__nitro_main__ = import.meta.url;
import { a as FastResponse, n as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/2.jpeg": {
		"type": "image/jpeg",
		"etag": "\"31c11-YwWhUL/IIucRRDQjr/Ep4o6Ffzw\"",
		"mtime": "2026-12-30T13:00:19.866Z",
		"size": 203793,
		"path": "../public/2.jpeg"
	},
	"/3.jpeg": {
		"type": "image/jpeg",
		"etag": "\"3194b-Ua/gmhVNCgEO5evvxOOoqsZ/OMo\"",
		"mtime": "2026-12-30T13:00:27.139Z",
		"size": 203083,
		"path": "../public/3.jpeg"
	},
	"/4.jpeg": {
		"type": "image/jpeg",
		"etag": "\"2d0cd-3DMTJixMnFUkMUQ57SdsMKvmSv8\"",
		"mtime": "2026-12-30T13:00:38.220Z",
		"size": 184525,
		"path": "../public/4.jpeg"
	},
	"/6.jpeg": {
		"type": "image/jpeg",
		"etag": "\"5859-4I4vav6NvomIydo0LvCf7Yrs7/8\"",
		"mtime": "2026-12-30T13:01:30.629Z",
		"size": 22617,
		"path": "../public/6.jpeg"
	},
	"/5.jpeg": {
		"type": "image/jpeg",
		"etag": "\"2cfd6-hdtsirCmIwKTXxLrv0vWY+R1yuo\"",
		"mtime": "2026-12-30T13:01:06.763Z",
		"size": 184278,
		"path": "../public/5.jpeg"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"19-yHADZo6lKl+mSNPU9098EiqzPCE\"",
		"mtime": "2026-06-19T14:00:42.000Z",
		"size": 25,
		"path": "../public/robots.txt"
	},
	"/WhatsApp Image 2026-12-30 at 6.25.33 PM.jpeg": {
		"type": "image/jpeg",
		"etag": "\"304c7-XEIr4tsqZkIW/kgGRrmNxYUm8oI\"",
		"mtime": "2026-12-30T13:00:02.119Z",
		"size": 197831,
		"path": "../public/WhatsApp Image 2026-12-30 at 6.25.33 PM.jpeg"
	},
	"/assets/admin-zDBTkxN8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"191cb-2xt9Odvbja+hBV7xQpDGh4z61MQ\"",
		"mtime": "2026-12-30T13:21:14.379Z",
		"size": 102859,
		"path": "../public/assets/admin-zDBTkxN8.js"
	},
	"/assets/Gallery-CV-7p1xC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13ed1-U80gGNXs4Vy8lc6npGKKjhm7o9A\"",
		"mtime": "2026-12-30T13:21:14.378Z",
		"size": 81617,
		"path": "../public/assets/Gallery-CV-7p1xC.js"
	},
	"/assets/index-EpqWVZXO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"60939-T6Sb8OGE6yKPqf/k4DQ86bKtOz0\"",
		"mtime": "2026-12-30T13:21:14.377Z",
		"size": 395577,
		"path": "../public/assets/index-EpqWVZXO.js"
	},
	"/assets/cardio-room-D0t66TfA.png": {
		"type": "image/png",
		"etag": "\"361a4-KoDYhXDK9s0cw9CN/3fE/AfJLpU\"",
		"mtime": "2026-12-30T13:21:14.383Z",
		"size": 221604,
		"path": "../public/assets/cardio-room-D0t66TfA.png"
	},
	"/assets/index-jXsvQNpZ.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"6dc-wIRPU2ioylN9Sr3a9IjYXDNJ12U\"",
		"mtime": "2026-12-30T13:21:14.386Z",
		"size": 1756,
		"path": "../public/assets/index-jXsvQNpZ.css"
	},
	"/assets/routes-BOSieS4f.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"18395-RUtOprUaiHUW+VMiSWNXMUBQt9s\"",
		"mtime": "2026-12-30T13:21:14.382Z",
		"size": 99221,
		"path": "../public/assets/routes-BOSieS4f.js"
	},
	"/assets/hero-D9yoAEVw.jpg": {
		"type": "image/jpeg",
		"etag": "\"25a50-lgy4m2D3PvFCb4Ie9+0ydPUgzMw\"",
		"mtime": "2026-12-30T13:21:14.384Z",
		"size": 154192,
		"path": "../public/assets/hero-D9yoAEVw.jpg"
	},
	"/assets/logo-VbnyfW-G.png": {
		"type": "image/png",
		"etag": "\"4237d-JUy+3x4+9cFBqhRUV4EbT9Ww3uA\"",
		"mtime": "2026-12-30T13:21:14.387Z",
		"size": 271229,
		"path": "../public/assets/logo-VbnyfW-G.png"
	},
	"/coaches/README.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"12e-6YIrvCSWaiF8F+cKpZWGzx6oa3c\"",
		"mtime": "2026-12-30T13:11:41.787Z",
		"size": 302,
		"path": "../public/coaches/README.txt"
	},
	"/assets/styles-B8zpdM6W.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"20cfc-6Q+ZgXsJSEJ0hI2IHD4SeDkq7CY\"",
		"mtime": "2026-12-30T13:21:14.390Z",
		"size": 134396,
		"path": "../public/assets/styles-B8zpdM6W.css"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_xsZv2Y = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_xsZv2Y
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
