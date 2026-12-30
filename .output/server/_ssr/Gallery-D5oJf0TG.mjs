import { n as __toESM } from "../_runtime.mjs";
import { a as isOfferCurrentlyActive, n as formatOfferRewardLabel, t as formatIstDateTime } from "./offer-utils-YSBODAAC.mjs";
import { d as getGalleryTileClass } from "./gallery-utils-Cq0HSEeN.mjs";
import { f as hero_default, o as getActiveFestiveMode, u as getFestiveOfferTheme } from "./gallery-server-DkzdfpU3.mjs";
import { a as require_react, i as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { C as PartyPopper, F as Image, Q as ChevronLeft, W as Expand, Z as ChevronRight, at as ArrowRight, l as Tag, m as Sparkles, n as X, nt as CalendarClock } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Gallery-D5oJf0TG.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function useReveal() {
	(0, import_react.useEffect)(() => {
		const els = document.querySelectorAll(".reveal");
		const io = new IntersectionObserver((entries) => {
			entries.forEach((e) => {
				if (e.isIntersecting) {
					const el = e.target;
					el.classList.add("in-view");
					el.dataset.reveal = "visible";
					io.unobserve(el);
				}
			});
		}, { threshold: .12 });
		els.forEach((el) => io.observe(el));
		return () => io.disconnect();
	}, []);
}
function SantaHatIcon({ className = "h-4 w-4" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		fill: "none",
		"aria-hidden": "true",
		className,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M4 15C5.5 8.5 11.5 4.5 18 6.5C19.5 7 20.5 8.3 20.5 9.8C19 9.5 17.5 10.5 17.2 12L17 15H4Z",
				fill: "#dc2626"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "3",
				y: "14.5",
				width: "15",
				height: "3.6",
				rx: "1.8",
				fill: "#f8fafc"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "20.2",
				cy: "10.2",
				r: "2.1",
				fill: "#f8fafc"
			})
		]
	});
}
function FestiveOfferBadge({ isFestival, mode, regularLabel = "Club Offer", festivalLabel = "Festival Special" }) {
	if (!isFestival) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-display text-[10px] tracking-[0.25em] uppercase border bg-secondary/70 text-silver border-border",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: "h-3 w-3" }),
			" ",
			regularLabel
		]
	});
	if (mode === "christmas") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "relative inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-display text-[10px] tracking-[0.25em] uppercase border bg-red-600/20 text-red-100 border-red-400/50",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SantaHatIcon, { className: "h-3.5 w-3.5 -mt-0.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Christmas Offer" })]
	});
	if (mode === "new-year") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-display text-[10px] tracking-[0.25em] uppercase border bg-gradient-to-r from-red-600/25 to-amber-500/25 text-amber-200 border-amber-400/50",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartyPopper, { className: "h-3 w-3 text-amber-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "New Year Special" })]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-display text-[10px] tracking-[0.25em] uppercase border bg-amber-500/15 text-amber-300 border-amber-400/40",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3 w-3" }),
			" ",
			festivalLabel
		]
	});
}
function computeCountdown(expiresAt, nowMs = Date.now()) {
	const targetMs = new Date(expiresAt).getTime();
	if (Number.isNaN(targetMs)) return {
		days: 0,
		hours: 0,
		minutes: 0,
		seconds: 0,
		totalMs: 0
	};
	const totalMs = Math.max(0, targetMs - nowMs);
	const totalSeconds = Math.floor(totalMs / 1e3);
	return {
		days: Math.floor(totalSeconds / 86400),
		hours: Math.floor(totalSeconds % 86400 / 3600),
		minutes: Math.floor(totalSeconds % 3600 / 60),
		seconds: totalSeconds % 60,
		totalMs
	};
}
function CountdownTimer({ expiresAt, onExpire, variant = "regular", festiveMode = "none", compact = false, inline = false, disableExpireCallback = false }) {
	const [countdown, setCountdown] = (0, import_react.useState)(() => computeCountdown(expiresAt));
	const expiredNotifiedForRef = (0, import_react.useRef)(null);
	const onExpireRef = (0, import_react.useRef)(onExpire);
	(0, import_react.useEffect)(() => {
		onExpireRef.current = onExpire;
	}, [onExpire]);
	(0, import_react.useEffect)(() => {
		const sync = () => {
			const next = computeCountdown(expiresAt);
			setCountdown(next);
			if (next.totalMs <= 0 && !disableExpireCallback && expiredNotifiedForRef.current !== expiresAt) {
				expiredNotifiedForRef.current = expiresAt;
				onExpireRef.current?.();
			}
			return next.totalMs;
		};
		if (sync() <= 0) return;
		const timerId = window.setInterval(() => {
			if (sync() <= 0) window.clearInterval(timerId);
		}, 1e3);
		return () => window.clearInterval(timerId);
	}, [expiresAt, disableExpireCallback]);
	const segments = [
		{
			label: "Days",
			value: countdown.days
		},
		{
			label: "Hrs",
			value: countdown.hours
		},
		{
			label: "Min",
			value: countdown.minutes
		},
		{
			label: "Sec",
			value: countdown.seconds
		}
	];
	const isFestival = variant === "festival";
	const boxClass = isFestival && festiveMode === "christmas" ? "bg-red-500/10 border-red-400/35 text-red-100" : isFestival && festiveMode === "new-year" ? "bg-gradient-to-b from-red-500/15 to-amber-500/15 border-amber-400/40 text-amber-200" : isFestival ? "bg-amber-500/10 border-amber-400/30 text-amber-200" : variant === "popup" ? "bg-background/80 border-silver/25 text-foreground" : "bg-background/70 border-border text-foreground";
	const labelClass = isFestival && festiveMode === "christmas" ? "text-red-200/80" : isFestival ? "text-amber-300/75" : "text-muted-foreground";
	if (inline) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		suppressHydrationWarning: true,
		"aria-label": "Offer countdown timer",
		className: `inline-flex items-center gap-1 font-display text-sm tracking-wider tabular-nums ${isFestival && festiveMode === "christmas" ? "text-red-100" : isFestival ? "text-amber-200" : "text-foreground"}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [String(countdown.days).padStart(2, "0"), "d"] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "opacity-50",
				children: ":"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [String(countdown.hours).padStart(2, "0"), "h"] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "opacity-50",
				children: ":"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [String(countdown.minutes).padStart(2, "0"), "m"] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "opacity-50",
				children: ":"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [String(countdown.seconds).padStart(2, "0"), "s"] })
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `grid grid-cols-4 ${compact ? "gap-1.5" : "gap-2 sm:gap-2.5"}`,
		"aria-label": "Offer countdown timer",
		children: segments.map((segment) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `rounded-md border text-center ${boxClass} ${compact ? "px-1.5 py-1.5" : "px-2 py-2.5"}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				suppressHydrationWarning: true,
				className: `font-display leading-none tabular-nums ${compact ? "text-lg sm:text-xl" : "text-xl sm:text-2xl"}`,
				children: String(segment.value).padStart(2, "0")
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `mt-1 font-display uppercase tracking-[0.2em] ${labelClass} ${compact ? "text-[9px]" : "text-[10px]"}`,
				children: segment.label
			})]
		}, segment.label))
	});
}
function OfferCard({ offer, onClaimOffer, onExpire, isPreview = false }) {
	const isFestival = offer.category === "festival";
	const festiveMode = getActiveFestiveMode();
	const theme = getFestiveOfferTheme(isFestival, festiveMode);
	const rewardLabel = formatOfferRewardLabel(offer);
	const isCurrentlyActive = isOfferCurrentlyActive(offer);
	const canClaim = isPreview || isCurrentlyActive;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: `group relative flex flex-col justify-between rounded-xl p-7 sm:p-8 transition-all duration-500 hover:-translate-y-1 ${theme.cardClass}`,
		children: [
			isFestival && theme.cardGlowClass && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `pointer-events-none absolute inset-0 overflow-hidden rounded-xl ${theme.cardGlowClass}` }),
			isFestival && festiveMode !== "none" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "pointer-events-none absolute -top-5 -right-3.5 z-20 rotate-[18deg]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SantaHatIcon, { className: "h-10 w-10 drop-shadow-[0_4px_10px_rgba(0,0,0,0.65)]" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FestiveOfferBadge, {
							isFestival,
							mode: festiveMode
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `font-display text-xs tracking-[0.2em] uppercase ${theme.subtitleClass}`,
							children: offer.discount_type === "percentage" ? "Percentage Discount" : offer.discount_type === "fixed" ? "Flat Savings" : "Member Perk"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `inline-block font-display text-4xl sm:text-5xl uppercase leading-none ${theme.rewardTextClass}`,
							children: rewardLabel
						}), offer.discount_type !== "benefit" && offer.benefit_description ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: `mt-2 text-xs font-medium tracking-wide ${theme.benefitTextClass}`,
							children: ["+ ", offer.benefit_description]
						}) : null]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mt-5 font-display text-2xl sm:text-3xl uppercase tracking-wide text-foreground",
						children: offer.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted-foreground leading-relaxed",
						children: offer.description
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 mt-8 pt-6 border-t border-border/70 space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-xs text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarClock, { className: `h-4 w-4 shrink-0 ${theme.iconAccentClass}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Valid until ", formatIstDateTime(offer.expires_at)] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountdownTimer, {
						expiresAt: offer.expires_at,
						onExpire,
						variant: offer.category,
						festiveMode,
						disableExpireCallback: isPreview
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: !canClaim,
						onClick: () => {
							if (!isPreview && canClaim) onClaimOffer?.(offer);
						},
						className: `w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md font-display text-sm tracking-[0.2em] uppercase transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none ${theme.ctaClass}`,
						children: canClaim ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Claim Offer ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })] }) : "Offer Expired"
					})
				]
			})
		]
	});
}
function SafeImage({ src, fallbackSrc, alt, ...props }) {
	const [currentSrc, setCurrentSrc] = (0, import_react.useState)(src);
	(0, import_react.useEffect)(() => {
		setCurrentSrc(src);
	}, [src]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		...props,
		src: currentSrc,
		alt,
		onError: () => {
			if (currentSrc !== fallbackSrc) setCurrentSrc(fallbackSrc);
		}
	});
}
function GalleryLightbox({ images, activeIndex, onClose, onChangeIndex }) {
	const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < images.length;
	const currentImage = isOpen ? images[activeIndex] : null;
	(0, import_react.useEffect)(() => {
		if (!isOpen || activeIndex === null) return void 0;
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		const handleKeyDown = (event) => {
			if (event.key === "Escape") onClose();
			else if (event.key === "ArrowLeft" && images.length > 1) onChangeIndex((activeIndex - 1 + images.length) % images.length);
			else if (event.key === "ArrowRight" && images.length > 1) onChangeIndex((activeIndex + 1) % images.length);
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => {
			document.body.style.overflow = previousOverflow;
			window.removeEventListener("keydown", handleKeyDown);
		};
	}, [
		isOpen,
		activeIndex,
		images.length,
		onClose,
		onChangeIndex
	]);
	if (!isOpen || !currentImage || activeIndex === null) return null;
	const goPrev = () => {
		onChangeIndex((activeIndex - 1 + images.length) % images.length);
	};
	const goNext = () => {
		onChangeIndex((activeIndex + 1) % images.length);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": currentImage.title,
		className: "fixed inset-0 z-[70] flex flex-col items-center justify-center bg-black/95 backdrop-blur-md p-4 sm:p-8 animate-in fade-in duration-200",
		onClick: onClose,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-6xl flex items-center justify-between gap-4 mb-4",
				onClick: (e) => e.stopPropagation(),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "font-display text-xs tracking-[0.25em] uppercase text-silver",
					children: [
						activeIndex + 1,
						" / ",
						images.length
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					"aria-label": "Close image preview",
					className: "grid h-10 w-10 place-items-center rounded-full border border-border bg-background/70 text-foreground hover:border-silver transition-colors",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative w-full max-w-6xl flex-1 flex items-center justify-center min-h-0",
				onClick: (e) => e.stopPropagation(),
				children: [
					images.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: goPrev,
						"aria-label": "Previous image",
						className: "absolute left-1 sm:left-3 z-20 grid h-11 w-11 place-items-center rounded-full border border-border bg-background/80 text-foreground hover:border-silver hover:bg-background transition-all",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "h-5 w-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SafeImage, {
						src: currentImage.image_url,
						fallbackSrc: hero_default,
						alt: currentImage.title,
						className: "max-h-[75vh] max-w-full w-auto h-auto object-contain rounded-lg shadow-2xl select-none"
					}),
					images.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: goNext,
						"aria-label": "Next image",
						className: "absolute right-1 sm:right-3 z-20 grid h-11 w-11 place-items-center rounded-full border border-border bg-background/80 text-foreground hover:border-silver hover:bg-background transition-all",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-5 w-5" })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-3xl text-center mt-4 space-y-1",
				onClick: (e) => e.stopPropagation(),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-xl sm:text-2xl uppercase tracking-wider text-foreground",
					children: currentImage.title
				}), currentImage.description ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground leading-relaxed",
					children: currentImage.description
				}) : null]
			})
		]
	});
}
function Gallery({ images = [], isPreview = false }) {
	const [lightboxIndex, setLightboxIndex] = (0, import_react.useState)(null);
	const visibleImages = images.slice(0, 8);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: isPreview ? void 0 : "gallery",
		className: isPreview ? "py-10" : "py-28",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-5 sm:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "section-label mb-6",
					children: "Inside the Club"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "font-display text-5xl sm:text-6xl uppercase leading-[0.95]",
					children: ["Step ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-metal",
						children: "inside."
					})]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "max-w-md text-muted-foreground",
					children: "A look at our equipment, training floors and member facilities."
				})]
			}), visibleImages.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "glass rounded-xl p-12 text-center border border-border max-w-2xl mx-auto",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto grid h-14 w-14 place-items-center rounded-full border border-border bg-background/70 text-silver",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "h-6 w-6" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mt-6 font-display text-2xl sm:text-3xl uppercase tracking-wider text-foreground",
						children: "Gallery Photos Coming Soon"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted-foreground max-w-md mx-auto leading-relaxed",
						children: "We are updating our club gallery. Drop by Muscle Flex in Dadar West for an in-person tour anytime."
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 md:grid-cols-4 auto-rows-[minmax(180px,auto)] gap-3",
				children: visibleImages.map((image, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setLightboxIndex(index),
					className: `relative overflow-hidden rounded-lg group text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-silver ${getGalleryTileClass(index, visibleImages.length)}`,
					"aria-label": `View ${image.title}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SafeImage, {
							src: image.image_url,
							alt: image.title,
							loading: "lazy",
							decoding: "async",
							className: "h-full w-full object-cover transition-transform duration-1200 ease-out group-hover:scale-110",
							fallbackSrc: hero_default
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-linear-to-t from-background/75 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid h-8 w-8 place-items-center rounded-full bg-background/70 border border-border text-silver",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Expand, { className: "h-3.5 w-3.5" })
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute inset-x-0 bottom-0 p-4 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-display text-xs tracking-[0.3em] uppercase text-silver",
								children: image.title
							})
						})
					]
				}, image.id))
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GalleryLightbox, {
			images: visibleImages,
			activeIndex: lightboxIndex,
			onClose: () => setLightboxIndex(null),
			onChangeIndex: setLightboxIndex
		})]
	});
}
//#endregion
export { SafeImage as a, OfferCard as i, FestiveOfferBadge as n, SantaHatIcon as o, Gallery as r, useReveal as s, CountdownTimer as t };
