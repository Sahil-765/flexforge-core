import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "Where is Muscle Flex Fitness Club located?",
    a: "We're at Shop No 22, Shivshakti Hsg Soc, Ground Floor, SK Bole Rd, Agar Bazar, beside Sahakari Bhandar Mall, Dadar (West), Mumbai 400028.",
  },
  {
    q: "What are the membership plans and additional charges?",
    a: "Transformation plans are ₹3,999/- (1 Month), ₹8,999/- (3 Months), ₹13,999/- (6 Months), and ₹21,999/- (12 Months). Freezing charges are ₹1,000/- per month and membership transfer charges are ₹2,000/-. Refer 2 people for an annual membership to earn a ₹500 reward.",
  },
  {
    q: "Who are your coaches and is personal training available?",
    a: "Yes — we offer both general coaching and personal training across Morning (Shardul Hariyan, Pratik Sawant, Omkar Shendge) and Evening (Dipesh Chavan, Arinjay Kamble, Aman Jadhav) batches for strength, weight loss, muscle gain, CrossFit and athletic performance.",
  },
  {
    q: "What facilities and steam room timings are included?",
    a: "The fully air-conditioned floor includes 15 advance power machines, 6 cardio machines, a 50 kg dumbbell zone, CrossFit/functional area, separate lockers & changing rooms, purified drinking water, free Wi-Fi and 24×7 CCTV. Steam room access is on Fridays for Men and Saturdays for Women.",
  },
  {
    q: "What are your timings?",
    a: "Mon–Sat: 5:30 AM – 12:00 AM. Sunday: 10:00 AM – 4:00 PM. Holiday timings may vary — please call to confirm.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="text-center mb-10 sm:mb-14">
          <div className="reveal section-label mb-5 sm:mb-6 justify-center">FAQ</div>
          <h2 className="reveal font-display text-4xl sm:text-5xl lg:text-6xl uppercase leading-[0.95]">
            Questions, <span className="text-metal">answered.</span>
          </h2>
        </div>
        <div className="space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="reveal">
                <div
                  className={`border rounded-lg overflow-hidden transition-all duration-300 ${
                    isOpen ? "border-silver/40 bg-card" : "border-border bg-card/40"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-4 sm:gap-6 p-4 sm:p-6 text-left"
                  >
                    <span className="font-display text-sm sm:text-lg tracking-wider uppercase">
                      {f.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-silver transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-500 ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-4 sm:px-6 pb-4 sm:pb-6 text-sm sm:text-base text-muted-foreground leading-relaxed">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
