import { n as __toESM } from "../_runtime.mjs";
import { n as leadFormSchema } from "./lead-schema-7AzSqu5d.mjs";
import { a as isOfferCurrentlyActive, n as formatOfferRewardLabel, t as formatIstDateTime } from "./offer-utils-YSBODAAC.mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as getPublishedGalleryImages, f as hero_default, h as submitEnquiry, o as getActiveFestiveMode, s as getActiveOffers, u as getFestiveOfferTheme } from "./gallery-server-DkzdfpU3.mjs";
import { a as require_react, i as require_jsx_runtime, r as useQueryClient, t as useQuery } from "../_libs/react+tanstack__react-query.mjs";
import { $ as ChevronDown, A as Mail, B as Facebook, C as PartyPopper, D as MessageCircle, G as Dumbbell, L as HeartPulse, O as Menu, P as Instagram, Q as ChevronLeft, T as Minimize2, X as ChevronUp, Z as ChevronRight, a as UserCheck, at as ArrowRight, ct as Activity, d as Star, et as Check, i as UserRound, it as ArrowUpRight, k as MapPin, l as Tag, m as Sparkles, n as X, q as Clock, r as Users, s as TriangleAlert, t as Zap, u as Sun, w as Moon, x as Phone, z as Flame } from "../_libs/lucide-react.mjs";
import { a as SafeImage, i as OfferCard, n as FestiveOfferBadge, o as SantaHatIcon, r as Gallery, s as useReveal, t as CountdownTimer } from "./Gallery-D5oJf0TG.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as LOGO_FALLBACK_SRC, c as PHONE_DISPLAY, d as WHATSAPP_DISPLAY, i as INSTAGRAM_HANDLE, l as Route, n as EMAIL, o as NAV, r as INSTAGRAM, s as PHONE, t as ADDRESS, u as WHATSAPP } from "./routes-DX9Yj2SG.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CvJ9nAel.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var logo_default = "/assets/logo-VbnyfW-G.png";
function Nav() {
	const [scrolled, setScrolled] = (0, import_react.useState)(false);
	const [open, setOpen] = (0, import_react.useState)(false);
	const festiveMode = getActiveFestiveMode();
	(0, import_react.useEffect)(() => {
		const on = () => setScrolled(window.scrollY > 24);
		on();
		window.addEventListener("scroll", on);
		return () => window.removeEventListener("scroll", on);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: `fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "py-3 bg-background/85 backdrop-blur-lg border-b border-border" : "py-5 bg-transparent"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-5 sm:px-8 flex items-center justify-between gap-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: "#home",
					className: "flex items-center gap-3 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: logo_default,
							alt: "Muscle Flex Fitness Club",
							className: "h-11 w-11 rounded-full ring-1 ring-silver/30",
							width: 44,
							height: 44
						}), festiveMode !== "none" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SantaHatIcon, { className: "pointer-events-none absolute -top-3.5 -right-2.5 h-6 w-6 rotate-[18deg] drop-shadow-[0_3px_6px_rgba(0,0,0,0.65)]" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "hidden sm:block leading-tight",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-lg tracking-[0.18em] text-foreground",
							children: "MUSCLE FLEX"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-[10px] tracking-[0.4em] text-muted-foreground",
							children: "FITNESS CLUB"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "hidden xl:flex items-center gap-6 2xl:gap-7",
					children: NAV.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: `#${n.id}`,
						className: "font-display text-sm tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-300 relative group",
						children: [n.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute left-0 -bottom-1 h-px w-0 bg-linear-to-r from-transparent via-foreground to-transparent group-hover:w-full transition-all duration-300" })]
					}, n.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/admin",
							className: "hidden md:inline-flex btn-outline py-2.5! px-5! text-xs!",
							children: "Admin"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `tel:${PHONE}`,
							className: "hidden md:inline-flex btn-outline py-2.5! px-5! text-xs!",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4" }), " Call"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setOpen((v) => !v),
							className: "xl:hidden p-2 rounded-md border border-border text-foreground",
							"aria-label": "Toggle menu",
							children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "h-5 w-5" })
						})
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `xl:hidden transition-all duration-500 ${open ? "max-h-[calc(100dvh-5.5rem)] opacity-100 overflow-y-auto" : "max-h-0 opacity-0 overflow-hidden"}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-4 sm:mx-5 mt-3 mb-2 glass rounded-xl p-5 flex flex-col gap-3",
				children: [
					NAV.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `#${n.id}`,
						onClick: () => setOpen(false),
						className: "font-display text-base tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground",
						children: n.label
					}, n.id)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: `tel:${PHONE}`,
						className: "btn-primary mt-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4" }), " Call Now"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/admin",
						onClick: () => setOpen(false),
						className: "btn-outline mt-2 text-center justify-center",
						children: "Admin Portal"
					})
				]
			})
		})]
	});
}
function Hero() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "home",
		className: "relative min-h-screen flex items-center pt-28",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SafeImage, {
				src: hero_default,
				alt: "Athlete training with barbell in dark gym",
				className: "absolute inset-0 h-full w-full object-cover",
				fallbackSrc: hero_default,
				width: 1920,
				height: 1280
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-hero" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-[radial-gradient(ellipse_at_left,oklch(0.13_0_0/0.4),transparent_60%)]" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative z-10 mx-auto max-w-7xl px-5 sm:px-8 py-20 w-full",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-3xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "reveal section-label mb-8",
							children: "Est. Mumbai · Dadar West"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "reveal font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl leading-[0.92] uppercase",
							children: [
								"Build Strength.",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-metal",
									children: "Build Confidence."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "reveal mt-8 max-w-xl text-lg text-muted-foreground leading-relaxed",
							children: [
								"Train with dedication at",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-foreground",
									children: "Muscle Flex Fitness Club"
								}),
								" — a premium strength & conditioning space built for serious results."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "reveal mt-10 flex flex-wrap gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "#contact",
								className: "btn-primary",
								children: ["Join Today ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: `tel:${PHONE}`,
								className: "btn-outline",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4" }), " Call Now"]
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#about",
				className: "absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-muted-foreground hover:text-foreground transition-colors",
				"aria-label": "Scroll down",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-6 w-6 animate-bounce" })
			})
		]
	});
}
var STATS = [
	{
		label: "Power Machines",
		value: "15"
	},
	{
		label: "Cardio Machines",
		value: "6"
	},
	{
		label: "Dumbbell Zone",
		value: "50 kg"
	},
	{
		label: "Certified Coaches",
		value: "6"
	}
];
function Stats() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "relative border-y border-border bg-secondary/30",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-7xl px-5 sm:px-8 py-10 sm:py-12 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8",
			children: STATS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "reveal text-center md:text-left",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "font-display text-3xl sm:text-4xl lg:text-5xl text-metal",
					children: s.value
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-1.5 sm:mt-2 font-display text-[11px] sm:text-xs tracking-[0.22em] sm:tracking-[0.3em] uppercase text-muted-foreground",
					children: s.label
				})]
			}, s.label))
		})
	});
}
var cardio_room_default = "/assets/cardio-room-D0t66TfA.png";
function About() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "about",
		className: "relative py-16 sm:py-24 lg:py-28 bg-gradient-dark",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-2 gap-10 sm:gap-14 lg:gap-16 items-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "reveal relative",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative aspect-4/5 overflow-hidden rounded-lg",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SafeImage, {
						src: cardio_room_default,
						alt: "Muscle Flex cardio training zone",
						className: "h-full w-full object-cover",
						loading: "lazy",
						fallbackSrc: hero_default
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-linear-to-t from-background/60 to-transparent" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hidden md:block absolute -bottom-5 right-3 lg:-bottom-6 lg:-right-4 xl:-right-6 glass rounded-lg p-5 sm:p-6 w-60 sm:w-64",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display text-2xl text-metal",
						children: "Stronger People"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted-foreground",
						children: "We don't just build muscles. We build stronger people."
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "reveal section-label mb-5 sm:mb-6",
					children: "About the Club"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "reveal font-display text-4xl sm:text-5xl lg:text-6xl uppercase leading-[0.95]",
					children: ["Stronger body. ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-metal",
						children: "Stronger mind."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "reveal mt-5 sm:mt-6 text-base sm:text-lg text-muted-foreground leading-relaxed",
					children: "Built as a trusted fitness community in Dadar, Mumbai, Muscle Flex Fitness Club supports every level — from first-time beginners to experienced athletes. Dedicated Morning & Evening coaching comes together with spacious air-conditioned training zones and clean member facilities under one roof."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "reveal mt-8 grid sm:grid-cols-2 gap-4",
					children: [
						"15 advance power & 6 cardio machines",
						"50 kg dumbbell & CrossFit turf zone",
						"Steam room (Fri: Men · Sat: Women)",
						"Separate lockers & changing rooms",
						"Purified water, free Wi-Fi & 24×7 CCTV",
						"General & personal training coaches"
					].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-start gap-3 text-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 grid h-6 w-6 place-items-center rounded-full bg-foreground text-background",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm",
							children: f
						})]
					}, f))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "reveal mt-10",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "#contact",
						className: "btn-primary",
						children: ["Start Training ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
					})
				})
			] })]
		})
	});
}
var SERVICES = [
	{
		icon: Dumbbell,
		title: "Strength Training",
		desc: "Build raw strength with 15 advance power machines and a 50 kg dumbbells area."
	},
	{
		icon: Flame,
		title: "Weight Loss",
		desc: "High-intensity workouts and cardio programming designed to burn calories effectively."
	},
	{
		icon: Zap,
		title: "Muscle Gain",
		desc: "Progressive resistance training focused on physique transformation and lean muscle."
	},
	{
		icon: Activity,
		title: "CrossFit & Functional",
		desc: "Dedicated functional training zone for mobility, agility, core power and stamina."
	},
	{
		icon: HeartPulse,
		title: "Athletic Performance",
		desc: "Boost endurance and conditioning with 6 advance cardio machines and recovery space."
	},
	{
		icon: Users,
		title: "Personal Training",
		desc: "Personal attention from Morning & Evening batch coaches for proven results."
	}
];
function Services() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "services",
		className: "py-20 sm:py-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-5 sm:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-2xl mb-10 sm:mb-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "reveal section-label mb-5 sm:mb-6",
					children: "What We Offer"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "reveal font-display text-4xl sm:text-5xl lg:text-6xl uppercase leading-[0.95]",
					children: ["Programs built for ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-metal",
						children: "every level."
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-lg overflow-hidden",
				children: SERVICES.map(({ icon: Icon, title, desc }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "reveal group relative bg-card p-6 sm:p-8 lg:p-10 transition-all duration-500 hover:bg-secondary",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid h-12 w-12 sm:h-14 sm:w-14 place-items-center rounded-md bg-background border border-border text-foreground transition-all duration-500 group-hover:border-silver group-hover:bg-foreground group-hover:text-background",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								className: "h-5 w-5 sm:h-6 sm:w-6",
								strokeWidth: 1.5
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-5 sm:mt-6 font-display text-xl sm:text-2xl uppercase tracking-wider",
							children: title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2.5 sm:mt-3 text-sm text-muted-foreground leading-relaxed",
							children: desc
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "absolute top-6 right-6 sm:top-8 sm:right-8 lg:top-10 lg:right-10 h-5 w-5 text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500" })
					]
				}, title))
			})]
		})
	});
}
var COACHES = [
	{
		id: "shardul-hariyan",
		name: "Shardul Hariyan",
		initials: "SH",
		slot: "Morning Slot",
		role: "Strength & Conditioning Coach",
		specialties: [
			"Strength Training",
			"Muscle Gain",
			"Personal Training"
		],
		bio: "Coaches morning batch members at Muscle Flex Fitness Club, focusing on structured compound strength progression, clean lifting mechanics, and dedicated personal attention.",
		timingNote: "Available during Morning floor & PT batches (Mon–Sat)."
	},
	{
		id: "pratik-sawant",
		name: "Pratik Sawant",
		initials: "PS",
		slot: "Morning Slot",
		role: "Transformation & Fitness Coach",
		specialties: [
			"Weight Loss",
			"Athletic Performance",
			"Personal Training"
		],
		bio: "Supports morning members through sustainable fat-loss plans, cardio conditioning, and structured general and personal training programs built for long-term consistency.",
		timingNote: "Available during Morning floor & PT batches (Mon–Sat)."
	},
	{
		id: "omkar-shendge",
		name: "Omkar Shendge",
		initials: "OS",
		slot: "Morning Slot",
		role: "CrossFit & Functional Coach",
		specialties: [
			"CrossFit",
			"Athletic Performance",
			"Strength Training"
		],
		bio: "Leads morning functional and CrossFit sessions engineered around mobility, agility, endurance, and full-body conditioning on the turf zone.",
		timingNote: "Available during Morning floor & PT batches (Mon–Sat)."
	},
	{
		id: "dipesh-chavan",
		name: "Dipesh Chavan",
		initials: "DC",
		slot: "Evening Slot",
		role: "Strength & Hypertrophy Coach",
		specialties: [
			"Muscle Gain",
			"Strength Training",
			"Personal Training"
		],
		bio: "Guides evening batch lifters with progressive hypertrophy and strength workouts utilizing our 15 advance power machines and 50 kg dumbbell zone.",
		timingNote: "Available during Evening floor & PT batches (Mon–Sat)."
	},
	{
		id: "arinjay-kamble",
		name: "Arinjay Kamble",
		initials: "AK",
		slot: "Evening Slot",
		role: "Weight Loss & Fitness Coach",
		specialties: [
			"Weight Loss",
			"Personal Training",
			"Muscle Gain"
		],
		bio: "Helps evening members master foundational form, stay consistent, and hit transformation targets through approachable coaching and personalised floor support.",
		timingNote: "Available during Evening floor & PT batches (Mon–Sat)."
	},
	{
		id: "aman-jadhav",
		name: "Aman Jadhav",
		initials: "AJ",
		slot: "Evening Slot",
		role: "CrossFit & Performance Coach",
		specialties: [
			"CrossFit",
			"Athletic Performance",
			"Strength Training"
		],
		bio: "Coaches high-intensity evening functional and athletic conditioning sessions built to elevate stamina, power, and everyday performance.",
		timingNote: "Available during Evening floor & PT batches (Mon–Sat)."
	}
];
function CoachImageHolder({ initials, compact = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative h-full w-full flex flex-col items-center justify-center bg-[radial-gradient(circle_at_top,oklch(0.24_0_0),oklch(0.11_0_0))] select-none",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `grid place-items-center rounded-full border border-silver/25 bg-card/80 text-silver shadow-inner ${compact ? "h-12 w-12" : "h-20 w-20"}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: compact ? "h-6 w-6 stroke-[1.5]" : "h-10 w-10 stroke-[1.4]" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: `font-display uppercase tracking-[0.25em] text-muted-foreground/80 ${compact ? "mt-2 text-[10px]" : "mt-3 text-xs"}`,
			children: [initials, " · Coach Photo"]
		})]
	});
}
function Coaches() {
	const [selectedIndex, setSelectedIndex] = (0, import_react.useState)(null);
	const selectedCoach = selectedIndex !== null && selectedIndex >= 0 && selectedIndex < COACHES.length ? COACHES[selectedIndex] : null;
	(0, import_react.useEffect)(() => {
		if (selectedIndex === null) return void 0;
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		const handleKeyDown = (event) => {
			if (event.key === "Escape") setSelectedIndex(null);
			else if (event.key === "ArrowLeft") setSelectedIndex((prev) => prev === null ? null : (prev - 1 + COACHES.length) % COACHES.length);
			else if (event.key === "ArrowRight") setSelectedIndex((prev) => prev === null ? null : (prev + 1) % COACHES.length);
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => {
			document.body.style.overflow = previousOverflow;
			window.removeEventListener("keydown", handleKeyDown);
		};
	}, [selectedIndex]);
	const scrollToEnquiry = () => {
		setSelectedIndex(null);
		if (typeof document !== "undefined") document.getElementById("contact")?.scrollIntoView({
			behavior: "smooth",
			block: "start"
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "coaches",
		className: "py-20 border-t border-border bg-secondary/15",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-5 sm:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col md:flex-row md:items-end md:justify-between gap-4 sm:gap-6 mb-8 sm:mb-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-2xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "reveal section-label mb-4 sm:mb-5",
						children: "Meet Our Coaches"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "reveal font-display text-3xl sm:text-4xl lg:text-5xl uppercase leading-[0.95]",
						children: ["Personal attention. ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-metal",
							children: "Proven results."
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "reveal max-w-md text-sm text-muted-foreground",
					children: "Certified Morning and Evening batch coaches for general floor support and personal training. Click any card for details."
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-4",
				children: COACHES.map((coach, index) => {
					const isMorning = coach.slot === "Morning Slot";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setSelectedIndex(index),
						className: "reveal group relative rounded-lg overflow-hidden bg-card border border-border text-left transition-all duration-300 hover:border-silver/45 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-silver",
						"aria-label": `View profile for ${coach.name}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative h-28 sm:h-32 overflow-hidden border-b border-border/60",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoachImageHolder, {
								initials: coach.initials,
								compact: true
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: `absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-display text-[9px] tracking-[0.18em] uppercase border backdrop-blur-md ${isMorning ? "bg-amber-500/15 text-amber-200 border-amber-400/30" : "bg-indigo-500/15 text-indigo-200 border-indigo-400/30"}`,
								children: [isMorning ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "h-2.5 w-2.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "h-2.5 w-2.5" }), coach.slot]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-lg uppercase tracking-wider text-foreground",
									children: coach.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-0.5 text-[11px] uppercase tracking-[0.16em] text-silver",
									children: coach.role
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5 mt-1 shrink-0 text-muted-foreground opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 flex flex-wrap gap-1.5",
								children: coach.specialties.slice(0, 2).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded border border-border bg-background/70 px-2 py-0.5 text-[10px] text-muted-foreground",
									children: item
								}, item))
							})]
						})]
					}, coach.id);
				})
			})]
		}), selectedCoach && selectedIndex !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-label": selectedCoach.name,
			className: "fixed inset-0 z-[70] flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6 animate-in fade-in duration-200",
			onClick: () => setSelectedIndex(null),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative w-full max-w-xl max-h-[90dvh] overflow-y-auto rounded-xl border border-silver/30 bg-card shadow-card",
				onClick: (e) => e.stopPropagation(),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setSelectedIndex(null),
					"aria-label": "Close coach profile",
					className: "absolute top-3.5 right-3.5 z-20 grid h-8 w-8 place-items-center rounded-full border border-border bg-background/80 text-foreground hover:border-silver transition-colors",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid sm:grid-cols-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative sm:col-span-2 h-36 sm:h-auto sm:min-h-[220px] border-b sm:border-b-0 sm:border-r border-border",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoachImageHolder, { initials: selectedCoach.initials })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sm:col-span-3 p-5 sm:p-6 flex flex-col justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: `inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-display text-[10px] tracking-[0.2em] uppercase border ${selectedCoach.slot === "Morning Slot" ? "bg-amber-500/15 text-amber-200 border-amber-400/30" : "bg-indigo-500/15 text-indigo-200 border-indigo-400/30"}`,
								children: [selectedCoach.slot === "Morning Slot" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "h-3 w-3" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "h-3 w-3" }), selectedCoach.slot]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-3 font-display text-2xl sm:text-3xl uppercase tracking-wide text-foreground",
								children: selectedCoach.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5 font-display text-xs tracking-[0.18em] uppercase text-silver",
								children: selectedCoach.role
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm text-muted-foreground leading-relaxed",
								children: selectedCoach.bio
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-display text-[10px] tracking-[0.22em] uppercase text-silver mb-2",
									children: "Training Focus"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-1.5",
									children: selectedCoach.specialties.map((spec) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded border border-border bg-background/70 px-2 py-0.5 text-xs text-foreground",
										children: spec
									}, spec))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex items-center gap-2 text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "h-4 w-4 shrink-0 text-silver" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: selectedCoach.timingNote })]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setSelectedIndex((selectedIndex - 1 + COACHES.length) % COACHES.length),
										"aria-label": "Previous coach",
										className: "grid h-8 w-8 place-items-center rounded-md border border-border text-muted-foreground hover:text-foreground hover:border-silver transition-colors",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "h-4 w-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setSelectedIndex((selectedIndex + 1) % COACHES.length),
										"aria-label": "Next coach",
										className: "grid h-8 w-8 place-items-center rounded-md border border-border text-muted-foreground hover:text-foreground hover:border-silver transition-colors",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "ml-1 font-display text-[11px] tracking-[0.2em] text-muted-foreground",
										children: [
											selectedIndex + 1,
											" / ",
											COACHES.length
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: scrollToEnquiry,
								className: "btn-primary w-full sm:w-auto justify-center py-2! px-4! text-xs!",
								children: ["Train With Us ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5" })]
							})]
						})]
					})]
				})]
			})
		})]
	});
}
var PLANS = [
	{
		name: "1 Month",
		price: "₹3,999/-",
		tag: "Starter plan",
		features: [
			"Full strength & cardio access",
			"CrossFit & functional zone",
			"General trainer guidance",
			"Lockers & changing rooms"
		]
	},
	{
		name: "3 Months",
		price: "₹8,999/-",
		tag: "Short-term transformation",
		features: [
			"Full strength & cardio access",
			"Certified trainer support",
			"Steam room (Fri Men / Sat Women)",
			"Free Wi-Fi & purified water"
		]
	},
	{
		name: "6 Months",
		price: "₹13,999/-",
		tag: "Most popular",
		featured: true,
		features: [
			"All premium club facilities",
			"Strength & conditioning guidance",
			"Steam room & recovery space",
			"Personal attention from coaches"
		]
	},
	{
		name: "12 Months",
		price: "₹21,999/-",
		tag: "Best value",
		features: [
			"All premium club facilities",
			"Year-round coach guidance",
			"Steam room & spacious lockers",
			"Eligible for ₹500 referral reward"
		]
	}
];
function Membership() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "membership",
		className: "relative py-20 sm:py-28 bg-secondary/20 border-y border-border",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-5 sm:px-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center max-w-2xl mx-auto mb-12 sm:mb-16",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "reveal section-label mb-5 sm:mb-6 justify-center",
							children: "Transformation Plans"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "reveal font-display text-4xl sm:text-5xl lg:text-6xl uppercase leading-[0.95]",
							children: ["Choose your ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-metal",
								children: "commitment."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "reveal mt-4 sm:mt-5 text-sm sm:text-base text-muted-foreground",
							children: "Invest in yourself and transform for life — all plans include top-class equipment, certified trainers and clean facilities."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid sm:grid-cols-2 xl:grid-cols-4 gap-6 pt-2",
					children: PLANS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `reveal relative rounded-lg p-6 sm:p-7 transition-all duration-500 flex flex-col ${p.featured ? "bg-foreground text-background xl:scale-[1.03] shadow-card" : "bg-card border border-border hover:border-silver/40"}`,
						children: [
							p.featured && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-background text-foreground font-display text-[10px] tracking-[0.3em] uppercase rounded-full border border-silver/40 whitespace-nowrap",
								children: p.tag
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `font-display text-xs tracking-[0.3em] uppercase ${p.featured ? "text-background/60" : "text-muted-foreground"}`,
								children: p.tag
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2 font-display text-3xl uppercase",
								children: p.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `mt-5 font-display text-4xl ${p.featured ? "" : "text-metal"}`,
								children: p.price
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-7 space-y-3 flex-1",
								children: p.features.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-start gap-3 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: `h-4 w-4 mt-0.5 shrink-0 ${p.featured ? "text-background" : "text-silver"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: p.featured ? "text-background/90" : "text-muted-foreground",
										children: f
									})]
								}, f))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#contact",
								className: `mt-8 block text-center font-display text-sm tracking-[0.25em] uppercase py-3 rounded-md transition-all duration-300 ${p.featured ? "bg-background text-foreground hover:bg-secondary" : "border border-silver/40 text-foreground hover:bg-foreground hover:text-background"}`,
								children: "Join Today"
							})
						]
					}, p.name))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "reveal mt-10 text-center text-xs text-muted-foreground tracking-wide",
					children: "Additional Charges: Freezing ₹1,000/- per month · Membership Transfer ₹2,000/- · Refer 2 friends for an annual membership and earn a ₹500 reward."
				})
			]
		})
	});
}
function OffersSection({ offers, onClaimOffer, onOfferExpired }) {
	const gridColsClass = offers.length === 1 ? "grid-cols-1 max-w-xl mx-auto" : offers.length === 2 ? "grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto" : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "offers",
		className: "relative py-28 bg-gradient-dark border-b border-border",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-5 sm:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center max-w-2xl mx-auto mb-16",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "section-label mb-6 justify-center",
						children: "Limited-Time Promotions"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "font-display text-5xl sm:text-6xl uppercase leading-[0.95]",
						children: ["Exclusive ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-metal",
							children: "club offers."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 text-muted-foreground",
						children: "Lock in active seasonal and membership promotions before the timer runs out."
					})
				]
			}), offers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "glass rounded-xl p-10 sm:p-12 max-w-2xl mx-auto text-center border border-border",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto grid h-14 w-14 place-items-center rounded-full border border-border bg-background/70 text-silver",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-6 w-6" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mt-6 font-display text-2xl sm:text-3xl uppercase tracking-wider text-foreground",
						children: "No Active Promotions Right Now"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted-foreground max-w-md mx-auto leading-relaxed",
						children: "Our seasonal offers update regularly. Reach out to our team for current membership rates and personalized training options."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "#contact",
						className: "btn-outline mt-8 inline-flex",
						children: ["Enquire Now ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `grid gap-6 ${gridColsClass}`,
				children: offers.map((offer) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfferCard, {
					offer,
					onClaimOffer,
					onExpire: onOfferExpired
				}, offer.id))
			})]
		})
	});
}
var POPUP_DELAY_MS = 1800;
function OfferPopup({ offer, onClaimOffer, onOfferExpired }) {
	const [isOpen, setIsOpen] = (0, import_react.useState)(false);
	const [dismissedOfferId, setDismissedOfferId] = (0, import_react.useState)(null);
	const offerId = offer?.id ?? null;
	const offerIsEnabled = offer?.is_enabled ?? false;
	const offerStartAt = offer?.start_at ?? "";
	const offerExpiresAt = offer?.expires_at ?? "";
	const dismissPopup = (0, import_react.useCallback)(() => {
		if (offerId) setDismissedOfferId(offerId);
		setIsOpen(false);
	}, [offerId]);
	(0, import_react.useEffect)(() => {
		if (!offerId || !offerIsEnabled) {
			setIsOpen(false);
			return;
		}
		if (!isOfferCurrentlyActive({
			is_enabled: offerIsEnabled,
			start_at: offerStartAt,
			expires_at: offerExpiresAt
		}) || dismissedOfferId === offerId) {
			setIsOpen(false);
			return;
		}
		const timerId = window.setTimeout(() => {
			if (isOfferCurrentlyActive({
				is_enabled: offerIsEnabled,
				start_at: offerStartAt,
				expires_at: offerExpiresAt
			}) && dismissedOfferId !== offerId) setIsOpen(true);
		}, POPUP_DELAY_MS);
		return () => window.clearTimeout(timerId);
	}, [
		offerId,
		offerIsEnabled,
		offerStartAt,
		offerExpiresAt,
		dismissedOfferId
	]);
	(0, import_react.useEffect)(() => {
		if (!isOpen) return void 0;
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		const onKeyDown = (event) => {
			if (event.key === "Escape") dismissPopup();
		};
		window.addEventListener("keydown", onKeyDown);
		return () => {
			document.body.style.overflow = previousOverflow;
			window.removeEventListener("keydown", onKeyDown);
		};
	}, [isOpen, dismissPopup]);
	if (!isOpen || !offer || !isOfferCurrentlyActive(offer)) return null;
	const isFestival = offer.category === "festival";
	const festiveMode = getActiveFestiveMode();
	const theme = getFestiveOfferTheme(isFestival, festiveMode);
	const rewardLabel = formatOfferRewardLabel(offer);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": "promo-offer-title",
		className: "fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-300",
		onClick: dismissPopup,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `relative w-full max-w-3xl rounded-2xl shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)] animate-in zoom-in-95 fade-in duration-300 ${theme.popupBorderClass}`,
			onClick: (event) => event.stopPropagation(),
			children: [
				isFestival && festiveMode !== "none" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": "true",
					className: "pointer-events-none absolute -top-6 -right-4 z-40 rotate-[18deg]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SantaHatIcon, { className: "h-11 w-11 drop-shadow-[0_6px_14px_rgba(0,0,0,0.7)]" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: dismissPopup,
					"aria-label": "Close promotional popup",
					className: "absolute top-3.5 right-3.5 z-30 grid h-9 w-9 place-items-center rounded-full border border-border/80 bg-background/80 backdrop-blur-sm text-muted-foreground hover:text-foreground hover:border-silver transition-colors",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid md:grid-cols-12 max-h-[92vh] overflow-y-auto md:overflow-hidden rounded-2xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative md:col-span-5 min-h-[180px] md:min-h-[460px] overflow-hidden bg-black",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SafeImage, {
								src: hero_default,
								alt: "Muscle Flex Fitness Club",
								fallbackSrc: hero_default,
								className: "absolute inset-0 h-full w-full object-cover object-center scale-105"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `absolute inset-0 ${theme.popupLeftOverlayClass}` }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative z-10 h-full p-6 flex flex-col justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SafeImage, {
											src: logo_default,
											alt: "Muscle Flex",
											fallbackSrc: LOGO_FALLBACK_SRC,
											className: "h-9 w-9 rounded-full ring-1 ring-silver/40 object-cover"
										}), isFestival && festiveMode !== "none" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SantaHatIcon, { className: "absolute -top-2.5 -right-2 h-5 w-5 rotate-12" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "leading-tight",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-display text-sm tracking-[0.22em] text-foreground",
											children: "MUSCLE FLEX"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-display text-[9px] tracking-[0.35em] text-silver",
											children: "FITNESS CLUB"
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-8 md:mt-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `font-display text-[10px] tracking-[0.35em] uppercase ${theme.subtitleClass}`,
											children: isFestival && festiveMode === "christmas" ? "Christmas Celebration Drop" : isFestival && festiveMode === "new-year" ? "New Year Celebration Drop" : isFestival ? "Limited Festival Drop" : "Exclusive Member Drop"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `mt-1.5 font-display text-4xl sm:text-5xl md:text-6xl uppercase leading-[0.9] ${theme.rewardTextClass}`,
											children: rewardLabel
										}),
										offer.discount_type !== "benefit" && offer.benefit_description ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: `mt-2 text-xs font-medium tracking-wide ${theme.benefitTextClass}`,
											children: ["+ ", offer.benefit_description]
										}) : null
									]
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative md:col-span-7 p-6 sm:p-8 md:p-9 flex flex-col justify-between",
						children: [
							isFestival && theme.popupGlowClass && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `pointer-events-none absolute inset-0 ${theme.popupGlowClass}` }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative z-10",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FestiveOfferBadge, {
										isFestival,
										mode: festiveMode,
										regularLabel: "Featured Offer",
										festivalLabel: "Festival Special"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										id: "promo-offer-title",
										className: "mt-4 font-display text-3xl sm:text-4xl uppercase tracking-wide text-foreground leading-[0.95] pr-6",
										children: offer.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-sm text-muted-foreground leading-relaxed line-clamp-3",
										children: offer.description
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-6 rounded-xl border border-border/80 bg-background/50 p-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2 mb-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-display text-[10px] tracking-[0.25em] uppercase text-muted-foreground",
												children: "Offer Ends In"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] text-muted-foreground",
												children: formatIstDateTime(offer.expires_at)
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountdownTimer, {
											expiresAt: offer.expires_at,
											variant: isFestival ? "festival" : "popup",
											festiveMode,
											compact: true,
											onExpire: () => {
												setIsOpen(false);
												onOfferExpired();
											}
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative z-10 mt-6 space-y-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										dismissPopup();
										onClaimOffer(offer);
									},
									className: `w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-md font-display text-sm tracking-[0.25em] uppercase transition-all duration-300 ${theme.ctaClass}`,
									children: ["Unlock & Claim Offer ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: dismissPopup,
									className: "w-full py-2 text-center font-display text-[11px] tracking-[0.25em] uppercase text-muted-foreground hover:text-foreground transition-colors",
									children: "No thanks, continue browsing"
								})]
							})
						]
					})]
				})
			]
		})
	});
}
function FloatingOfferCounter({ offers, onClaimOffer, onOfferExpired }) {
	const [isMinimized, setIsMinimized] = (0, import_react.useState)(false);
	const activeOffers = offers.filter((offer) => isOfferCurrentlyActive(offer));
	if (activeOffers.length === 0) return null;
	const targetOffer = activeOffers.find((offer) => offer.category === "festival") ?? activeOffers.find((offer) => offer.category === "regular") ?? activeOffers[0];
	if (!targetOffer) return null;
	const isFestival = targetOffer.category === "festival";
	const festiveMode = getActiveFestiveMode();
	const theme = getFestiveOfferTheme(isFestival, festiveMode);
	const rewardLabel = formatOfferRewardLabel(targetOffer);
	const liveLabel = isFestival && festiveMode === "christmas" ? "Christmas Offer Live" : isFestival && festiveMode === "new-year" ? "New Year Offer Live" : isFestival ? "Festive Offer Live" : "Offer Live";
	if (isMinimized) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => setIsMinimized(false),
			"aria-label": "Expand live offer counter",
			className: `flex items-center gap-2.5 rounded-full px-3.5 py-2 backdrop-blur-lg border shadow-2xl transition-all duration-300 hover:scale-[1.02] ${theme.counterPillClass}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "relative flex h-2 w-2 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${theme.counterDotClass}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `relative inline-flex rounded-full h-2 w-2 ${theme.counterDotClass}` })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: `font-display text-xs tracking-widest uppercase ${theme.rewardTextClass}`,
					children: rewardLabel
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountdownTimer, {
					expiresAt: targetOffer.expires_at,
					variant: isFestival ? "festival" : "regular",
					festiveMode,
					inline: true,
					onExpire: onOfferExpired
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "h-3.5 w-3.5 text-muted-foreground" })
			]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
		"aria-label": "Live promotional offer countdown",
		className: `fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 w-[250px] sm:w-[276px] max-w-[calc(100vw-6.5rem)] rounded-xl backdrop-blur-lg border p-3.5 transition-all duration-300 ${theme.counterCardClass}`,
		children: [
			isFestival && festiveMode !== "none" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "pointer-events-none absolute -top-5 -right-4 z-20 rotate-[18deg]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SantaHatIcon, { className: "h-9 w-9 drop-shadow-[0_4px_10px_rgba(0,0,0,0.65)]" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "relative flex h-2 w-2 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${theme.counterDotClass}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `relative inline-flex rounded-full h-2 w-2 ${theme.counterDotClass}` })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `inline-flex items-center gap-1 font-display text-[10px] tracking-[0.22em] uppercase truncate ${theme.subtitleClass}`,
						children: isFestival ? festiveMode === "christmas" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SantaHatIcon, { className: "h-3.5 w-3.5 shrink-0" }),
							" ",
							liveLabel
						] }) : festiveMode === "new-year" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartyPopper, { className: "h-3 w-3 shrink-0" }),
							" ",
							liveLabel
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3 w-3 shrink-0" }),
							" ",
							liveLabel
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: "h-3 w-3 shrink-0" }),
							" ",
							liveLabel
						] })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setIsMinimized(true),
					"aria-label": "Minimize offer counter",
					className: "p-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors shrink-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minimize2, { className: "h-3.5 w-3.5" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-2 flex items-baseline justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "font-display text-sm uppercase tracking-wider text-foreground truncate",
					children: targetOffer.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `font-display text-base shrink-0 ${theme.rewardTextClass}`,
					children: rewardLabel
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2.5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountdownTimer, {
					expiresAt: targetOffer.expires_at,
					variant: isFestival ? "festival" : "regular",
					festiveMode,
					compact: true,
					onExpire: onOfferExpired
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => onClaimOffer(targetOffer),
				className: `mt-2.5 w-full inline-flex items-center justify-center gap-1.5 rounded-md py-1.5 px-3 font-display text-[11px] tracking-[0.2em] uppercase transition-all ${theme.counterCtaClass}`,
				children: ["Claim Now ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-3.5 w-3.5" })]
			})
		]
	});
}
var TESTI = [
	{
		name: "Asavari Gamare",
		role: "Reviewed a month ago",
		quote: "The energy here is unmatched. The coaches push you the right way and the equipment is top-tier."
	},
	{
		name: "Pavan Khairnar",
		role: "Local Guide · 8 reviews · 10 photos · 2 months ago",
		quote: "Walked in nervous, walked out hooked. The team made strength training accessible and the atmosphere is genuinely motivating."
	},
	{
		name: "Aavishkar Kolambe",
		role: "3 reviews · 2 months ago",
		quote: "Hands down the most disciplined gym in Dadar. Programming is solid, equipment well-maintained. Highly recommend."
	}
];
function Testimonials() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "testimonials",
		className: "relative py-28 bg-gradient-dark",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-5 sm:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center max-w-2xl mx-auto mb-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "reveal section-label mb-6 justify-center",
					children: "Voices from the Floor"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "reveal font-display text-5xl sm:text-6xl uppercase leading-[0.95]",
					children: ["What members ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-metal",
						children: "say."
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid md:grid-cols-3 gap-6",
				children: TESTI.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
					className: "reveal glass rounded-lg p-8 flex flex-col",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex gap-1 text-silver",
							children: Array.from({ length: 5 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-4 w-4 fill-current" }, i))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", {
							className: "mt-6 text-lg leading-relaxed text-foreground",
							children: [
								"“",
								t.quote,
								"”"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
							className: "mt-8 pt-6 border-t border-border",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-display tracking-wider uppercase",
								children: t.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground mt-1",
								children: t.role
							})]
						})
					]
				}, t.name))
			})]
		})
	});
}
var FAQS = [
	{
		q: "Where is Muscle Flex Fitness Club located?",
		a: "We're at Shop No 22, Shivshakti Hsg Soc, Ground Floor, SK Bole Rd, Agar Bazar, beside Sahakari Bhandar Mall, Dadar (West), Mumbai 400028."
	},
	{
		q: "What are the membership plans and additional charges?",
		a: "Transformation plans are ₹3,999/- (1 Month), ₹8,999/- (3 Months), ₹13,999/- (6 Months), and ₹21,999/- (12 Months). Freezing charges are ₹1,000/- per month and membership transfer charges are ₹2,000/-. Refer 2 people for an annual membership to earn a ₹500 reward."
	},
	{
		q: "Who are your coaches and is personal training available?",
		a: "Yes — we offer both general coaching and personal training across Morning (Shardul Hariyan, Pratik Sawant, Omkar Shendge) and Evening (Dipesh Chavan, Arinjay Kamble, Aman Jadhav) batches for strength, weight loss, muscle gain, CrossFit and athletic performance."
	},
	{
		q: "What facilities and steam room timings are included?",
		a: "The fully air-conditioned floor includes 15 advance power machines, 6 cardio machines, a 50 kg dumbbell zone, CrossFit/functional area, separate lockers & changing rooms, purified drinking water, free Wi-Fi and 24×7 CCTV. Steam room access is on Fridays for Men and Saturdays for Women."
	},
	{
		q: "What are your timings?",
		a: "Mon–Sat: 5:30 AM – 12:00 AM. Sunday: 10:00 AM – 4:00 PM. Holiday timings may vary — please call to confirm."
	}
];
function FAQ() {
	const [open, setOpen] = (0, import_react.useState)(0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "faq",
		className: "py-20 sm:py-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-4xl px-5 sm:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center mb-10 sm:mb-14",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "reveal section-label mb-5 sm:mb-6 justify-center",
					children: "FAQ"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "reveal font-display text-4xl sm:text-5xl lg:text-6xl uppercase leading-[0.95]",
					children: ["Questions, ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-metal",
						children: "answered."
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-3",
				children: FAQS.map((f, i) => {
					const isOpen = open === i;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "reveal",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `border rounded-lg overflow-hidden transition-all duration-300 ${isOpen ? "border-silver/40 bg-card" : "border-border bg-card/40"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-expanded": isOpen,
								onClick: () => setOpen(isOpen ? null : i),
								className: "w-full flex items-center justify-between gap-4 sm:gap-6 p-4 sm:p-6 text-left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-sm sm:text-lg tracking-wider uppercase",
									children: f.q
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `h-5 w-5 shrink-0 text-silver transition-transform duration-300 ${isOpen ? "rotate-180" : ""}` })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `grid transition-all duration-500 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "overflow-hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "px-4 sm:px-6 pb-4 sm:pb-6 text-sm sm:text-base text-muted-foreground leading-relaxed",
										children: f.a
									})
								})
							})]
						})
					}, i);
				})
			})]
		})
	});
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var Input = import_react.forwardRef(({ className, type, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		type,
		className: cn("flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Input.displayName = "Input";
var Textarea = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Textarea.displayName = "Textarea";
var contactPlanOptions = [
	{
		label: "1 Month (₹3,999)",
		value: "1-month"
	},
	{
		label: "3 Months (₹8,999)",
		value: "3-months"
	},
	{
		label: "6 Months (₹13,999)",
		value: "6-months"
	},
	{
		label: "12 Months (₹21,999)",
		value: "12-months"
	},
	{
		label: "Not sure yet",
		value: "unsure"
	}
];
function getInitialContactState() {
	return {
		full_name: "",
		email: "",
		phone: "",
		message: "",
		preferred_plan: ""
	};
}
function getAnalyticsContext() {
	if (typeof window === "undefined") return {
		page_url: "",
		referrer: "",
		utm_source: "",
		utm_medium: "",
		utm_campaign: ""
	};
	const params = new URLSearchParams(window.location.search);
	return {
		page_url: window.location.href,
		referrer: document.referrer,
		utm_source: params.get("utm_source") ?? "",
		utm_medium: params.get("utm_medium") ?? "",
		utm_campaign: params.get("utm_campaign") ?? ""
	};
}
function mapFieldErrors(errors) {
	const mapped = {};
	for (const issue of errors) {
		const field = issue.path[0];
		if (typeof field === "string" && field in getInitialContactState()) mapped[field] = issue.message;
	}
	return mapped;
}
function Contact({ offers = [], selectedOfferId = null, onSelectOfferId, onOfferInvalidated }) {
	const [formState, setFormState] = (0, import_react.useState)(getInitialContactState());
	const [errors, setErrors] = (0, import_react.useState)({});
	const [isSubmitting, setIsSubmitting] = (0, import_react.useState)(false);
	const [honeypot, setHoneypot] = (0, import_react.useState)("");
	const [offerAlert, setOfferAlert] = (0, import_react.useState)(null);
	const submissionLockRef = (0, import_react.useRef)(false);
	const selectedOffer = selectedOfferId ? offers.find((offer) => offer.id === selectedOfferId) ?? null : null;
	const updateField = (field, value) => {
		const nextValue = field === "phone" ? value.replace(/\D/g, "").slice(0, 10) : value;
		setFormState((current) => ({
			...current,
			[field]: nextValue
		}));
		if (errors[field]) setErrors((current) => ({
			...current,
			[field]: void 0
		}));
	};
	const validateField = (field) => {
		const value = formState[field];
		if (!value.trim()) return;
		const result = leadFormSchema.shape[field].safeParse(value);
		setErrors((current) => ({
			...current,
			[field]: result.success ? void 0 : result.error.issues[0]?.message
		}));
	};
	const submitForm = async (event) => {
		event.preventDefault();
		if (submissionLockRef.current || isSubmitting) return;
		setErrors({});
		setOfferAlert(null);
		const analytics = getAnalyticsContext();
		const activeOfferId = selectedOfferId ?? void 0;
		const parsed = leadFormSchema.safeParse({
			...formState,
			offer_id: activeOfferId,
			source: activeOfferId ? "website-offer-claim" : "website-contact-form",
			...analytics,
			honeypot
		});
		if (!parsed.success) {
			setErrors(mapFieldErrors(parsed.error.issues));
			toast.error("Please fix the highlighted fields.");
			return;
		}
		submissionLockRef.current = true;
		setIsSubmitting(true);
		try {
			const result = await submitEnquiry({ data: {
				...parsed.data,
				offer_id: activeOfferId,
				source: activeOfferId ? "website-offer-claim" : "website-contact-form",
				...analytics,
				honeypot
			} });
			if (!result.ok) {
				if (result.offerInvalid) {
					const message = result.error ?? "This offer is no longer active or has expired. Please clear it or choose another.";
					setOfferAlert(message);
					onSelectOfferId?.(null);
					onOfferInvalidated?.();
					toast.error(message);
					return;
				}
				if (result.fieldErrors) {
					const mappedErrors = {};
					for (const [field, messages] of Object.entries(result.fieldErrors)) if (field in getInitialContactState() && messages?.[0]) mappedErrors[field] = messages[0];
					setErrors(mappedErrors);
				}
				throw new Error(result.error ?? "Unable to submit your enquiry right now.");
			}
			toast.success(selectedOffer ? `Thanks! Your enquiry for "${selectedOffer.title}" has been sent.` : "Thanks. Your enquiry has been sent.");
			setFormState(getInitialContactState());
			setHoneypot("");
			setOfferAlert(null);
			onSelectOfferId?.(null);
		} catch (error) {
			console.error(error);
			toast.error(error instanceof Error ? error.message : "Something went wrong. Please try again.");
		} finally {
			submissionLockRef.current = false;
			setIsSubmitting(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "contact",
		className: "relative py-28 bg-secondary/20 border-t border-border",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-2 gap-12",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "reveal section-label mb-6",
					children: "Get in Touch"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "reveal font-display text-5xl sm:text-6xl uppercase leading-[0.95]",
					children: [
						"Visit us. ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-metal",
							children: "Train with us."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "reveal mt-6 text-muted-foreground max-w-md",
					children: "Drop by the club or send a message — we'll get back the same day with membership details and a tour."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "reveal mt-10 space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `tel:${PHONE}`,
							className: "flex items-start gap-4 group",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid h-11 w-11 place-items-center rounded-md border border-border bg-card group-hover:border-silver transition-colors",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-display text-xs tracking-[0.3em] uppercase text-muted-foreground",
								children: "Phone"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1 text-foreground",
								children: PHONE_DISPLAY
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: WHATSAPP,
							target: "_blank",
							rel: "noreferrer",
							className: "flex items-start gap-4 group",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid h-11 w-11 place-items-center rounded-md border border-border bg-card group-hover:border-silver transition-colors",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-display text-xs tracking-[0.3em] uppercase text-muted-foreground",
								children: "WhatsApp"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1 text-foreground",
								children: WHATSAPP_DISPLAY
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `mailto:${EMAIL}`,
							className: "flex items-start gap-4 group",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid h-11 w-11 place-items-center rounded-md border border-border bg-card group-hover:border-silver transition-colors",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "h-4 w-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-display text-xs tracking-[0.3em] uppercase text-muted-foreground",
								children: "Email"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1 text-foreground",
								children: EMAIL
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: INSTAGRAM,
							target: "_blank",
							rel: "noreferrer",
							className: "flex items-start gap-4 group",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid h-11 w-11 place-items-center rounded-md border border-border bg-card group-hover:border-silver transition-colors",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, { className: "h-4 w-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-display text-xs tracking-[0.3em] uppercase text-muted-foreground",
								children: "Instagram"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1 text-foreground",
								children: INSTAGRAM_HANDLE
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid h-11 w-11 place-items-center rounded-md border border-border bg-card",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-display text-xs tracking-[0.3em] uppercase text-muted-foreground",
								children: "Address"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1 text-foreground max-w-sm",
								children: ADDRESS
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid h-11 w-11 place-items-center rounded-md border border-border bg-card",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-display text-xs tracking-[0.3em] uppercase text-muted-foreground",
									children: "Hours"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-1 text-foreground",
									children: "Mon–Sat 5:30 AM – 12:00 AM"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-1 text-foreground",
									children: "Sun 10:00 AM – 4:00 PM"
								})
							] })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "reveal mt-10 rounded-lg overflow-hidden border border-border",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
						title: "Muscle Flex Fitness Club location",
						src: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3772.0130706512186!2d72.8329219!3d19.0191457!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7cf6bb23878c3%3A0x8834319da17b5038!2sMUSCLE%20FLEX%20FITNESS%20CLUB!5e0!3m2!1sen!2sin!4v1798361419491!5m2!1sen!2sin",
						width: "100%",
						height: "260",
						style: { border: 0 },
						allowFullScreen: true,
						loading: "lazy",
						referrerPolicy: "no-referrer-when-downgrade",
						className: "block w-full"
					})
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: submitForm,
				noValidate: true,
				className: "reveal glass rounded-lg p-8 sm:p-10 self-start",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display text-2xl uppercase tracking-wider",
						children: "Send a Message"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted-foreground",
						children: "We’ll respond with membership details and next steps."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 space-y-5",
						children: [
							offerAlert && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg border border-amber-400/40 bg-amber-500/10 p-3.5 text-xs text-amber-200 flex items-start gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-4 w-4 text-amber-300 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: offerAlert })]
							}),
							selectedOffer && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `rounded-lg border p-4 flex items-start justify-between gap-3 ${selectedOffer.category === "festival" ? "border-amber-400/45 bg-amber-500/10" : "border-silver/35 bg-secondary/40"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "inline-flex items-center gap-1.5 font-display text-[10px] tracking-[0.25em] uppercase text-silver",
											children: selectedOffer.category === "festival" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3 w-3 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-amber-300",
												children: "Claiming Festival Offer"
											})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Claiming Club Offer" })] })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-display text-lg uppercase tracking-wide text-foreground",
											children: selectedOffer.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: `text-xs font-medium ${selectedOffer.category === "festival" ? "text-amber-200" : "text-silver"}`,
											children: [formatOfferRewardLabel(selectedOffer), selectedOffer.discount_type !== "benefit" && selectedOffer.benefit_description ? ` · ${selectedOffer.benefit_description}` : ""]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										setOfferAlert(null);
										onSelectOfferId?.(null);
									},
									"aria-label": "Remove selected offer",
									className: "p-1.5 rounded-md border border-border text-muted-foreground hover:text-foreground hover:border-silver transition-colors shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" })
								})]
							}),
							offers.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "offer_id",
								className: "font-display text-xs tracking-[0.3em] uppercase text-muted-foreground",
								children: "Apply Promotional Offer (Optional)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								id: "offer_id",
								name: "offer_id",
								value: selectedOfferId ?? "",
								onChange: (event) => {
									setOfferAlert(null);
									onSelectOfferId?.(event.target.value || null);
								},
								className: "mt-2 w-full bg-background/60 border border-border rounded-md px-4 py-3 text-foreground focus:outline-none focus:border-silver transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									className: "bg-card text-foreground",
									children: "No promotional offer selected"
								}), offers.map((offer) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: offer.id,
									className: "bg-card text-foreground",
									children: [
										offer.title,
										" (",
										formatOfferRewardLabel(offer),
										")"
									]
								}, offer.id))]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								name: "full_name",
								label: "Full Name",
								value: formState.full_name,
								onChange: (value) => updateField("full_name", value),
								onBlur: () => validateField("full_name"),
								required: true,
								error: errors.full_name,
								autoComplete: "name"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								name: "email",
								label: "Email",
								type: "email",
								value: formState.email,
								onChange: (value) => updateField("email", value),
								onBlur: () => validateField("email"),
								required: true,
								error: errors.email,
								autoComplete: "email",
								maxLength: 254,
								placeholder: "you@example.com"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								name: "phone",
								label: "Mobile Number",
								type: "tel",
								inputMode: "numeric",
								value: formState.phone,
								onChange: (value) => updateField("phone", value),
								onBlur: () => validateField("phone"),
								required: true,
								error: errors.phone,
								autoComplete: "tel-national",
								maxLength: 10,
								placeholder: "10-digit mobile number"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "preferred_plan",
								className: "font-display text-xs tracking-[0.3em] uppercase text-muted-foreground",
								children: "Preferred Plan"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								id: "preferred_plan",
								name: "preferred_plan",
								value: formState.preferred_plan,
								onChange: (event) => setFormState((current) => ({
									...current,
									preferred_plan: event.target.value
								})),
								className: "mt-2 w-full bg-background/60 border border-border rounded-md px-4 py-3 text-foreground focus:outline-none focus:border-silver transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "Select a plan"
								}), contactPlanOptions.map((plan) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: plan.value,
									children: plan.label
								}, plan.value))]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "message",
									className: "font-display text-xs tracking-[0.3em] uppercase text-muted-foreground",
									children: "Your Message"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									id: "message",
									name: "message",
									rows: 4,
									value: formState.message,
									onChange: (event) => setFormState((current) => ({
										...current,
										message: event.target.value
									})),
									className: "mt-2 resize-none bg-background/60",
									placeholder: "I’d like to know about membership plans..."
								}),
								errors.message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-red-400",
									children: errors.message
								}) : null
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								name: "website",
								value: honeypot,
								onChange: (event) => setHoneypot(event.target.value),
								tabIndex: -1,
								autoComplete: "off",
								"aria-hidden": "true",
								className: "absolute left-[-9999px] h-px w-px opacity-0"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "submit",
						disabled: isSubmitting,
						className: "btn-primary mt-8 w-full disabled:opacity-60",
						children: [
							isSubmitting ? "Sending..." : "Send Enquiry",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })
						]
					}),
					errors.form ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm text-red-400 text-center",
						children: errors.form
					}) : null
				]
			})]
		})
	});
}
function Field({ name, label, type = "text", inputMode, required, value, onChange, onBlur, error, autoComplete, maxLength, placeholder }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
			htmlFor: name,
			className: "font-display text-xs tracking-[0.3em] uppercase text-muted-foreground",
			children: label
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
			id: name,
			name,
			type,
			inputMode,
			required,
			value,
			onChange: (event) => onChange(event.target.value),
			onBlur,
			autoComplete,
			maxLength,
			placeholder,
			"aria-invalid": Boolean(error),
			className: "mt-2 bg-background/60"
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm text-red-400",
			children: error
		}) : null
	] });
}
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "bg-[oklch(0.08_0_0)] border-t border-border pt-20 pb-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-5 sm:px-8 grid md:grid-cols-4 gap-12",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SafeImage, {
							src: logo_default,
							alt: "",
							className: "h-12 w-12 rounded-full ring-1 ring-silver/30",
							fallbackSrc: LOGO_FALLBACK_SRC
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "leading-tight",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-display tracking-[0.18em]",
								children: "MUSCLE FLEX"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-display text-[10px] tracking-[0.4em] text-muted-foreground",
								children: "FITNESS CLUB"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 text-sm text-muted-foreground leading-relaxed",
						children: "Strength. Discipline. Transformation. — Built in Dadar, Mumbai."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "font-display text-xs tracking-[0.3em] uppercase text-silver",
					children: "Quick Links"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-5 space-y-3 text-sm",
					children: NAV.slice(0, 5).map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `#${n.id}`,
						className: "text-muted-foreground hover:text-foreground transition-colors",
						children: n.label
					}) }, n.id))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "font-display text-xs tracking-[0.3em] uppercase text-silver",
					children: "Contact"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-5 space-y-3 text-sm text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex gap-2 text-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4 mt-0.5 shrink-0 text-muted-foreground" }),
								" ",
								PHONE_DISPLAY
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: WHATSAPP,
							target: "_blank",
							rel: "noreferrer",
							className: "flex gap-2 text-foreground hover:text-silver transition-colors",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4 mt-0.5 shrink-0 text-muted-foreground" }),
								" ",
								WHATSAPP_DISPLAY
							]
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4 mt-0.5 shrink-0" }), " SK Bole Rd, Dadar West, Mumbai 400028"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `mailto:${EMAIL}`,
							className: "flex gap-2 text-foreground hover:text-silver transition-colors",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "h-4 w-4 mt-0.5 shrink-0 text-muted-foreground" }),
								" ",
								EMAIL
							]
						}) })
					]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display text-xs tracking-[0.3em] uppercase text-silver",
						children: "Hours"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-5 space-y-2 text-sm text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Mon–Sat · 5:30 AM – 12:00 AM" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Sunday · 10:00 AM – 4:00 PM" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 flex gap-3",
						children: [
							{
								Icon: Instagram,
								href: INSTAGRAM,
								label: "Instagram"
							},
							{
								Icon: Facebook,
								href: "#",
								label: "Facebook"
							},
							{
								Icon: MessageCircle,
								href: WHATSAPP,
								label: "WhatsApp"
							}
						].map(({ Icon, href, label }, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href,
							target: "_blank",
							rel: "noreferrer",
							"aria-label": label,
							className: "grid h-10 w-10 place-items-center rounded-md border border-border text-muted-foreground hover:text-foreground hover:border-silver transition-all",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4" })
						}, i))
					})
				] })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-5 sm:px-8 mt-16 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				"© ",
				(/* @__PURE__ */ new Date()).getFullYear(),
				" Muscle Flex Fitness Club. All rights reserved."
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "font-display tracking-[0.3em] uppercase",
				children: "Strength · Discipline · Transformation"
			})]
		})]
	});
}
function FloatingWhatsApp() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
		href: WHATSAPP,
		target: "_blank",
		rel: "noreferrer",
		"aria-label": "Chat on WhatsApp",
		className: "fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-foreground text-background shadow-2xl hover:scale-110 transition-transform duration-300",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-6 w-6" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-0 rounded-full animate-ping bg-foreground/30" })]
	});
}
function HomePage() {
	useReveal();
	const { activeOffers: loaderOffers, galleryImages: loaderGalleryImages } = Route.useLoaderData();
	const queryClient = useQueryClient();
	const [selectedOfferId, setSelectedOfferId] = (0, import_react.useState)(null);
	const { data: activeOffers = [] } = useQuery({
		queryKey: ["active-offers"],
		queryFn: () => getActiveOffers(),
		initialData: loaderOffers,
		staleTime: 0,
		refetchOnMount: "always",
		refetchInterval: 6e4,
		refetchOnWindowFocus: true
	});
	const { data: galleryImages = [] } = useQuery({
		queryKey: ["gallery-images"],
		queryFn: () => getPublishedGalleryImages(),
		initialData: loaderGalleryImages,
		staleTime: 0,
		refetchOnMount: "always",
		refetchInterval: 6e4,
		refetchOnWindowFocus: true
	});
	const featuredOffer = activeOffers[0] ?? null;
	const invalidateOffers = (0, import_react.useCallback)(() => {
		queryClient.invalidateQueries({ queryKey: ["active-offers"] });
	}, [queryClient]);
	const handleClaimOffer = (0, import_react.useCallback)((offer) => {
		setSelectedOfferId(offer.id);
		if (typeof document !== "undefined") {
			document.getElementById("contact")?.scrollIntoView({
				behavior: "smooth",
				block: "start"
			});
			window.setTimeout(() => {
				document.getElementById("full_name")?.focus({ preventScroll: true });
			}, 450);
		}
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background text-foreground overflow-x-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Nav, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stats, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(About, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Services, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coaches, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Membership, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OffersSection, {
				offers: activeOffers,
				onClaimOffer: handleClaimOffer,
				onOfferExpired: invalidateOffers
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gallery, { images: galleryImages }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Testimonials, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FAQ, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Contact, {
				offers: activeOffers,
				selectedOfferId,
				onSelectOfferId: setSelectedOfferId,
				onOfferInvalidated: invalidateOffers
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FloatingOfferCounter, {
				offers: activeOffers,
				onClaimOffer: handleClaimOffer,
				onOfferExpired: invalidateOffers
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FloatingWhatsApp, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfferPopup, {
				offer: featuredOffer,
				onClaimOffer: handleClaimOffer,
				onOfferExpired: invalidateOffers
			})
		]
	});
}
//#endregion
export { HomePage as component };
