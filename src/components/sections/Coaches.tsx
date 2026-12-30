import { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Moon,
  Sun,
  UserCheck,
  UserRound,
  X,
} from "lucide-react";

type CoachBatch = "Morning Slot" | "Evening Slot";

type CoachProfile = {
  id: string;
  name: string;
  initials: string;
  slot: CoachBatch;
  role: string;
  specialties: string[];
  bio: string;
  timingNote: string;
};

const COACHES: CoachProfile[] = [
  {
    id: "shardul-hariyan",
    name: "Shardul Hariyan",
    initials: "SH",
    slot: "Morning Slot",
    role: "Strength & Conditioning Coach",
    specialties: ["Strength Training", "Muscle Gain", "Personal Training"],
    bio: "Coaches morning batch members at Muscle Flex Fitness Club, focusing on structured compound strength progression, clean lifting mechanics, and dedicated personal attention.",
    timingNote: "Available during Morning floor & PT batches (Mon–Sat).",
  },
  {
    id: "pratik-sawant",
    name: "Pratik Sawant",
    initials: "PS",
    slot: "Morning Slot",
    role: "Transformation & Fitness Coach",
    specialties: ["Weight Loss", "Athletic Performance", "Personal Training"],
    bio: "Supports morning members through sustainable fat-loss plans, cardio conditioning, and structured general and personal training programs built for long-term consistency.",
    timingNote: "Available during Morning floor & PT batches (Mon–Sat).",
  },
  {
    id: "omkar-shendge",
    name: "Omkar Shendge",
    initials: "OS",
    slot: "Morning Slot",
    role: "CrossFit & Functional Coach",
    specialties: ["CrossFit", "Athletic Performance", "Strength Training"],
    bio: "Leads morning functional and CrossFit sessions engineered around mobility, agility, endurance, and full-body conditioning on the turf zone.",
    timingNote: "Available during Morning floor & PT batches (Mon–Sat).",
  },
  {
    id: "dipesh-chavan",
    name: "Dipesh Chavan",
    initials: "DC",
    slot: "Evening Slot",
    role: "Strength & Hypertrophy Coach",
    specialties: ["Muscle Gain", "Strength Training", "Personal Training"],
    bio: "Guides evening batch lifters with progressive hypertrophy and strength workouts utilizing our 15 advance power machines and 50 kg dumbbell zone.",
    timingNote: "Available during Evening floor & PT batches (Mon–Sat).",
  },
  {
    id: "arinjay-kamble",
    name: "Arinjay Kamble",
    initials: "AK",
    slot: "Evening Slot",
    role: "Weight Loss & Fitness Coach",
    specialties: ["Weight Loss", "Personal Training", "Muscle Gain"],
    bio: "Helps evening members master foundational form, stay consistent, and hit transformation targets through approachable coaching and personalised floor support.",
    timingNote: "Available during Evening floor & PT batches (Mon–Sat).",
  },
  {
    id: "aman-jadhav",
    name: "Aman Jadhav",
    initials: "AJ",
    slot: "Evening Slot",
    role: "CrossFit & Performance Coach",
    specialties: ["CrossFit", "Athletic Performance", "Strength Training"],
    bio: "Coaches high-intensity evening functional and athletic conditioning sessions built to elevate stamina, power, and everyday performance.",
    timingNote: "Available during Evening floor & PT batches (Mon–Sat).",
  },
];

function CoachImageHolder({ initials, compact = false }: { initials: string; compact?: boolean }) {
  return (
    <div className="relative h-full w-full flex flex-col items-center justify-center bg-[radial-gradient(circle_at_top,oklch(0.24_0_0),oklch(0.11_0_0))] select-none">
      <div
        className={`grid place-items-center rounded-full border border-silver/25 bg-card/80 text-silver shadow-inner ${
          compact ? "h-12 w-12" : "h-20 w-20"
        }`}
      >
        <UserRound className={compact ? "h-6 w-6 stroke-[1.5]" : "h-10 w-10 stroke-[1.4]"} />
      </div>
      <span
        className={`font-display uppercase tracking-[0.25em] text-muted-foreground/80 ${
          compact ? "mt-2 text-[10px]" : "mt-3 text-xs"
        }`}
      >
        {initials} · Coach Photo
      </span>
    </div>
  );
}

export function Coaches() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selectedCoach =
    selectedIndex !== null && selectedIndex >= 0 && selectedIndex < COACHES.length
      ? COACHES[selectedIndex]
      : null;

  useEffect(() => {
    if (selectedIndex === null) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedIndex(null);
      } else if (event.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + COACHES.length) % COACHES.length,
        );
      } else if (event.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % COACHES.length));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex]);

  const scrollToEnquiry = () => {
    setSelectedIndex(null);
    if (typeof document !== "undefined") {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="coaches" className="py-20 border-t border-border bg-secondary/15">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 sm:gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <div className="reveal section-label mb-4 sm:mb-5">Meet Our Coaches</div>
            <h2 className="reveal font-display text-3xl sm:text-4xl lg:text-5xl uppercase leading-[0.95]">
              Personal attention. <span className="text-metal">Proven results.</span>
            </h2>
          </div>
          <p className="reveal max-w-md text-sm text-muted-foreground">
            Certified Morning and Evening batch coaches for general floor support and personal
            training. Click any card for details.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {COACHES.map((coach, index) => {
            const isMorning = coach.slot === "Morning Slot";
            return (
              <button
                key={coach.id}
                type="button"
                onClick={() => setSelectedIndex(index)}
                className="reveal group relative rounded-lg overflow-hidden bg-card border border-border text-left transition-all duration-300 hover:border-silver/45 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-silver"
                aria-label={`View profile for ${coach.name}`}
              >
                <div className="relative h-28 sm:h-32 overflow-hidden border-b border-border/60">
                  <CoachImageHolder initials={coach.initials} compact />
                  <span
                    className={`absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-display text-[9px] tracking-[0.18em] uppercase border backdrop-blur-md ${
                      isMorning
                        ? "bg-amber-500/15 text-amber-200 border-amber-400/30"
                        : "bg-indigo-500/15 text-indigo-200 border-indigo-400/30"
                    }`}
                  >
                    {isMorning ? <Sun className="h-2.5 w-2.5" /> : <Moon className="h-2.5 w-2.5" />}
                    {coach.slot}
                  </span>
                </div>

                <div className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg uppercase tracking-wider text-foreground">
                        {coach.name}
                      </h3>
                      <p className="mt-0.5 text-[11px] uppercase tracking-[0.16em] text-silver">
                        {coach.role}
                      </p>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 mt-1 shrink-0 text-muted-foreground opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {coach.specialties.slice(0, 2).map((item) => (
                      <span
                        key={item}
                        className="rounded border border-border bg-background/70 px-2 py-0.5 text-[10px] text-muted-foreground"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Coach Profile Popup */}
      {selectedCoach && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCoach.name}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6 animate-in fade-in duration-200"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-xl max-h-[90dvh] overflow-y-auto rounded-xl border border-silver/30 bg-card shadow-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close coach profile"
              className="absolute top-3.5 right-3.5 z-20 grid h-8 w-8 place-items-center rounded-full border border-border bg-background/80 text-foreground hover:border-silver transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid sm:grid-cols-5">
              <div className="relative sm:col-span-2 h-36 sm:h-auto sm:min-h-[220px] border-b sm:border-b-0 sm:border-r border-border">
                <CoachImageHolder initials={selectedCoach.initials} />
              </div>

              <div className="sm:col-span-3 p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-display text-[10px] tracking-[0.2em] uppercase border ${
                      selectedCoach.slot === "Morning Slot"
                        ? "bg-amber-500/15 text-amber-200 border-amber-400/30"
                        : "bg-indigo-500/15 text-indigo-200 border-indigo-400/30"
                    }`}
                  >
                    {selectedCoach.slot === "Morning Slot" ? (
                      <Sun className="h-3 w-3" />
                    ) : (
                      <Moon className="h-3 w-3" />
                    )}
                    {selectedCoach.slot}
                  </span>

                  <h3 className="mt-3 font-display text-2xl sm:text-3xl uppercase tracking-wide text-foreground">
                    {selectedCoach.name}
                  </h3>
                  <p className="mt-0.5 font-display text-xs tracking-[0.18em] uppercase text-silver">
                    {selectedCoach.role}
                  </p>

                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    {selectedCoach.bio}
                  </p>

                  <div className="mt-4">
                    <div className="font-display text-[10px] tracking-[0.22em] uppercase text-silver mb-2">
                      Training Focus
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedCoach.specialties.map((spec) => (
                        <span
                          key={spec}
                          className="rounded border border-border bg-background/70 px-2 py-0.5 text-xs text-foreground"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                    <UserCheck className="h-4 w-4 shrink-0 text-silver" />
                    <span>{selectedCoach.timingNote}</span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex((selectedIndex - 1 + COACHES.length) % COACHES.length)
                      }
                      aria-label="Previous coach"
                      className="grid h-8 w-8 place-items-center rounded-md border border-border text-muted-foreground hover:text-foreground hover:border-silver transition-colors"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedIndex((selectedIndex + 1) % COACHES.length)}
                      aria-label="Next coach"
                      className="grid h-8 w-8 place-items-center rounded-md border border-border text-muted-foreground hover:text-foreground hover:border-silver transition-colors"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                    <span className="ml-1 font-display text-[11px] tracking-[0.2em] text-muted-foreground">
                      {selectedIndex + 1} / {COACHES.length}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={scrollToEnquiry}
                    className="btn-primary w-full sm:w-auto justify-center py-2! px-4! text-xs!"
                  >
                    Train With Us <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
