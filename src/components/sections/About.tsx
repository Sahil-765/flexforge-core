import { Check, ArrowRight } from "lucide-react";
import cardioRoom from "@/assets/cardio-room.png";
import heroImg from "@/assets/hero.jpg";
import { SafeImage } from "@/components/ui/safe-image";

export function About() {
  return (
    <section id="about" className="relative py-16 sm:py-24 lg:py-28 bg-gradient-dark">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-2 gap-10 sm:gap-14 lg:gap-16 items-center">
        <div className="reveal relative">
          <div className="relative aspect-4/5 overflow-hidden rounded-lg">
            <SafeImage
              src={cardioRoom}
              alt="Muscle Flex cardio training zone"
              className="h-full w-full object-cover"
              loading="lazy"
              fallbackSrc={heroImg}
            />
            <div className="absolute inset-0 bg-linear-to-t from-background/60 to-transparent" />
          </div>
          <div className="hidden md:block absolute -bottom-5 right-3 lg:-bottom-6 lg:-right-4 xl:-right-6 glass rounded-lg p-5 sm:p-6 w-60 sm:w-64">
            <div className="font-display text-2xl text-metal">Stronger People</div>
            <p className="mt-2 text-sm text-muted-foreground">
              We don't just build muscles. We build stronger people.
            </p>
          </div>
        </div>

        <div>
          <div className="reveal section-label mb-5 sm:mb-6">About the Club</div>
          <h2 className="reveal font-display text-4xl sm:text-5xl lg:text-6xl uppercase leading-[0.95]">
            Stronger body. <span className="text-metal">Stronger mind.</span>
          </h2>
          <p className="reveal mt-5 sm:mt-6 text-base sm:text-lg text-muted-foreground leading-relaxed">
            Built as a trusted fitness community in Dadar, Mumbai, Muscle Flex Fitness Club supports
            every level — from first-time beginners to experienced athletes. Dedicated Morning &amp;
            Evening coaching comes together with spacious air-conditioned training zones and clean
            member facilities under one roof.
          </p>
          <ul className="reveal mt-8 grid sm:grid-cols-2 gap-4">
            {[
              "15 advance power & 6 cardio machines",
              "50 kg dumbbell & CrossFit turf zone",
              "Steam room (Fri: Men · Sat: Women)",
              "Separate lockers & changing rooms",
              "Purified water, free Wi-Fi & 24×7 CCTV",
              "General & personal training coaches",
            ].map((f) => (
              <li key={f} className="flex items-start gap-3 text-foreground">
                <span className="mt-1 grid h-6 w-6 place-items-center rounded-full bg-foreground text-background">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm">{f}</span>
              </li>
            ))}
          </ul>
          <div className="reveal mt-10">
            <a href="#contact" className="btn-primary">
              Start Training <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
