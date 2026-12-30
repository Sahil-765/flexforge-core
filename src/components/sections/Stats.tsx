const STATS = [
  { label: "Power Machines", value: "15" },
  { label: "Cardio Machines", value: "6" },
  { label: "Dumbbell Zone", value: "50 kg" },
  { label: "Certified Coaches", value: "6" },
];

export function Stats() {
  return (
    <section className="relative border-y border-border bg-secondary/30">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-10 sm:py-12 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
        {STATS.map((s) => (
          <div key={s.label} className="reveal text-center md:text-left">
            <div className="font-display text-3xl sm:text-4xl lg:text-5xl text-metal">
              {s.value}
            </div>
            <div className="mt-1.5 sm:mt-2 font-display text-[11px] sm:text-xs tracking-[0.22em] sm:tracking-[0.3em] uppercase text-muted-foreground">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
