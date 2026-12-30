import { m as createFileRoute, p as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as getPublishedGalleryImages, f as hero_default, s as getActiveOffers } from "./gallery-server-DkzdfpU3.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DX9Yj2SG.js
var PHONE = "+919326510792";
var PHONE_DISPLAY = "+91 93265 10792";
var WHATSAPP_DISPLAY = "+91 84528 89762";
var WHATSAPP = "https://wa.me/918452889762";
var EMAIL = "muscleflexfc@gmail.com";
var INSTAGRAM_HANDLE = "@muscleflexfc";
var INSTAGRAM = "https://www.instagram.com/muscleflexfc/";
var ADDRESS = "Ground Floor, Shivshakti Hsg Soc, Shop No 22, SK Bole Rd, beside Sahakari Bhandar Mall, Mumbai, Maharashtra 400028";
var NAV = [
	{
		id: "home",
		label: "Home"
	},
	{
		id: "about",
		label: "About"
	},
	{
		id: "membership",
		label: "Membership"
	},
	{
		id: "offers",
		label: "Offers"
	},
	{
		id: "services",
		label: "Services"
	},
	{
		id: "coaches",
		label: "Coaches"
	},
	{
		id: "gallery",
		label: "Gallery"
	},
	{
		id: "testimonials",
		label: "Testimonials"
	},
	{
		id: "faq",
		label: "FAQ"
	},
	{
		id: "contact",
		label: "Contact"
	}
];
var LOGO_FALLBACK_SRC = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" role="img" aria-label="Muscle Flex logo">
      <defs>
        <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="#f4efe5" />
          <stop offset="100%" stop-color="#8d8478" />
        </linearGradient>
      </defs>
      <rect width="96" height="96" rx="48" fill="#141414" />
      <circle cx="48" cy="48" r="39" fill="none" stroke="url(#g)" stroke-width="4" />
      <path d="M26 62V34h8l14 18 14-18h8v28h-8V47L48 64 34 47v15z" fill="url(#g)" />
    </svg>
  `);
var $$splitComponentImporter = () => import("./routes-CvJ9nAel.mjs");
var Route = createFileRoute("/")({
	loader: async ({ context }) => {
		const [activeOffers, galleryImages] = await Promise.all([getActiveOffers(), getPublishedGalleryImages()]);
		context.queryClient.setQueryData(["active-offers"], activeOffers);
		context.queryClient.setQueryData(["gallery-images"], galleryImages);
		return {
			activeOffers,
			galleryImages
		};
	},
	head: () => ({
		meta: [
			{ title: "Muscle Flex Fitness Club | Premium Gym in Mumbai" },
			{
				name: "description",
				content: "Join Muscle Flex Fitness Club for professional strength training, fitness coaching, muscle building, and a motivating workout environment in Dadar, Mumbai."
			},
			{
				property: "og:title",
				content: "Muscle Flex Fitness Club | Premium Gym in Mumbai"
			},
			{
				property: "og:description",
				content: "Strength. Discipline. Transformation. Premium gym in Dadar, Mumbai offering strength training, personal coaching and functional fitness."
			},
			{
				property: "og:url",
				content: "/"
			},
			{
				property: "og:image",
				content: hero_default
			},
			{
				name: "twitter:image",
				content: hero_default
			}
		],
		links: [{
			rel: "canonical",
			href: "/"
		}],
		scripts: [{
			type: "application/ld+json",
			children: JSON.stringify({
				"@context": "https://schema.org",
				"@type": "HealthClub",
				name: "Muscle Flex Fitness Club",
				image: hero_default,
				telephone: PHONE,
				address: {
					"@type": "PostalAddress",
					streetAddress: "Shop No 22, Shivshakti Hsg Soc, SK Bole Rd",
					addressLocality: "Mumbai",
					addressRegion: "Maharashtra",
					postalCode: "400028",
					addressCountry: "IN"
				}
			})
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { LOGO_FALLBACK_SRC as a, PHONE_DISPLAY as c, WHATSAPP_DISPLAY as d, INSTAGRAM_HANDLE as i, Route as l, EMAIL as n, NAV as o, INSTAGRAM as r, PHONE as s, ADDRESS as t, WHATSAPP as u };
