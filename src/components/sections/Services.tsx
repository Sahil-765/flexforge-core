import { Dumbbell, Flame, HeartPulse, Activity, Users, Zap, ArrowRight } from "lucide-react";

const SERVICES = [
  {
    icon: Dumbbell,
    title: "Strength Training",
    desc: "Build raw strength with 15 advance power machines and a 50 kg dumbbells area.",
  },
  {
    icon: Flame,
    title: "Weight Loss",
    desc: "High-intensity workouts and cardio programming designed to burn calories effectively.",
  },
  {
    icon: Zap,
    title: "Muscle Gain",
    desc: "Progressive resistance training focused on physique transformation and lean muscle.",
  },
  {
    icon: Activity,
    title: "CrossFit & Functional",
    desc: "Dedicated functional training zone for mobility, agility, core power and stamina.",
  },
  {
    icon: HeartPulse,
    title: "Athletic Performance",
    desc: "Boost endurance and conditioning with 6 advance cardio machines and recovery space.",
  },
  {
    icon: Users,
    title: "Personal Training",
    desc: "Personal attention from Morning & Evening batch coaches for proven results.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl mb-10 sm:mb-16">
          <div className="reveal section-label mb-5 sm:mb-6">What We Offer</div>
          <h2 className="reveal font-display text-4xl sm:text-5xl lg:text-6xl uppercase leading-[0.95]">
            Programs built for <span className="text-metal">every level.</span>
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-lg overflow-hidden">
          {SERVICES.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="reveal group relative bg-card p-6 sm:p-8 lg:p-10 transition-all duration-500 hover:bg-secondary"
            >
              <div className="grid h-12 w-12 sm:h-14 sm:w-14 place-items-center rounded-md bg-background border border-border text-foreground transition-all duration-500 group-hover:border-silver group-hover:bg-foreground group-hover:text-background">
                <Icon className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.5} />
              </div>
              <h3 className="mt-5 sm:mt-6 font-display text-xl sm:text-2xl uppercase tracking-wider">
                {title}
              </h3>
              <p className="mt-2.5 sm:mt-3 text-sm text-muted-foreground leading-relaxed">{desc}</p>
              <ArrowRight className="absolute top-6 right-6 sm:top-8 sm:right-8 lg:top-10 lg:right-10 h-5 w-5 text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
