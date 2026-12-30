import { n as __toESM } from "../_runtime.mjs";
import { _ as useRouter, c as HeadContent, d as createRouter, f as Outlet, g as Link, h as createRootRouteWithContext, l as useRouterState, m as createFileRoute, p as lazyRouteComponent, s as Scripts } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as getActiveFestiveMode } from "./gallery-server-DkzdfpU3.mjs";
import { a as require_react, i as require_jsx_runtime, n as QueryClientProvider } from "../_libs/react+tanstack__react-query.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { l as Route } from "./routes-DX9Yj2SG.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-x-QN3y4u.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-B8zpdM6W.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
}
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
var SNOWFLAKES = [
	{
		left: "4%",
		size: "13px",
		duration: "13s",
		delay: "-2s",
		opacity: .65,
		sway: "16px",
		glyph: "❄"
	},
	{
		left: "10%",
		size: "10px",
		duration: "16s",
		delay: "-8s",
		opacity: .48,
		sway: "-14px",
		glyph: "❅"
	},
	{
		left: "16%",
		size: "14px",
		duration: "12s",
		delay: "-5s",
		opacity: .68,
		sway: "20px",
		glyph: "❄"
	},
	{
		left: "22%",
		size: "9px",
		duration: "18s",
		delay: "-11s",
		opacity: .45,
		sway: "-18px",
		glyph: "•"
	},
	{
		left: "29%",
		size: "12px",
		duration: "14s",
		delay: "-3s",
		opacity: .6,
		sway: "14px",
		glyph: "❄"
	},
	{
		left: "35%",
		size: "11px",
		duration: "15s",
		delay: "-9s",
		opacity: .52,
		sway: "-12px",
		glyph: "✻"
	},
	{
		left: "42%",
		size: "14px",
		duration: "11.5s",
		delay: "-6s",
		opacity: .65,
		sway: "22px",
		glyph: "❄"
	},
	{
		left: "49%",
		size: "9px",
		duration: "17s",
		delay: "-1s",
		opacity: .46,
		sway: "-16px",
		glyph: "•"
	},
	{
		left: "56%",
		size: "13px",
		duration: "13.5s",
		delay: "-7s",
		opacity: .62,
		sway: "18px",
		glyph: "❅"
	},
	{
		left: "63%",
		size: "10px",
		duration: "16.5s",
		delay: "-12s",
		opacity: .46,
		sway: "-20px",
		glyph: "•"
	},
	{
		left: "70%",
		size: "14px",
		duration: "12.5s",
		delay: "-4s",
		opacity: .66,
		sway: "16px",
		glyph: "❄"
	},
	{
		left: "77%",
		size: "11px",
		duration: "15.5s",
		delay: "-10s",
		opacity: .52,
		sway: "-14px",
		glyph: "✻"
	},
	{
		left: "84%",
		size: "13px",
		duration: "14s",
		delay: "-6s",
		opacity: .6,
		sway: "18px",
		glyph: "❄"
	},
	{
		left: "90%",
		size: "9px",
		duration: "17.5s",
		delay: "-3s",
		opacity: .44,
		sway: "-15px",
		glyph: "•"
	},
	{
		left: "95%",
		size: "13px",
		duration: "12.8s",
		delay: "-9s",
		opacity: .64,
		sway: "-18px",
		glyph: "❅"
	},
	{
		left: "6%",
		size: "10px",
		duration: "15s",
		delay: "-14s",
		opacity: .5,
		sway: "12px",
		glyph: "✻"
	},
	{
		left: "46%",
		size: "12px",
		duration: "14.5s",
		delay: "-13s",
		opacity: .55,
		sway: "15px",
		glyph: "❄"
	},
	{
		left: "74%",
		size: "10px",
		duration: "16s",
		delay: "-15s",
		opacity: .48,
		sway: "-12px",
		glyph: "•"
	}
];
var CONFETTI = [
	{
		left: "7%",
		width: "6px",
		height: "10px",
		duration: "12s",
		delay: "-2s",
		opacity: .5,
		sway: "18px",
		tone: "gold"
	},
	{
		left: "18%",
		width: "5px",
		height: "9px",
		duration: "14s",
		delay: "-7s",
		opacity: .45,
		sway: "-16px",
		tone: "red"
	},
	{
		left: "31%",
		width: "6px",
		height: "10px",
		duration: "11.5s",
		delay: "-4s",
		opacity: .52,
		sway: "20px",
		tone: "gold"
	},
	{
		left: "44%",
		width: "5px",
		height: "10px",
		duration: "13s",
		delay: "-6s",
		opacity: .46,
		sway: "-15px",
		tone: "red"
	},
	{
		left: "57%",
		width: "6px",
		height: "11px",
		duration: "11.8s",
		delay: "-8s",
		opacity: .54,
		sway: "22px",
		tone: "gold"
	},
	{
		left: "68%",
		width: "5px",
		height: "9px",
		duration: "14.5s",
		delay: "-3s",
		opacity: .44,
		sway: "-20px",
		tone: "red"
	},
	{
		left: "79%",
		width: "6px",
		height: "10px",
		duration: "12.2s",
		delay: "-9s",
		opacity: .5,
		sway: "16px",
		tone: "gold"
	},
	{
		left: "91%",
		width: "5px",
		height: "10px",
		duration: "13.8s",
		delay: "-5s",
		opacity: .46,
		sway: "-14px",
		tone: "red"
	}
];
function Snowfall({ mode }) {
	if (mode === "none") return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "festive-overlay",
		"aria-hidden": "true",
		children: [(mode === "christmas" ? SNOWFLAKES : SNOWFLAKES.slice(0, 14)).map((flake, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "festive-snowflake",
			style: {
				left: flake.left,
				fontSize: flake.size,
				animationDuration: flake.duration,
				animationDelay: flake.delay,
				"--flake-opacity": flake.opacity,
				"--flake-sway": flake.sway
			},
			children: flake.glyph
		}, `snow-${index}`)), mode === "new-year" && CONFETTI.map((piece, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: `festive-confetti-piece ${piece.tone === "red" ? "festive-confetti-red" : "festive-confetti-gold"}`,
			style: {
				left: piece.left,
				width: piece.width,
				height: piece.height,
				animationDuration: piece.duration,
				animationDelay: piece.delay,
				"--confetti-opacity": piece.opacity,
				"--confetti-sway": piece.sway
			}
		}, `confetti-${index}`))]
	});
}
function FestiveEffects() {
	const pathname = useRouterState({ select: (state) => state.location.pathname });
	const [mounted, setMounted] = (0, import_react.useState)(false);
	const [mode, setMode] = (0, import_react.useState)("none");
	(0, import_react.useEffect)(() => {
		setMounted(true);
		setMode(getActiveFestiveMode());
		const intervalId = window.setInterval(() => {
			setMode(getActiveFestiveMode());
		}, 3600 * 1e3);
		return () => window.clearInterval(intervalId);
	}, []);
	if (!mounted || pathname.startsWith("/admin") || mode === "none") return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Snowfall, { mode });
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$1 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{
				name: "theme-color",
				content: "#0A0A0A"
			},
			{
				property: "og:site_name",
				content: "Muscle Flex Fitness Club"
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Oswald:wght@500;600;700&family=Inter:wght@300;400;500;600;700&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$1.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(QueryClientProvider, {
		client: queryClient,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FestiveEffects, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
				richColors: true,
				position: "top-right"
			})
		]
	});
}
var $$splitComponentImporter = () => import("./admin-Dm9nRRgV.mjs");
var AdminRoute = createFileRoute("/admin")({
	head: () => ({ meta: [{ title: "Admin Portal | Muscle Flex Fitness Club" }, {
		name: "robots",
		content: "noindex, nofollow"
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
}).update({
	id: "/admin",
	path: "/admin",
	getParentRoute: () => Route$1
});
var rootRouteChildren = {
	IndexRoute: Route.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$1
	}),
	AdminRoute
};
var routeTree = Route$1._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	return createRouter({
		routeTree,
		context: { queryClient: new QueryClient() },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
