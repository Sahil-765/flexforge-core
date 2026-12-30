import { Check } from "lucide-react";

const PLANS = [
  {
    name: "1 Month",
    price: "₹3,999/-",
    tag: "Starter plan",
    features: [
      "Full strength & cardio access",
      "CrossFit & functional zone",
      "General trainer guidance",
      "Lockers & changing rooms",
    ],
  },
  {
    name: "3 Months",
    price: "₹8,999/-",
    tag: "Short-term transformation",
    features: [
      "Full strength & cardio access",
      "Certified trainer support",
      "Steam room (Fri Men / Sat Women)",
      "Free Wi-Fi & purified water",
    ],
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
      "Personal attention from coaches",
    ],
  },
  {
    name: "12 Months",
    price: "₹21,999/-",
    tag: "Best value",
    features: [
      "All premium club facilities",
      "Year-round coach guidance",
      "Steam room & spacious lockers",
      "Eligible for ₹500 referral reward",
    ],
  },
];

export function Membership() {
  return (
    <section
      id="membership"
      className="relative py-20 sm:py-28 bg-secondary/20 border-y border-border"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="reveal section-label mb-5 sm:mb-6 justify-center">
            Transformation Plans
          </div>
          <h2 className="reveal font-display text-4xl sm:text-5xl lg:text-6xl uppercase leading-[0.95]">
            Choose your <span className="text-metal">commitment.</span>
          </h2>
          <p className="reveal mt-4 sm:mt-5 text-sm sm:text-base text-muted-foreground">
            Invest in yourself and transform for life — all plans include top-class equipment,
            certified trainers and clean facilities.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6 pt-2">
          {PLANS.map((p) => (
            <div
              key={p.name}
              className={`reveal relative rounded-lg p-6 sm:p-7 transition-all duration-500 flex flex-col ${
                p.featured
                  ? "bg-foreground text-background xl:scale-[1.03] shadow-card"
                  : "bg-card border border-border hover:border-silver/40"
              }`}
            >
              {p.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-background text-foreground font-display text-[10px] tracking-[0.3em] uppercase rounded-full border border-silver/40 whitespace-nowrap">
                  {p.tag}
                </div>
              )}
              <div
                className={`font-display text-xs tracking-[0.3em] uppercase ${
                  p.featured ? "text-background/60" : "text-muted-foreground"
                }`}
              >
                {p.tag}
              </div>
              <div className="mt-2 font-display text-3xl uppercase">{p.name}</div>
              <div className={`mt-5 font-display text-4xl ${p.featured ? "" : "text-metal"}`}>
                {p.price}
              </div>
              <ul className="mt-7 space-y-3 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <Check
                      className={`h-4 w-4 mt-0.5 shrink-0 ${
                        p.featured ? "text-background" : "text-silver"
                      }`}
                    />
                    <span className={p.featured ? "text-background/90" : "text-muted-foreground"}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`mt-8 block text-center font-display text-sm tracking-[0.25em] uppercase py-3 rounded-md transition-all duration-300 ${
                  p.featured
                    ? "bg-background text-foreground hover:bg-secondary"
                    : "border border-silver/40 text-foreground hover:bg-foreground hover:text-background"
                }`}
              >
                Join Today
              </a>
            </div>
          ))}
        </div>

        <p className="reveal mt-10 text-center text-xs text-muted-foreground tracking-wide">
          Additional Charges: Freezing ₹1,000/- per month · Membership Transfer ₹2,000/- · Refer 2
          friends for an annual membership and earn a ₹500 reward.
        </p>
      </div>
    </section>
  );
}
