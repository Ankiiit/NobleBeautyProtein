import { Sparkles, Dumbbell, Candy, GlassWater } from "lucide-react";
import { BENEFITS_RIBBON } from "@/data/content";
import useReveal from "@/hooks/useReveal";

const ICONS = [Sparkles, Dumbbell, Candy, GlassWater];

export default function BenefitsRibbon() {
  const ref = useReveal();
  return (
    <section
      id="benefits"
      data-testid="benefits-ribbon"
      ref={ref}
      className="relative bg-[#B79ED6] py-14 md:py-20"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-6">
        {BENEFITS_RIBBON.map((b, i) => {
          const Icon = ICONS[i];
          return (
            <div
              key={b.title}
              data-testid={`benefit-item-${i}`}
              className="reveal text-center px-2 relative"
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full border border-[#C8A876]/60 text-[#F6F1EA]">
                <Icon size={26} strokeWidth={1.3} className="text-[#F6F1EA]" />
              </div>
              <div className="mt-5 text-[11px] tracking-[0.32em] uppercase text-[#F6F1EA]">
                {b.title}
              </div>
              <p className="mt-3 max-w-[220px] mx-auto text-[13px] leading-[1.6] text-[#F6F1EA]/85">
                {b.copy}
              </p>

              {i < BENEFITS_RIBBON.length - 1 && (
                <span className="hidden md:block absolute right-0 top-4 bottom-4 w-px bg-[#F6F1EA]/25" />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
